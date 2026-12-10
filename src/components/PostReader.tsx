import { useEffect, useState } from 'react'
import type { Post } from '../types'
import { formatDate } from '../lib/format'
import MarkdownPost from './MarkdownPost'

export default function PostReader({ post, onClose }: { post: Post; onClose: () => void }) {
  const [copied, setCopied] = useState(false)

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={post.title}
      className="fixed inset-0 z-50 overflow-y-auto bg-canvas/85 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="mx-auto my-8 w-full max-w-3xl px-4 pb-16 md:my-16">
        <article className="animate-rise rounded-xl border border-hairline-strong bg-surface shadow-[0_32px_120px_-20px_rgba(0,0,0,0.9)]">
          <header className="sticky top-0 z-10 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-t-xl border-b border-hairline bg-surface/95 px-5 py-3 font-mono text-[10.5px] text-dim backdrop-blur md:px-8">
            <span className="truncate">cat ~/writing/{post.slug}.md</span>
            <span className="ml-auto tabular-nums">{formatDate(post.date)}</span>
            <button
              type="button"
              onClick={copyLink}
              className="rounded border border-hairline px-1.5 py-0.5 text-mute transition-colors hover:border-hairline-strong hover:text-ink"
            >
              {copied ? 'copied' : 'copy link'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close post"
              className="rounded border border-hairline px-1.5 py-0.5 text-mute transition-colors hover:border-hairline-strong hover:text-ink"
            >
              esc
            </button>
          </header>

          <div className="px-5 py-7 md:px-8 md:py-9">
            <h1 className="text-2xl font-semibold tracking-[-0.02em] text-ink md:text-3xl">{post.title}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-[10px]">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-hairline px-2 py-0.5 text-purple">
                  #{tag}
                </span>
              ))}
              {post.draft && <span className="text-yellow">draft</span>}
            </div>
            <div className="mt-7 border-t border-hairline pt-5">
              <MarkdownPost>{post.body}</MarkdownPost>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}
