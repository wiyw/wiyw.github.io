import { useState } from 'react'
import type { Project } from '../../types'
import { otherRepos, projects } from '../../data/projects'
import { SectionHeader } from '../ui'

function StatsTable({ project }: { project: Project }) {
  if (!project.stats) return null
  return (
    <div className="mt-3 overflow-x-auto">
      <table className="w-full max-w-sm border-collapse text-left text-[11px] tabular-nums">
        <thead className="text-muted">
          <tr>
            <th className="border-b border-border-strong py-1 pr-3 font-bold uppercase tracking-[0.06em]">area</th>
            <th className="border-b border-border-strong py-1 pr-3 text-right font-bold uppercase tracking-[0.06em]">new</th>
            <th className="border-b border-border-strong py-1 pr-3 text-right font-bold uppercase tracking-[0.06em]">gone</th>
            <th className="border-b border-border-strong py-1 text-right font-bold uppercase tracking-[0.06em]">changed</th>
          </tr>
        </thead>
        <tbody>
          {project.stats.map((stat) => (
            <tr key={stat.area} className="text-text">
              <td className="border-b border-border py-1 pr-3">{stat.area}</td>
              <td className="border-b border-border py-1 pr-3 text-right text-green">+{stat.added}</td>
              <td className="border-b border-border py-1 pr-3 text-right text-red">-{stat.removed}</td>
              <td className="border-b border-border py-1 text-right text-yellow">~{stat.updated}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ProjectCard({ project, forceOpen = false }: { project: Project; forceOpen?: boolean }) {
  const [open, setOpen] = useState(forceOpen || project.featured === true)

  return (
    <article
      className={`border bg-surface transition-colors ${
        project.featured ? 'border-accent' : open ? 'border-border-strong' : 'border-border hover:border-blue'
      } ${project.featured ? 'md:col-span-2' : ''}`}
    >
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="w-full px-3 py-2.5 text-left"
      >
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className={`text-[14px] font-bold ${project.featured ? 'text-accent' : 'text-text'}`}>
            {project.name}
          </span>
          <span className="text-[11px] text-cyan">[{project.language}]</span>
          {project.featured && (
            <span className="border border-accent px-1 text-[10px] font-bold uppercase tracking-[0.06em] text-accent">
              focus
            </span>
          )}
          <span className="ml-auto text-muted">{open ? '[-]' : '[+]'}</span>
        </span>
        <span className="mt-1 block text-[12px] leading-relaxed text-muted">{project.tagline}</span>
      </button>

      {open && (
        <div className="animate-rise border-t border-border px-3 py-3 text-[12px]">
          <p className="leading-relaxed text-text">{project.description}</p>

          {project.meta && (
            <dl className="mt-3 grid grid-cols-[4.5rem_1fr] gap-x-3 gap-y-1">
              {project.meta.map(([key, value]) => (
                <div key={key} className="contents">
                  <dt className="text-muted">{key}</dt>
                  <dd className="break-words text-text">{value}</dd>
                </div>
              ))}
            </dl>
          )}

          <StatsTable project={project} />

          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.topics.map((topic) => (
              <span key={topic} className="border border-border px-1.5 py-0.5 text-[10px] text-magenta">
                #{topic}
              </span>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="font-bold text-accent underline-offset-4 hover:text-accent-hover hover:underline"
            >
              repo ↗
            </a>
            {project.links?.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-blue underline-offset-4 hover:text-cyan hover:underline"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>
      )}
    </article>
  )
}

export default function Projects({ only }: { only?: string }) {
  const shown = only ? projects.filter((project) => project.id === only) : projects

  return (
    <div>
      <SectionHeader label="projects" meta={only ? shown[0]?.name : `${shown.length} entries`} tone="primary" />
      <div className="grid gap-2 md:grid-cols-2">
        {shown.map((project) => (
          <ProjectCard key={project.id} project={project} forceOpen={only !== undefined} />
        ))}
      </div>
      {only === undefined && (
        <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[11px]">
          <span className="text-dim">also on github:</span>
          {otherRepos.map((repo) => (
            <a
              key={repo.name}
              href={repo.href}
              target="_blank"
              rel="noreferrer"
              className="text-muted underline-offset-4 hover:text-blue hover:underline"
            >
              {repo.name}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
