import { neofetchSpecs, profile } from '../../data/profile'

const art = [
  '█   █ █ █   █ █   █',
  '█   █ █ █   █ █   █',
  '█ █ █ █  █ █  █ █ █',
  '█ █ █ █   █   █ █ █',
  ' █ █  █   █    █ █ ',
]

function Banner() {
  return (
    <pre aria-hidden="true" className="select-none text-[11px] leading-[1.35] text-accent sm:text-[12px]">
      {art.map((line, index) => (
        <span key={index} className="block">
          {line}
          {index === art.length - 1 && <span className="animate-blink text-cyan">_</span>}
        </span>
      ))}
    </pre>
  )
}

export default function Neofetch() {
  return (
    <section className="border border-accent bg-surface px-3 py-3 sm:px-4">
      <div className="flex items-baseline gap-2 text-[16px] font-bold">
        <span className="text-border-strong">┤</span>
        <span className="text-accent">{profile.host}</span>
        <span className="text-border-strong">├</span>
        <span className="ml-auto text-[10px] font-medium uppercase tracking-[0.06em] text-muted">whoami</span>
      </div>
      <div className="mt-3 flex flex-col gap-5 sm:flex-row sm:gap-8">
        <Banner />
        <div className="min-w-0 flex-1">
          <dl className="grid grid-cols-[4.5rem_1fr] gap-x-3 gap-y-1 text-[12px] sm:text-[13px]">
            {neofetchSpecs.map((spec) => (
              <div key={spec.key} className="contents">
                <dt className="text-muted">{spec.key}</dt>
                <dd className="text-text">{spec.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 max-w-md text-[12px] text-muted">{profile.tagline}.</p>
        </div>
      </div>
    </section>
  )
}
