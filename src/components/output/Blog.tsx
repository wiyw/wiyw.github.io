import type { TerminalApi } from '../../types'
import { findPost, posts } from '../../content/blog'
import { formatDate } from '../../lib/format'
import MarkdownPost from '../MarkdownPost'
import { SectionHeader } from '../ui'

export function BlogList({ terminal }: { terminal: TerminalApi }) {
  return (
    <div>
      <SectionHeader label="writeups" meta={`${posts.length} posts`} tone="cyan" />
      <ul className="border-t border-border">
        {posts.map((post, index) => (
          <li key={post.slug} className="border-b border-border">
            <button
              type="button"
              onClick={() => terminal.run(`blog ${post.slug}`)}
              className="group w-full px-2 py-2.5 text-left hover:bg-surface-2"
            >
              <span className="flex flex-wrap items-baseline gap-x-2">
                <span className="text-[11px] text-blue tabular-nums">{String(index + 1).padStart(2, '0')}</span>
                <span className="text-[13px] font-medium text-text group-hover:text-cyan">{post.title}</span>
                {post.draft && <span className="text-[10px] text-yellow">[draft]</span>}
                <span className="ml-auto text-[11px] text-muted tabular-nums">{formatDate(post.date)}</span>
              </span>
              <span className="mt-0.5 block pl-6 text-[12px] text-muted">{post.summary}</span>
              <span className="mt-0.5 block pl-6 text-[11px] text-dim">
                {post.tags.map((tag) => `#${tag}`).join(' ')}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[11px] text-dim">
        open with <span className="text-muted">blog &lt;slug&gt;</span>. new .md files in src/content/blog show up
        automatically.
      </p>
    </div>
  )
}

export function BlogPostView({ slug, terminal }: { slug: string; terminal: TerminalApi }) {
  const post = findPost(slug)

  if (!post) {
    return (
      <div className="text-[13px]">
        <p className="text-red">cat: writeups/{slug}.md: no such file or directory</p>
        <button type="button" onClick={() => terminal.run('blog')} className="mt-1 text-[12px] text-accent hover:underline">
          list writeups
        </button>
      </div>
    )
  }

  return (
    <article className="max-w-2xl">
      <header className="mb-4 border-b border-border pb-3">
        <div className="flex flex-wrap items-baseline gap-2 text-[11px] text-dim">
          <span>cat writeups/{post.slug}.md</span>
          <span className="ml-auto tabular-nums">{formatDate(post.date)}</span>
        </div>
        <h1 className="mt-2 text-[16px] font-bold text-text">{post.title}</h1>
        <div className="mt-1 flex flex-wrap gap-2 text-[11px] text-dim">
          {post.tags.map((tag) => (
            <span key={tag} className="text-magenta">
              #{tag}
            </span>
          ))}
          {post.draft && <span className="text-yellow">draft</span>}
        </div>
      </header>
      <MarkdownPost>{post.body}</MarkdownPost>
      <button
        type="button"
        onClick={() => terminal.run('blog')}
        className="mt-5 text-[12px] text-muted hover:text-cyan"
      >
        ← back to writeups
      </button>
    </article>
  )
}
