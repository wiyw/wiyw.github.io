import { posts } from '../content/blog'
import { formatDate } from '../lib/format'
import { Section } from './ui'

export default function Writing({ onOpenPost }: { onOpenPost: (slug: string) => void }) {
  return (
    <Section
      id="writing"
      index="02"
      title="Writing"
      aside={
        <>
          Notes from the firmware side, occasionally about ricing ·{' '}
          <a href="/rss.xml" className="underline-offset-4 transition-colors hover:text-ink hover:underline">
            rss ↗
          </a>
        </>
      }
    >
      <ul className="border-t border-hairline">
        {posts.map((post) => (
          <li key={post.slug} className="border-b border-hairline">
            <button
              type="button"
              onClick={() => onOpenPost(post.slug)}
              className="group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 px-3 py-5 text-left transition-colors hover:bg-surface md:grid-cols-[7rem_1fr_auto] md:px-4"
            >
              <span className="hidden font-mono text-[11px] text-mute md:block">{formatDate(post.date)}</span>
              <span className="min-w-0">
                <span className="flex flex-wrap items-baseline gap-2">
                  <span className="text-[15px] font-medium text-ink transition-colors group-hover:text-blue">
                    {post.title}
                  </span>
                  {post.draft && <span className="font-mono text-[11px] text-yellow">draft</span>}
                </span>
                <span className="mt-1 block text-[13px] leading-relaxed text-mute">{post.summary}</span>
                <span className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-mute">
                  {post.tags.map((tag) => (
                    <span key={tag}>#{tag}</span>
                  ))}
                  <span className="text-hairline-strong">·</span>
                  <span>~{Math.max(2, Math.round(post.body.trim().split(/\s+/).length / 200))} min</span>
                </span>
              </span>
              <span className="font-mono text-[11px] text-mute transition-colors group-hover:text-ink">
                {post.draft ? 'wip' : 'read →'}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </Section>
  )
}
