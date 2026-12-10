import type { ReactNode } from 'react'

export function Section({
  id,
  index,
  title,
  aside,
  children,
}: {
  id: string
  index: string
  title: string
  aside?: string
  children: ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-hairline py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <header className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 md:mb-14">
          <div>
            <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em]">
              <span className="text-blue">{index}</span>
              <span className="text-dim">/</span>
              <span className="text-mute">{title.toLowerCase()}</span>
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ink md:text-[40px] md:leading-[1.1]">
              {title}
            </h2>
          </div>
          {aside && <p className="max-w-sm pb-1 text-[13px] leading-relaxed text-mute">{aside}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}

const chipTones = {
  neutral: 'border-hairline text-mute',
  blue: 'border-blue/30 bg-blue/5 text-blue',
  green: 'border-green/30 bg-green/5 text-green',
  yellow: 'border-yellow/30 bg-yellow/5 text-yellow',
  purple: 'border-purple/30 bg-purple/5 text-purple',
  cyan: 'border-cyan/30 bg-cyan/5 text-cyan',
} as const

export function Chip({
  children,
  tone = 'neutral',
  className = '',
}: {
  children: ReactNode
  tone?: keyof typeof chipTones
  className?: string
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] leading-4 ${chipTones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}

export function ArrowLink({
  href,
  children,
  className = '',
}: {
  href: string
  children: ReactNode
  className?: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`group inline-flex items-center gap-1.5 text-[13px] text-body transition-colors hover:text-blue ${className}`}
    >
      {children}
      <span aria-hidden="true" className="text-dim transition-colors group-hover:text-blue">
        ↗
      </span>
    </a>
  )
}
