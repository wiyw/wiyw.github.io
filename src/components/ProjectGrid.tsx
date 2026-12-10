import { otherRepos, projects } from '../data/projects'
import type { Project } from '../types'

const languageColors: Record<string, string> = {
  Python: 'bg-blue',
  Rust: 'bg-orange',
  Shell: 'bg-green',
  QML: 'bg-purple',
  Nix: 'bg-cyan',
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col rounded-xl border border-hairline bg-surface p-6 transition-colors hover:border-hairline-strong hover:bg-surface-2"
    >
      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
        <span className={`h-1.5 w-1.5 rounded-full ${languageColors[project.language] ?? 'bg-mute'}`} />
        <span className="text-mute">{project.language}</span>
        <span className="ml-auto text-[12px] text-dim transition-colors group-hover:text-blue" aria-hidden="true">
          ↗
        </span>
      </div>

      <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-blue">
        {project.name}
      </h3>
      <p className="mt-2 text-[13.5px] leading-relaxed text-body">{project.tagline}</p>
      <p className="mt-2 line-clamp-2 text-[12.5px] leading-relaxed text-mute">{project.description}</p>

      <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
        {project.topics.slice(0, 4).map((topic) => (
          <span
            key={topic}
            className="rounded-full border border-hairline px-2 py-0.5 font-mono text-[10px] text-dim transition-colors group-hover:text-mute"
          >
            #{topic}
          </span>
        ))}
      </div>
    </a>
  )
}

export default function ProjectGrid() {
  const selected = projects.filter((project) => !project.featured)

  return (
    <div className="mt-6">
      <div className="grid gap-4 md:grid-cols-2">
        {selected.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-2 font-mono text-[10.5px]">
        <span className="uppercase tracking-[0.14em] text-dim">also on github</span>
        {otherRepos.map((repo) => (
          <a
            key={repo.name}
            href={repo.href}
            target="_blank"
            rel="noreferrer"
            className="text-mute transition-colors hover:text-blue"
          >
            {repo.name}
          </a>
        ))}
      </div>
    </div>
  )
}
