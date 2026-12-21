import { projects } from '../data/projects'
import type { Project } from '../types'

function totalsOf(project: Project) {
  return (project.stats ?? []).reduce(
    (sum, row) => ({
      added: sum.added + row.added,
      removed: sum.removed + row.removed,
      updated: sum.updated + row.updated,
    }),
    { added: 0, removed: 0, updated: 0 },
  )
}

function DiffTable({ project }: { project: Project }) {
  const rows = project.stats ?? []
  const totals = totalsOf(project)
  const cols = 'grid-cols-[1fr_2.5rem_2.5rem_4rem]'

  return (
    <div className="mt-4 border-t border-hairline pt-3 font-mono text-[14px]">
      <div className={`grid ${cols} gap-x-2 text-[13px] text-mute`}>
        <span>area</span>
        <span className="text-right">new</span>
        <span className="text-right">gone</span>
        <span className="text-right">changed</span>
      </div>
      {rows.map((row) => (
        <div key={row.area} className={`grid ${cols} gap-x-2 py-0.5 tabular-nums`}>
          <span className="text-body">{row.area}</span>
          <span className="text-right text-green">{row.added ? `+${row.added}` : '0'}</span>
          <span className="text-right text-red">{row.removed ? `-${row.removed}` : '0'}</span>
          <span className="text-right text-yellow">{row.updated}</span>
        </div>
      ))}
      <div className={`mt-1 grid ${cols} gap-x-2 border-t border-hairline pt-1 text-[13px] tabular-nums`}>
        <span className="text-mute">total</span>
        <span className="text-right text-green">+{totals.added}</span>
        <span className="text-right text-red">-{totals.removed}</span>
        <span className="text-right text-yellow">{totals.updated}</span>
      </div>
    </div>
  )
}

function ChangeMix({ project }: { project: Project }) {
  const totals = totalsOf(project)
  const total = totals.added + totals.removed + totals.updated
  if (!total) return null

  const segments = [
    { key: 'changed', value: totals.updated, bar: 'bg-yellow/80', text: 'text-yellow' },
    { key: 'new', value: totals.added, bar: 'bg-green/80', text: 'text-green' },
    { key: 'gone', value: totals.removed, bar: 'bg-red/80', text: 'text-red' },
  ]

  return (
    <div className="mt-4">
      <div className="flex items-baseline justify-between font-mono text-[13px]">
        <span className="text-mute">change mix</span>
        <span className="text-mute tabular-nums">{total}</span>
      </div>
      <div className="mt-1.5 flex h-1.5 overflow-hidden rounded-[2px] bg-surface-2">
        {segments.map((segment) => (
          <span
            key={segment.key}
            className={segment.bar}
            style={{ width: `${(segment.value / total) * 100}%` }}
          />
        ))}
      </div>
      <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[13px] tabular-nums">
        {segments.map((segment) => (
          <span key={segment.key} className={segment.text}>
            {segment.value} {segment.key}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function FeaturedProject() {
  const project = projects.find((entry) => entry.featured)
  if (!project) return null

  return (
    <article className="overflow-hidden rounded-xl border border-hairline bg-surface">
      <div className="grid lg:grid-cols-[1.02fr_0.98fr]">
        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[13px]">
            <span className="text-mute">featured</span>
            <span className="text-hairline-strong">/</span>
            <span className="text-mute">01</span>
            <span className="ml-auto flex items-center gap-1.5 text-mute">
              <span className="h-1.5 w-1.5 bg-green" />
              active
            </span>
          </div>

          <h3 className="mt-4 text-2xl font-medium text-ink md:text-3xl">
            <a href={project.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-blue max-sm:inline-flex max-sm:min-h-11 max-sm:items-center">
              {project.name}
            </a>
          </h3>

          <p className="mt-3 max-w-lg text-[17px] leading-relaxed text-body">{project.tagline}</p>
          <p className="mt-3 max-w-lg text-[16px] leading-relaxed text-mute">{project.description}</p>

          <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[13px] text-mute">
            {project.topics.map((topic) => (
              <span key={topic}>#{topic}</span>
            ))}
          </div>

          {project.pipeline && (
            <div className="mt-6">
              <div className="font-mono text-[13px] text-mute">pipeline</div>
              <ol className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[13px]">
                {project.pipeline.map((step, index) => (
                  <li key={step} className="flex items-baseline gap-1.5">
                    <span className="text-mute tabular-nums">{String(index + 1).padStart(2, '0')}</span>
                    <span className="text-body">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px]">
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-ink underline-offset-4 transition-colors hover:text-blue hover:underline max-sm:inline-flex max-sm:min-h-11 max-sm:items-center"
            >
              repository ↗
            </a>
            {project.links?.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-mute underline-offset-4 transition-colors hover:text-ink hover:underline max-sm:inline-flex max-sm:min-h-11 max-sm:items-center"
              >
                {link.label} ↗
              </a>
            ))}
          </div>

          {project.advisories && project.advisories.length > 0 && (
            <div className="mt-6">
              <div className="font-mono text-[13px] text-mute">advisories</div>
              <div className="mt-2 grid grid-cols-[auto_1fr_auto] gap-x-4 border-t border-hairline pt-1.5 font-mono text-[13px]">
                <span className="text-mute">cve</span>
                <span className="text-mute">component</span>
                <span className="text-right text-mute">fixed</span>
                {project.advisories.map((advisory) => (
                  <div key={advisory.cve} className="contents">
                    <a
                      href="#/writing/hevc-layer-id"
                      className="text-blue underline-offset-4 transition-colors hover:text-ink hover:underline max-sm:inline-flex max-sm:min-h-11 max-sm:items-center"
                    >
                      {advisory.cve}
                    </a>
                    <span className="text-body">{advisory.component}</span>
                    <span className="text-right text-body tabular-nums">{advisory.fixed}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-hairline bg-canvas-soft lg:border-t-0 lg:border-l">
          <div className="flex items-center justify-between border-b border-hairline px-4 py-2.5 font-mono text-[13px]">
            <span className="text-mute">jb-research · diff</span>
            <span className="text-mute tabular-nums">24B119</span>
          </div>
          <div className="p-4 font-mono text-[14px] leading-relaxed md:p-5">
            <div>
              <span className="text-green">$</span> <span className="text-ink">jb diff 27.0.1 27.2</span>
            </div>

            {project.meta && (
              <div className="mt-2 grid grid-cols-[4.5rem_1fr] gap-y-0.5 text-[13px]">
                {project.meta.map(([key, value]) => (
                  <div key={key} className="contents">
                    <span className="text-mute">{key}</span>
                    <span className="break-words text-body">{value}</span>
                  </div>
                ))}
              </div>
            )}

            <DiffTable project={project} />
            <ChangeMix project={project} />

            <div className="mt-4 flex items-baseline gap-1.5">
              <span className="text-green">$</span>
              <span className="inline-block h-3 w-[6px] bg-blue" />
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
