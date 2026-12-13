import { profile } from '../data/profile'

function Prompt({ children }: { children: string }) {
  return (
    <div className="flex items-baseline gap-1.5">
      <span className="text-green">$</span>
      <span className="text-ink">{children}</span>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="flex min-h-[100svh] items-center pt-24 pb-16 md:pt-28 md:pb-20">
      <div className="mx-auto grid w-full max-w-6xl animate-rise items-center gap-14 px-6 md:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <div>
          <div className="flex items-center gap-1.5 font-mono text-[12px]">
            <span className="text-mute">wiyw@mac</span>
            <span className="text-hairline-strong">:~</span>
            <span className="text-green">$</span>
            <span className="text-body">whoami</span>
          </div>

          <h1 className="mt-6 text-ink">
            <span className="block text-[52px] leading-[0.95] font-semibold tracking-[-0.03em] md:text-[76px]">
              Greyson
            </span>
            <span className="mt-3 block font-mono text-[13px] font-normal tracking-normal text-mute md:text-[14px]">
              reverse engineer · iOS internals · CVEs
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-body">
            I work the iPhone17,3 firmware line: patch diffs, CVE analysis, and the tooling around them. I also rice
            Linux more than I should.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[12px] text-mute tabular-nums">
            <span className="text-body">iPhone17,3</span>
            <span className="text-hairline-strong">·</span>
            <span>27.0.1 (24A446)</span>
            <span className="text-hairline-strong">→</span>
            <span>27.2 (24B119)</span>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-[13px] font-medium text-canvas transition-colors hover:bg-white active:translate-y-px"
            >
              see the work
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-[10px] border border-hairline-strong px-5 text-[13px] text-body transition-colors hover:border-blue/50 hover:text-ink active:translate-y-px"
            >
              github ↗
            </a>
            <a
              href="https://github.com/wiyw/jb-research"
              target="_blank"
              rel="noreferrer"
              className="px-2 font-mono text-[12px] text-mute transition-colors hover:text-ink"
            >
              jb-research ↗
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-hairline bg-surface">
          <div className="flex items-center gap-2 border-b border-hairline px-4 py-2.5">
            <span className="h-2 w-2 rounded-full bg-red/70" />
            <span className="h-2 w-2 rounded-full bg-yellow/70" />
            <span className="h-2 w-2 rounded-full bg-green/70" />
            <span className="ml-2 font-mono text-[11px] text-mute">greyson@mac: ~</span>
            <span className="ml-auto font-mono text-[11px] text-mute">zsh</span>
          </div>
          <div className="space-y-1.5 p-4 font-mono text-[12px] leading-relaxed md:p-5">
            <Prompt>whoami</Prompt>
            <div className="pb-2 text-mute">
              greyson <span className="text-hairline-strong">·</span> reverse engineer
            </div>
            <Prompt>cat focus.txt</Prompt>
            <div className="pb-2 text-mute">
              iOS RE <span className="text-hairline-strong">/</span> patch diffing{' '}
              <span className="text-hairline-strong">/</span> CVEs
            </div>
            <Prompt>ls ~/projects</Prompt>
            <div className="grid grid-cols-2 gap-x-4 pb-2 text-mute">
              <span className="text-ink">jb-research</span>
              <span>inversionstudios</span>
              <span>lfs-build</span>
              <span>SekaiPop</span>
              <span>unoq-llm</span>
              <span className="text-hairline-strong">…</span>
            </div>
            <Prompt>cat rice.txt</Prompt>
            <div className="pb-1 text-mute">
              Tokyo Night <span className="text-hairline-strong">·</span> Hyprland{' '}
              <span className="text-hairline-strong">·</span> kitty
            </div>
            <div className="flex items-baseline gap-1.5 pt-1">
              <span className="text-green">$</span>
              <span className="inline-block h-3.5 w-[7px] bg-blue" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
