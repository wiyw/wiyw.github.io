import { projects } from '../data/projects'
import type { Project } from '../types'
import { ArrowLink, Chip } from './ui'

function DiffTable({ project }: { project: Project }) {
  const rows = project.stats ?? []
  const totals = rows.reduce(
    (sum, row) => ({
      added: sum.added + row.added,
      removed: sum.removed + row.removed,
      updated: sum.updated + row.updated,
    }),
    { added: 0, removed: 0, updated: 0 },
  )

  return (
    <div className="mt-4 border-t border-hairline pt-3 font-mono text-[11px]">
      <div className="grid grid-cols-[1fr_2.4rem_2.4rem_3.2rem] gap-x-2 text-[9.5px] uppercase tracking-[0.12em] text-dim">
        <span>area</span>
        <span className="text-right">new</span>
        <span className="text-right">gone</span>
        <span className="text-right">changed</span>
      </div>
      {rows.map((row) => (
        <div key={row.area} className="grid grid-cols-[1fr_2.4rem_2.4rem_3.2rem] gap-x-2 py-0.5">
          <span className="text-body">{row.area}</span>
          <span className="text-right text-green">{row.added ? `+${row.added}` : '0'}</span>
          <span className="text-right text-red">{row.removed ? `-${row.removed}` : '0'}</span>
          <span className="text-right text-yellow">{row.updated}</span>
        </div>
      ))}
      <div className="mt-1 grid grid-cols-[1fr_2.4rem_2.4rem_3.2rem] gap-x-2 border-t border-hairline pt-1 text-[10px]">
        <span className="text-dim">total</span>
        <span className="text-right text-green">+{totals.added}</span>
        <span className="text-right text-red">-{totals.removed}</span>
        <span className="text-right text-yellow">{totals.updated}</span>
      </div>
    </div>
  )
}

export default function FeaturedProject() {
  const project = projects.find((entry) => entry.featured)
  if (!project) return null

  return (
    <article className="relative overflow-hidden rounded-xl border border-hairline bg-surface">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_at_top_left,rgba(122,162,247,0.10),transparent_60%)]"
      />
      <div className="relative grid lg:grid-cols-[1.02fr_0.98fr]">
        <div className="p-6 md:p-9">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
            <span className="text-blue">featured</span>
            <span className="text-dim">/</span>
            <span className="text-dim">01</span>
            <Chip tone="green" className="ml-auto normal-case tracking-normal">
              active
            </Chip>
          </div>

          <h3 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-ink md:text-3xl">
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-blue"
            >
              {project.name}
            </a>
          </h3>

          <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-body">{project.tagline}</p>
          <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-mute">{project.description}</p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.topics.map((topic) => (
              <span
                key={topic}
                className="rounded-full border border-hairline px-2 py-0.5 font-mono text-[10px] text-dim"
              >
                #{topic}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
            <ArrowLink href={project.href} className="font-medium text-ink">
              repository
            </ArrowLink>
            {project.links?.map((link) => (
              <ArrowLink key={link.href} href={link.href}>
                {link.label}
              </ArrowLink>
            ))}
          </div>
        </div>

        <div className="border-t border-hairline bg-canvas-soft lg:border-t-0 lg:border-l">
          <div className="flex items-center justify-between border-b border-hairline px-4 py-2.5 font-mono text-[10.5px]">
            <span className="text-dim">jb-research · diff</span>
            <span className="text-green">24B119</span>
          </div>
          <div className="p-4 font-mono text-[11.5px] leading-relaxed md:p-5">
            <div>
              <span className="text-green">$</span> <span className="text-ink">jb diff 27.0.1 27.2</span>
            </div>
            <div className="mt-2 grid grid-cols-[4.2rem_1fr] gap-y-0.5 text-[11px]">
              <span className="text-dim">device</span>
              <span className="text-body">iPhone17,3 · vresearch101</span>
              <span className="text-dim">diff</span>
              <span className="text-body">24A446 → 24B119</span>
            </div>

            <DiffTable project={project} />

            {project.meta && (
              <div className="mt-4 grid grid-cols-[4.2rem_1fr] gap-y-0.5 border-t border-hairline pt-3 text-[10.5px]">
                {project.meta.map(([key, value]) => (
                  <div key={key} className="contents">
                    <span className="text-dim">{key}</span>
                    <span className="break-words text-mute">{value}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-4 flex items-baseline gap-1.5">
              <span className="text-green">$</span>
              <span className="inline-block h-3 w-[6px] animate-blink bg-blue" />
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
