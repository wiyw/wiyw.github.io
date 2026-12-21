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
  aside?: ReactNode
  children: ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-hairline py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <header className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 md:mb-14">
          <div>
            <div className="flex items-center gap-2 font-pixel text-[12px]">
              <span aria-hidden="true" className="pixel-star" />
              <span className="text-blue">{index}</span>
              <span className="text-hairline-strong">/</span>
              <span className="text-mute">{title.toLowerCase()}</span>
            </div>
            <h2 className="mt-3 text-3xl font-medium text-ink md:text-[34px] md:leading-[1.1]">
              {title}
            </h2>
          </div>
          {aside && <p className="max-w-sm pb-1 text-[16px] leading-relaxed text-mute">{aside}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
