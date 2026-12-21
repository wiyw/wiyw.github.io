import { useEffect, useRef, useState } from 'react'
import type { Post } from '../types'
import { formatDate } from '../lib/format'
import { useFocusTrap } from '../lib/focus'
import MarkdownPost from './MarkdownPost'

export default function PostReader({ post, onClose }: { post: Post; onClose: () => void }) {
  const [copied, setCopied] = useState(false)
  const articleRef = useRef<HTMLElement>(null)
  useFocusTrap(articleRef, true)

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
        <article
          ref={articleRef}
          tabIndex={-1}
          className="animate-rise rounded-xl border border-hairline-strong bg-surface shadow-[0_32px_120px_-20px_rgba(0,0,0,0.9)] focus:outline-none"
        >
          <header className="sticky top-0 z-10 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-t-xl border-b border-hairline bg-surface/95 px-5 py-3 font-mono text-[13px] text-mute backdrop-blur md:px-8">
            <span className="truncate">cat ~/writing/{post.slug}.md</span>
            <span className="ml-auto tabular-nums">{formatDate(post.date)}</span>
            <button
              type="button"
              onClick={copyLink}
              className="rounded border border-hairline px-2 py-0.5 transition-colors hover:border-hairline-strong hover:text-ink max-sm:inline-flex max-sm:min-h-11 max-sm:items-center"
            >
              {copied ? 'copied' : 'copy link'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close post"
              className="rounded border border-hairline px-2 py-0.5 transition-colors hover:border-hairline-strong hover:text-ink max-sm:inline-flex max-sm:min-h-11 max-sm:items-center"
            >
              esc
            </button>
          </header>

          <div className="px-5 py-7 md:px-8 md:py-9">
            <h1 className="text-2xl font-medium text-ink md:text-3xl">{post.title}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[13px] text-mute">
              {post.tags.map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
              {post.draft && <span className="text-yellow">draft</span>}
            </div>
            <div className="mt-7 border-t border-hairline pt-5">
              <MarkdownPost>{post.body.replace(/^\s*#\s+.+\r?\n/, '')}</MarkdownPost>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}
