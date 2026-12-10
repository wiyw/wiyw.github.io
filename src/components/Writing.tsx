import { posts } from '../content/blog'
import { formatDate } from '../lib/format'
import { Section } from './ui'

export default function Writing({ onOpenPost }: { onOpenPost: (slug: string) => void }) {
  return (
    <Section
      id="writing"
      index="02"
      title="Writing"
      aside="Notes from the firmware side, occasionally about ricing."
    >
      <ul className="border-t border-hairline">
        {posts.map((post) => (
          <li key={post.slug} className="border-b border-hairline">
            <button
              type="button"
              onClick={() => onOpenPost(post.slug)}
              className="group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 px-2 py-5 text-left transition-colors hover:bg-surface md:grid-cols-[7rem_1fr_auto] md:px-3"
            >
              <span className="hidden font-mono text-[11px] text-dim md:block">{formatDate(post.date)}</span>
              <span className="min-w-0">
                <span className="flex flex-wrap items-baseline gap-2">
                  <span className="text-[15px] font-medium text-ink transition-colors group-hover:text-blue">
                    {post.title}
                  </span>
                  {post.draft && (
                    <span className="rounded-full border border-yellow/30 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-yellow">
                      draft
                    </span>
                  )}
                </span>
                <span className="mt-1 block text-[13px] leading-relaxed text-mute">{post.summary}</span>
                <span className="mt-2 flex flex-wrap gap-2 font-mono text-[10px] text-dim">
                  {post.tags.map((tag) => (
                    <span key={tag}>#{tag}</span>
                  ))}
                </span>
              </span>
              <span className="font-mono text-[10.5px] text-dim transition-colors group-hover:text-blue">
                read →
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-4 font-mono text-[10.5px] text-dim">
        new .md files in src/content/blog show up automatically
      </p>
    </Section>
  )
}
