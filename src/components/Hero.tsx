import { profile, neofetchSpecs } from '../data/profile'

function Prompt({ children }: { children: string }) {
  return (
    <div className="flex items-baseline gap-1.5">
      <span className="text-green">$</span>
      <span className="text-ink">{children}</span>
    </div>
  )
}

export default function Hero() {
  const loc = neofetchSpecs.find((spec) => spec.key === 'loc')?.value

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-56 right-[-10%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(122,162,247,0.14),rgba(187,154,247,0.06)_45%,transparent_70%)]"
      />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-6 md:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11.5px]">
            <span className="text-green">➜</span>
            <span className="text-blue">wiyw@mac</span>
            <span className="text-dim">:~$</span>
            <span className="text-mute">whoami</span>
            <span className="ml-1 inline-block h-3.5 w-[7px] animate-blink bg-blue" />
          </div>

          <h1 className="mt-6 text-[52px] leading-[0.95] font-semibold tracking-[-0.04em] text-ink md:text-[76px]">
            Greyson<span className="text-blue">.</span>
          </h1>

          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-body md:text-lg">
            Reverse engineer working on iOS internals, firmware diffing, and the tooling around it. I also rice Linux
            more than I should.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {['iOS RE', 'patch diffing', 'CVEs', 'NixOS'].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-hairline bg-surface px-2.5 py-1 font-mono text-[10.5px] text-mute"
              >
                {tag}
              </span>
            ))}
            {loc && (
              <span className="px-1 font-mono text-[10.5px] text-dim">
                <span className="text-hairline-strong">·</span> {loc}
              </span>
            )}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="rounded-full bg-ink px-5 py-2.5 text-[13px] font-medium text-canvas transition-colors hover:bg-white"
            >
              see the work
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-hairline-strong px-5 py-2.5 text-[13px] text-body transition-colors hover:border-blue/50 hover:text-ink"
            >
              github ↗
            </a>
            <a
              href="https://github.com/wiyw/jb-research"
              target="_blank"
              rel="noreferrer"
              className="px-2 font-mono text-[12px] text-mute transition-colors hover:text-blue"
            >
              jb-research ↗
            </a>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-3xl bg-[radial-gradient(circle_at_60%_20%,rgba(122,162,247,0.10),transparent_60%)]"
          />
          <div className="relative overflow-hidden rounded-xl border border-hairline bg-surface shadow-[0_24px_80px_-24px_rgba(0,0,0,0.8)]">
            <div className="flex items-center gap-2 border-b border-hairline px-4 py-2.5">
              <span className="h-2 w-2 rounded-full bg-red/70" />
              <span className="h-2 w-2 rounded-full bg-yellow/70" />
              <span className="h-2 w-2 rounded-full bg-green/70" />
              <span className="ml-2 font-mono text-[10.5px] text-dim">greyson@mac: ~</span>
              <span className="ml-auto font-mono text-[10px] text-dim">zsh</span>
            </div>
            <div className="space-y-1.5 p-4 font-mono text-[12px] leading-relaxed md:p-5 md:text-[12.5px]">
              <Prompt>whoami</Prompt>
              <div className="pb-2 text-mute">
                greyson <span className="text-dim">·</span> reverse engineer
              </div>
              <Prompt>cat focus.txt</Prompt>
              <div className="pb-2 text-mute">
                iOS RE <span className="text-dim">/</span> patch diffing <span className="text-dim">/</span> CVEs
              </div>
              <Prompt>ls ~/projects</Prompt>
              <div className="grid grid-cols-2 gap-x-4 pb-2 text-mute">
                <span className="text-blue">jb-research</span>
                <span>horizon</span>
                <span>lfs-build</span>
                <span>SekaiPop</span>
                <span>nixos-config</span>
                <span className="text-dim">…</span>
              </div>
              <Prompt>cat rice.txt</Prompt>
              <div className="pb-1 text-mute">
                Tokyo Night <span className="text-dim">·</span> Hyprland <span className="text-dim">·</span> kitty
              </div>
              <div className="flex items-baseline gap-1.5 pt-1">
                <span className="text-green">$</span>
                <span className="inline-block h-3.5 w-[7px] animate-blink bg-blue" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
