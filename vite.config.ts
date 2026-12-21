import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const SITE = 'https://wiyw.github.io'

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function buildFeed(): string {
  const dir = join(process.cwd(), 'src/content/blog')
  const items = readdirSync(dir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const raw = readFileSync(join(dir, file), 'utf8')
      const meta = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ''
      const field = (key: string) => {
        let value = meta.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'))?.[1]?.trim() ?? ''
        if ((value.startsWith("'") && value.endsWith("'")) || (value.startsWith('"') && value.endsWith('"'))) {
          value = value.slice(1, -1)
        }
        return value
      }
      return {
        slug: file.replace(/\.md$/, ''),
        title: field('title'),
        date: field('date'),
        summary: field('summary'),
        draft: field('draft') === 'true',
      }
    })
    .filter((post) => !post.draft && post.date && post.title)
    .sort((a, b) => (a.date < b.date ? 1 : -1))

  const entries = items.map((post) => {
    const link = `${SITE}/#/writing/${post.slug}`
    return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeXml(post.summary)}</description>
    </item>`
  })

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Greyson (wiyw) · writing</title>
    <link>${SITE}/</link>
    <description>iOS firmware reverse engineering, patch diffs, and Linux ricing.</description>
    <language>en</language>
${entries.join('\n')}
  </channel>
</rss>
`
}

function rss(): Plugin {
  return {
    name: 'wiyw-rss',
    configureServer(server) {
      server.middlewares.use('/rss.xml', (_request, response) => {
        response.setHeader('Content-Type', 'application/rss+xml; charset=utf-8')
        response.end(buildFeed())
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'rss.xml', source: buildFeed() })
    },
  }
}

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), rss()],
})
