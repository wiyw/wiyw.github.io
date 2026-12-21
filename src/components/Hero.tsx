import { useState } from 'react'
import { neofetchSpecs, profile } from '../data/profile'
import SpaceScene, { SCENES } from './SpaceScene'

export default function Hero({ theme }: { theme: 'dark' | 'light' }) {
  const [scene, setScene] = useState(0)
  const current = SCENES[scene]

  return (
    <section id="top" className="flex min-h-[100svh] items-center pt-24 pb-16 md:pt-28 md:pb-20">
      <div className="mx-auto grid w-full max-w-6xl animate-rise items-center gap-14 px-6 md:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
        <div>
          <div className="flex items-center gap-1.5 font-mono text-[14px]">
            <span className="text-mute">wiyw@mac</span>
            <span className="text-hairline-strong">:~</span>
            <span className="text-green">$</span>
            <span className="text-body">whoami</span>
          </div>

          <h1 className="mt-6 font-pixel text-[34px] leading-[1.05] text-ink md:text-[64px]">Greyson</h1>

          <div className="mt-4 flex items-center gap-2 font-mono text-[14px] text-mute">
            <span aria-hidden="true" className="pixel-star" />
            reverse engineer · iOS internals · CVEs
          </div>

          <p className="mt-6 max-w-xl text-[20px] leading-relaxed text-body">
            I work the iPhone17,3 firmware line: patch diffs, CVE analysis, and the tooling around them. I also rice
            Linux more than I should.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[14px] text-mute tabular-nums">
            <span className="text-body">iPhone17,3</span>
            <span className="text-hairline-strong">·</span>
            <span>27.0.1 (24A446)</span>
            <span className="text-hairline-strong">→</span>
            <span>27.2 (24B119)</span>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[14px] text-mute">
            <span className="h-1.5 w-1.5 bg-green" />
            <span>now</span>
            <span className="text-hairline-strong">·</span>
            <span className="text-body">
              {neofetchSpecs.find((spec) => spec.key === 'now')?.value}
            </span>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex min-h-11 items-center rounded-[2px] bg-ink px-5 text-[15px] font-medium text-canvas shadow-[3px_3px_0_0_var(--color-hairline-strong)] transition-[transform,box-shadow,background-color] hover:-translate-y-px hover:bg-white hover:shadow-[4px_4px_0_0_var(--color-hairline-strong)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
            >
              see the work
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-[4px] border border-hairline-strong px-5 text-[15px] text-body transition-colors hover:border-blue/50 hover:text-ink active:translate-y-px"
            >
              github ↗
            </a>
            <a
              href="https://github.com/wiyw/jb-research"
              target="_blank"
              rel="noreferrer"
              className="px-2 font-mono text-[14px] text-mute transition-colors hover:text-ink max-sm:inline-flex max-sm:min-h-11 max-sm:items-center"
            >
              jb-research ↗
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-hairline bg-surface">
          <div className="flex items-center gap-2 border-b border-hairline px-4 py-2.5">
            <span className="h-2 w-2 bg-red/70" />
            <span className="h-2 w-2 bg-yellow/70" />
            <span className="h-2 w-2 bg-green/70" />
            <span className="ml-2 font-mono text-[13px] text-mute">greyson@mac: ~/space</span>
            <span className="ml-auto font-mono text-[13px] text-mute">zsh</span>
          </div>
          <div className="crt relative">
            <SpaceScene scene={current.id} theme={theme} />
          </div>
          <div className="flex items-center justify-between border-t border-hairline px-4 py-2.5 font-mono text-[13px]">
            <button
              type="button"
              onClick={() => setScene((index) => (index + 1) % SCENES.length)}
              className="flex items-center gap-1.5 text-mute underline-offset-4 transition-colors hover:text-ink hover:underline"
            >
              <span className="text-green">$</span>
              <span>./{current.id} --pixel</span>
              <span className="sr-only"> - show the next visualization</span>
            </button>
            <span className="text-mute">120 × 120</span>
          </div>
        </div>
      </div>
    </section>
  )
}
