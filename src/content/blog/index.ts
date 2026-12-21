import type { Post, PostMeta } from '../../types'

const files = import.meta.glob<string>('./*.md', { eager: true, query: '?raw', import: 'default' })

function parseMeta(lines: string[]): PostMeta {
  const meta: PostMeta = {}
  for (const line of lines) {
    const colon = line.indexOf(':')
    if (colon === -1) continue
    const key = line.slice(0, colon).trim()
    let value = line.slice(colon + 1).trim()
    if ((value.startsWith("'") && value.endsWith("'")) || (value.startsWith('"') && value.endsWith('"'))) {
      value = value.slice(1, -1)
    }
    switch (key) {
      case 'title':
        meta.title = value
        break
      case 'date':
        meta.date = value
        break
      case 'summary':
        meta.summary = value
        break
      case 'tags':
        meta.tags = value
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean)
        break
      case 'draft':
        meta.draft = value === 'true'
        break
    }
  }
  return meta
}

function parsePost(raw: string, file: string): Post {
  const slug = file.replace(/^\.\//, '').replace(/\.md$/, '')
  let body = raw
  let meta: PostMeta = {}
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (match) {
    body = raw.slice(match[0].length)
    meta = parseMeta(match[1].split(/\r?\n/))
  }
  return {
    slug,
    title: meta.title ?? slug,
    date: meta.date ?? '',
    tags: meta.tags ?? [],
    summary: meta.summary ?? '',
    draft: meta.draft ?? false,
    body,
  }
}

export const posts: Post[] = Object.entries(files)
  .map(([file, raw]) => parsePost(raw, file))
  .sort((a, b) => (a.date < b.date ? 1 : -1))

export function findPost(query: string): Post | null {
  if (!query) return null
  return posts.find((post) => post.slug === query) ?? posts.find((post) => post.slug.startsWith(query)) ?? null
}
