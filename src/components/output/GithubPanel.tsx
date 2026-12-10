import type { ReactNode } from 'react'
import type { GithubEvent, GithubRepo, GithubStatus } from '../../types'
import { projects } from '../../data/projects'
import { timeAgo } from '../../lib/format'
import { useGithub } from '../../hooks/useGithub'
import { SectionHeader } from '../ui'

const statusChip: Record<GithubStatus, { label: string; className: string }> = {
  loading: { label: 'loading', className: 'border-border-strong text-muted' },
  live: { label: 'live', className: 'border-green/50 text-green' },
  cached: { label: 'cached', className: 'border-yellow/50 text-yellow' },
  offline: { label: 'offline', className: 'border-red/50 text-red' },
}

const chartSeries = [
  'text-accent',
  'text-cyan',
  'text-blue',
  'text-green',
  'text-magenta',
  'text-yellow',
  'text-red',
  'text-muted',
]

const pinned = projects.find((project) => project.id === 'jb-research')

function describeEvent(event: GithubEvent): ReactNode {
  const repo = event.repo.name.replace(/^wiyw\//, '')
  switch (event.type) {
    case 'PushEvent': {
      const count = event.payload?.commits?.length ?? event.payload?.size ?? 1
      return (
        <>
          pushed <span className="text-text">{count} commit{count === 1 ? '' : 's'}</span> to{' '}
          <span className="text-blue">{repo}</span>
        </>
      )
    }
    case 'WatchEvent':
      return <>starred <span className="text-blue">{event.repo.name}</span></>
    case 'CreateEvent':
      return (
        <>
          created {event.payload?.ref_type ?? 'ref'} <span className="text-blue">{repo}</span>
        </>
      )
    case 'PullRequestEvent':
      return (
        <>
          {event.payload?.action ?? 'updated'} PR <span className="text-blue">#{event.payload?.number ?? '?'} in {repo}</span>
        </>
      )
    case 'IssuesEvent':
      return (
        <>
          {event.payload?.action ?? 'updated'} issue <span className="text-blue">#{event.payload?.number ?? '?'} in {repo}</span>
        </>
      )
    case 'ForkEvent':
      return <>forked <span className="text-blue">{repo}</span></>
    default:
      return (
        <>
          {event.type.replace(/Event$/, '').toLowerCase()} <span className="text-blue">{repo}</span>
        </>
      )
  }
}

function RepoRow({ repo, showAge = false }: { repo: GithubRepo; showAge?: boolean }) {
  const focus = repo.name === 'jb-research'
  return (
    <li className={`border-b border-border border-l-2 ${focus ? 'border-l-accent' : 'border-l-transparent'}`}>
      <a
        href={repo.html_url}
        target="_blank"
        rel="noreferrer"
        className="group flex flex-col gap-0.5 px-2 py-1.5 hover:bg-surface-2"
      >
        <span className="flex items-baseline gap-2">
          <span className={`text-[13px] font-medium ${focus ? 'text-accent' : 'text-text'} group-hover:text-cyan`}>
            {repo.name}
          </span>
          {repo.language && <span className="text-[10px] text-cyan">{repo.language}</span>}
          <span className="ml-auto shrink-0 text-[10px] text-muted tabular-nums">
            ★ {repo.stargazers_count}
            {showAge && ` · ${timeAgo(repo.updated_at)}`}
          </span>
        </span>
        {repo.description && <span className="truncate text-[11px] text-muted">{repo.description}</span>}
      </a>
    </li>
  )
}

function Skeleton() {
  return (
    <div className="mt-3 space-y-2" aria-hidden="true">
      {[0, 1, 2, 3].map((row) => (
        <div key={row} className="h-3 animate-pulse bg-surface-2" style={{ width: `${70 - row * 8}%` }} />
      ))}
    </div>
  )
}

function StatusHeader({
  chip,
  onRefresh,
  children,
}: {
  chip: { label: string; className: string }
  onRefresh: () => void
  children?: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-border pb-2 text-[12px]">
      <a
        href="https://github.com/wiyw"
        target="_blank"
        rel="noreferrer"
        className="text-blue underline-offset-4 hover:text-cyan hover:underline"
      >
        github.com/wiyw ↗
      </a>
      {children}
      <span className={`ml-auto border px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] ${chip.className}`}>
        {chip.label}
      </span>
      <button
        type="button"
        onClick={onRefresh}
        title="refetch from the github api"
        aria-label="refresh github data"
        className="text-muted hover:text-accent"
      >
        ↻
      </button>
    </div>
  )
}

function KpiBand({ followers, stars, repos }: { followers?: number; stars?: number; repos?: number }) {
  const items: Array<[string, number | undefined]> = [
    ['followers', followers],
    ['stars', stars],
    ['repos', repos],
  ]
  return (
    <div className="mt-2 grid grid-cols-3 border border-accent bg-surface">
      {items.map(([label, value], index) => (
        <div
          key={label}
          className={`px-3 py-2 ${index < items.length - 1 ? 'border-r border-border' : ''}`}
        >
          <div className="text-[10px] font-bold uppercase tracking-[0.06em] text-muted">{label}</div>
          <div className="text-[18px] font-bold text-accent tabular-nums">{value ?? '--'}</div>
        </div>
      ))}
    </div>
  )
}

function Pinned() {
  if (!pinned) return null
  return (
    <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1 border-l-2 border-l-accent bg-surface px-2 py-1.5 text-[11px]">
      <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-accent">pinned</span>
      <a
        href={pinned.href}
        target="_blank"
        rel="noreferrer"
        className="font-bold text-text underline-offset-4 hover:text-accent hover:underline"
      >
        {pinned.name}
      </a>
      <span className="text-muted">iOS patch diffing · CVE analysis · virtual device RE</span>
      {pinned.links?.map((link) => (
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
  )
}

function PanelTitle({ children, tone, className = '' }: { children: ReactNode; tone: string; className?: string }) {
  return (
    <h3 className={`mb-1 text-[11px] font-bold uppercase tracking-[0.06em] ${tone} ${className}`}>{children}</h3>
  )
}

export default function GithubPanel() {
  const { status, user, repos, events, fetchedAt, error, refresh } = useGithub()

  const languageMix = repos.reduce<Record<string, number>>((acc, repo) => {
    if (repo.language) acc[repo.language] = (acc[repo.language] ?? 0) + 1
    return acc
  }, {})
  const languages = Object.entries(languageMix)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
  const maxCount = languages[0]?.[1] ?? 1
  const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0)

  return (
    <div>
      <SectionHeader label="github" meta="api.github.com" tone="info" />
      <StatusHeader chip={statusChip[status]} onRefresh={refresh} />

      <KpiBand followers={user?.followers} stars={repos.length ? totalStars : undefined} repos={user?.public_repos} />
      <Pinned />

      {status === 'loading' && <Skeleton />}

      {status === 'offline' && (
        <div className="mt-3 text-[12px]">
          <p className="text-yellow">
            github api is rate limiting me{error ? ` (${error})` : ''}. the repos still live at github.com/wiyw.
          </p>
          <ul className="mt-2 space-y-1">
            {projects.map((project) => (
              <li key={project.id} className="flex flex-wrap gap-x-2">
                <span className="text-text">{project.name}</span>
                <span className="text-muted">{project.tagline}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {(status === 'live' || status === 'cached') && (
        <div className="mt-3 grid gap-5 md:grid-cols-[1.15fr_1fr]">
          <section>
            <PanelTitle tone="text-blue">recent repos</PanelTitle>
            <ul className="border-t border-border">
              {repos.slice(0, 8).map((repo) => (
                <RepoRow key={repo.id} repo={repo} />
              ))}
            </ul>
          </section>
          <section>
            <PanelTitle tone="text-magenta">activity</PanelTitle>
            <ul className="space-y-1.5">
              {events.map((event) => (
                <li key={event.id ?? `${event.type}-${event.created_at}`} className="flex items-baseline gap-2 text-[12px]">
                  <span className="text-dim">-</span>
                  <span className="min-w-0 flex-1 text-muted">{describeEvent(event)}</span>
                  <span className="shrink-0 text-[10px] text-dim tabular-nums">{timeAgo(event.created_at)}</span>
                </li>
              ))}
            </ul>
            <PanelTitle tone="text-cyan" className="mt-4">
              language mix <span className="font-medium normal-case tracking-normal text-muted">by repo count</span>
            </PanelTitle>
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-[11px]">
              {languages.map(([language, count], index) => (
                <span key={language} className="flex items-baseline gap-1.5">
                  <span className="text-muted">{language}</span>
                  <span className={chartSeries[index % chartSeries.length]}>
                    {'█'.repeat(Math.max(1, Math.round((count / maxCount) * 12)))}
                  </span>
                  <span className="text-dim tabular-nums">{count}</span>
                </span>
              ))}
            </div>
          </section>
          {fetchedAt && (
            <p className="text-[10px] text-dim md:col-span-2">
              fetched {timeAgo(new Date(fetchedAt).toISOString())}
              {status === 'cached' && ' · showing cache'}
              {error && ` · api said: ${error}`}
            </p>
          )}
        </div>
      )}
    </div>
  )
}

export function Repos({ filter }: { filter?: string }) {
  const { status, repos, fetchedAt, error, refresh } = useGithub()
  const needle = filter?.trim().toLowerCase() ?? ''
  const shown = needle
    ? repos.filter(
        (repo) =>
          repo.name.toLowerCase().includes(needle) ||
          (repo.language ?? '').toLowerCase().includes(needle) ||
          (repo.description ?? '').toLowerCase().includes(needle),
      )
    : repos

  return (
    <div>
      <SectionHeader label="repos" meta={repos.length ? `${shown.length}/${repos.length}` : undefined} tone="info" />
      <StatusHeader chip={statusChip[status]} onRefresh={refresh}>
        {needle && <span className="text-dim">filter: {filter}</span>}
      </StatusHeader>

      {status === 'loading' && <Skeleton />}

      {status === 'offline' && (
        <p className="mt-3 text-[12px] text-yellow">
          github api is rate limiting me{error ? ` (${error})` : ''}. the repos still live at github.com/wiyw.
        </p>
      )}

      {(status === 'live' || status === 'cached') && (
        <>
          <ul className="mt-2 border-t border-border">
            {shown.map((repo) => (
              <RepoRow key={repo.id} repo={repo} showAge />
            ))}
          </ul>
          {shown.length === 0 && <p className="mt-2 text-[12px] text-muted">nothing matches “{filter}”.</p>}
          {fetchedAt && (
            <p className="mt-2 text-[10px] text-dim">
              fetched {timeAgo(new Date(fetchedAt).toISOString())} · run repos &lt;filter&gt; to narrow
            </p>
          )}
        </>
      )}
    </div>
  )
}
