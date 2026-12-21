import { useEffect, useMemo, useRef, useState } from 'react'
import type { Post } from '../types'
import { posts } from '../content/blog'
import { formatDate } from '../lib/format'
import { useFocusTrap } from '../lib/focus'
import { slugify } from '../lib/slug'
import MarkdownPost from './MarkdownPost'

export default function PostReader({
  post,
  onClose,
  onNavigate,
}: {
  post: Post
  onClose: () => void
  onNavigate: (slug: string) => void
}) {
  const [copied, setCopied] = useState(false)
  const [progress, setProgress] = useState(0)
  const articleRef = useRef<HTMLElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  useFocusTrap(articleRef, true)

  const index = posts.findIndex((entry) => entry.slug === post.slug)
  const newer = index > 0 ? posts[index - 1] : null
  const older = index >= 0 && index < posts.length - 1 ? posts[index + 1] : null
  const toc = useMemo(
    () =>
      [...post.body.matchAll(/^##\s+(.+)$/gm)].map((match) => ({
        text: match[1].trim(),
        id: slugify(match[1]),
      })),
    [post.body],
  )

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

  useEffect(() => {
    const node = scrollRef.current
    if (!node) return
    node.scrollTop = 0
    setProgress(0)
    const onScroll = () => {
      const max = node.scrollHeight - node.clientHeight
      setProgress(max > 0 ? Math.min(1, node.scrollTop / max) : 0)
    }
    onScroll()
    node.addEventListener('scroll', onScroll, { passive: true })
    return () => node.removeEventListener('scroll', onScroll)
  }, [post.slug])

  return (
    <div
      ref={scrollRef}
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
              className="rounded border border-hairline px-2 py-0.5 transition-colors hover:border-hairline-strong hover:text-ink max-sm:inline-flex max-sm:min-h-11 max-sm:items-center"
            >
              esc
              <span className="sr-only"> close post</span>
            </button>
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-0.5 bg-blue"
              style={{ width: `${progress * 100}%` }}
            />
          </header>

          <div className="px-5 py-7 md:px-8 md:py-9">
            <h1 className="text-2xl font-medium text-ink md:text-3xl">{post.title}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[13px] text-mute">
              {post.tags.map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
              {post.draft && <span className="text-yellow">draft</span>}
            </div>

            {toc.length >= 3 && (
              <nav aria-label="On this page" className="mt-5 border-t border-hairline pt-4">
                <div className="font-mono text-[13px] text-mute">on this page</div>
                <ul className="mt-2 space-y-1">
                  {toc.map((entry) => (
                    <li key={entry.id}>
                      <a
                        href={`#${entry.id}`}
                        onClick={(event) => {
                          event.preventDefault()
                          document.getElementById(entry.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                        }}
                        className="font-mono text-[15px] text-body underline-offset-4 transition-colors hover:text-ink hover:underline"
                      >
                        {entry.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            <div className="mt-7 border-t border-hairline pt-5">
              <MarkdownPost>{post.body.replace(/^\s*#\s+.+\r?\n/, '')}</MarkdownPost>
            </div>

            <nav aria-label="More posts" className="mt-8 grid gap-3 border-t border-hairline pt-5 sm:grid-cols-2">
              {newer ? (
                <button type="button" onClick={() => onNavigate(newer.slug)} className="group min-w-0 text-left">
                  <span className="block font-mono text-[13px] text-mute">← newer</span>
                  <span className="mt-0.5 block truncate text-[16px] text-body transition-colors group-hover:text-ink">
                    {newer.title}
                  </span>
                </button>
              ) : (
                <span />
              )}
              {older ? (
                <button
                  type="button"
                  onClick={() => onNavigate(older.slug)}
                  className="group min-w-0 text-left sm:text-right"
                >
                  <span className="block font-mono text-[13px] text-mute">older →</span>
                  <span className="mt-0.5 block truncate text-[16px] text-body transition-colors group-hover:text-ink">
                    {older.title}
                  </span>
                </button>
              ) : null}
            </nav>
          </div>
        </article>
      </div>
    </div>
  )
}
