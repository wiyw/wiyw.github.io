import { otherRepos, projects } from '../data/projects'
import type { Project } from '../types'

function Meta({ project }: { project: Project }) {
  return (
    <div className="flex items-center gap-2 font-mono text-[13px] text-mute">
      {project.language && <span>{project.language}</span>}
      <span aria-hidden="true" className="ml-auto transition-colors group-hover:text-ink">
        ↗
      </span>
    </div>
  )
}

function Topics({ project, limit }: { project: Project; limit: number }) {
  return (
    <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[13px] text-mute">
      {project.topics.slice(0, limit).map((topic) => (
        <span key={topic}>#{topic}</span>
      ))}
    </div>
  )
}

function LeadCard({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      className="group grid rounded-xl border border-hairline bg-surface p-5 transition-[transform,background-color,border-color] hover:-translate-y-0.5 hover:border-hairline-strong hover:bg-surface-2 motion-reduce:hover:translate-y-0 md:col-span-6 md:p-8 md:grid-cols-[1.1fr_0.9fr] md:gap-10 md:p-8"
    >
      <div>
        <Meta project={project} />
        <h3 className="mt-4 text-xl font-medium tracking-tight text-ink transition-colors group-hover:text-blue">
          {project.name}
        </h3>
        <p className="mt-2 text-[16px] leading-relaxed text-body">{project.tagline}</p>
      </div>
      <div className="mt-4 flex flex-col md:mt-0">
        <p className="line-clamp-2 text-[15px] leading-relaxed text-mute md:line-clamp-3">{project.description}</p>
        <div className="mt-auto pt-5">
          <Topics project={project} limit={4} />
        </div>
      </div>
    </a>
  )
}

function ProjectCard({ project, span }: { project: Project; span: string }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      className={`group flex flex-col rounded-xl border border-hairline bg-surface p-4 transition-[transform,background-color,border-color] hover:-translate-y-0.5 hover:border-hairline-strong hover:bg-surface-2 motion-reduce:hover:translate-y-0 md:p-6 ${span}`}
    >
      <Meta project={project} />
      <h3 className="mt-3 text-lg font-medium tracking-tight text-ink transition-colors group-hover:text-blue md:mt-4">
        {project.name}
      </h3>
      <p className="mt-1.5 text-[15px] leading-relaxed text-body md:mt-2">{project.tagline}</p>
      <p className="mt-2 hidden line-clamp-2 text-[15px] leading-relaxed text-mute sm:block">{project.description}</p>
      <div className="mt-auto hidden pt-5 sm:block">
        <Topics project={project} limit={3} />
      </div>
    </a>
  )
}

export default function ProjectGrid() {
  const selected = projects.filter((project) => !project.featured)
  const [lead, ...rest] = selected

  return (
    <div className="mt-4">
      <div className="grid gap-3 md:grid-cols-6">
        {lead && <LeadCard project={lead} />}
        {rest.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            span={index < 3 ? 'md:col-span-2' : 'md:col-span-3'}
          />
        ))}
      </div>

      <div className="mt-6">
        <div className="font-mono text-[13px] text-mute">also on github</div>
        <ul className="mt-2 grid gap-x-8 gap-y-1 sm:grid-cols-2">
          {otherRepos.map((repo) => (
            <li key={repo.name}>
              <a
                href={repo.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-baseline gap-2 font-mono text-[13px] text-mute transition-colors hover:text-ink max-sm:min-h-11"
              >
                <span className="truncate">{repo.name}</span>
                <span
                  aria-hidden="true"
                  className="ml-auto text-hairline-strong transition-colors group-hover:text-ink"
                >
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
