import { otherRepos, projects } from '../data/projects'
import type { Project } from '../types'

function Meta({ project }: { project: Project }) {
  return (
    <div className="flex items-center gap-2 font-mono text-[11px] text-mute">
      {project.language && <span>{project.language}</span>}
      <span aria-hidden="true" className="ml-auto transition-colors group-hover:text-ink">
        ↗
      </span>
    </div>
  )
}

function Topics({ project, limit }: { project: Project; limit: number }) {
  return (
    <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-mute">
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
      className="group grid rounded-xl border border-hairline bg-surface p-6 transition-[transform,background-color,border-color] hover:-translate-y-0.5 hover:border-hairline-strong hover:bg-surface-2 motion-reduce:hover:translate-y-0 md:col-span-6 md:grid-cols-[1.1fr_0.9fr] md:gap-10 md:p-8"
    >
      <div>
        <Meta project={project} />
        <h3 className="mt-4 text-xl font-medium tracking-tight text-ink transition-colors group-hover:text-blue">
          {project.name}
        </h3>
        <p className="mt-2 text-[14px] leading-relaxed text-body">{project.tagline}</p>
      </div>
      <div className="mt-4 flex flex-col md:mt-0">
        <p className="text-[13px] leading-relaxed text-mute md:line-clamp-3">{project.description}</p>
        <div className="mt-auto pt-5">
          <Topics project={project} limit={4} />
        </div>
      </div>
    </a>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col rounded-xl border border-hairline bg-surface p-6 transition-[transform,background-color,border-color] hover:-translate-y-0.5 hover:border-hairline-strong hover:bg-surface-2 motion-reduce:hover:translate-y-0 md:col-span-2"
    >
      <Meta project={project} />
      <h3 className="mt-4 text-lg font-medium tracking-tight text-ink transition-colors group-hover:text-blue">
        {project.name}
      </h3>
      <p className="mt-2 text-[13px] leading-relaxed text-body">{project.tagline}</p>
      <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-mute">{project.description}</p>
      <div className="mt-auto pt-5">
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
      <div className="grid gap-4 md:grid-cols-6">
        {lead && <LeadCard project={lead} />}
        {rest.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="mt-6">
        <div className="font-mono text-[11px] text-mute">also on github</div>
        <ul className="mt-2 grid gap-x-8 gap-y-1 sm:grid-cols-2">
          {otherRepos.map((repo) => (
            <li key={repo.name}>
              <a
                href={repo.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-baseline gap-2 font-mono text-[11px] text-mute transition-colors hover:text-ink"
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
