import { neofetchSpecs, profile } from '../data/profile'
import { useGithub } from '../hooks/useGithub'
import { timeAgo } from '../lib/format'
import type { GithubEvent, GithubStatus } from '../types'
import { Section } from './ui'

const statusMeta: Record<GithubStatus, { label: string; dot: string }> = {
  loading: { label: 'loading', dot: 'bg-mute' },
  live: { label: 'live', dot: 'bg-green' },
  cached: { label: 'cached', dot: 'bg-yellow' },
  offline: { label: 'offline', dot: 'bg-red' },
}

function describeEvent(event: GithubEvent): string {
  const repo = event.repo.name.replace(/^wiyw\//, '')
  switch (event.type) {
    case 'PushEvent': {
      const count = event.payload?.commits?.length ?? event.payload?.size ?? 1
      return `pushed ${count} commit${count === 1 ? '' : 's'} to ${repo}`
    }
    case 'WatchEvent':
      return `starred ${event.repo.name}`
    case 'CreateEvent':
      return `created ${event.payload?.ref_type ?? 'ref'} in ${repo}`
    case 'PullRequestEvent':
      return `${event.payload?.action ?? 'updated'} PR #${event.payload?.number ?? '?'} in ${repo}`
    case 'IssuesEvent':
      return `${event.payload?.action ?? 'updated'} issue #${event.payload?.number ?? '?'} in ${repo}`
    case 'ForkEvent':
      return `forked ${repo}`
    default:
      return `${event.type.replace(/Event$/, '').toLowerCase()} ${repo}`
  }
}

function GithubCard() {
  const { status, user, repos, events, fetchedAt, error, refresh } = useGithub()
  const meta = statusMeta[status]
  const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0)
  const recent = repos.filter((repo) => !repo.fork).slice(0, 6)
  const languageCounts = Object.entries(
    repos.reduce<Record<string, number>>((acc, repo) => {
      if (repo.language) acc[repo.language] = (acc[repo.language] ?? 0) + 1
      return acc
    }, {}),
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
  const maxLanguage = languageCounts[0]?.[1] ?? 1
  const stats: Array<[string, number | undefined]> = [
    ['followers', user?.followers],
    ['repos', user?.public_repos],
    ['stars', repos.length ? totalStars : undefined],
  ]

  return (
    <div className="overflow-hidden rounded-xl border border-hairline bg-surface">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-hairline px-4 py-3 font-mono text-[11px]">
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center text-mute transition-colors hover:text-ink max-sm:min-h-11"
        >
          github.com/wiyw ↗
        </a>
        <span className="flex items-center gap-1.5 text-mute">
          <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
          {meta.label}
        </span>
        <button
          type="button"
          onClick={refresh}
          title="Refetch from the GitHub API"
          aria-label="Refresh GitHub data"
          className="ml-auto inline-flex items-center text-mute transition-colors hover:text-ink max-sm:min-h-11"
        >
          refresh
        </button>
      </div>

      <div className="grid grid-cols-3 divide-x divide-hairline border-b border-hairline">
        {stats.map(([label, value]) => (
          <div key={label} className="px-4 py-3">
            <div className="font-mono text-[11px] text-mute">{label}</div>
            <div className="mt-1 text-xl font-medium text-ink tabular-nums">{value ?? '--'}</div>
          </div>
        ))}
      </div>

      {status === 'offline' ? (
        <div className="p-4 text-[13px] leading-relaxed">
          <p className="text-yellow">The GitHub API is rate limiting me{error ? ` (${error})` : ''}.</p>
          <p className="mt-1 text-mute">
            The repos still live at{' '}
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="text-blue transition-colors hover:text-ink"
            >
              github.com/wiyw
            </a>
            .
          </p>
        </div>
      ) : status === 'loading' ? (
        <div className="space-y-2 p-4" aria-hidden="true">
          {[0, 1, 2, 3].map((row) => (
            <div
              key={row}
              className="h-3 animate-pulse rounded bg-surface-2"
              style={{ width: `${78 - row * 11}%` }}
            />
          ))}
        </div>
      ) : (
        <>
          <div className="p-4">
            <div className="font-mono text-[11px] text-mute">recent repos</div>
            <ul className="mt-2 space-y-1">
              {recent.map((repo) => (
                <li key={repo.id}>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-baseline gap-2 text-[13px] max-sm:min-h-11 max-sm:items-center"
                  >
                    <span
                      className={`truncate transition-colors group-hover:text-ink ${
                        repo.name === 'jb-research' ? 'text-blue' : 'text-body'
                      }`}
                    >
                      {repo.name}
                    </span>
                    {repo.language && <span className="shrink-0 font-mono text-[11px] text-mute">{repo.language}</span>}
                    <span className="ml-auto shrink-0 font-mono text-[11px] text-mute tabular-nums">
                      ★ {repo.stargazers_count} · {timeAgo(repo.updated_at)}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-hairline p-4">
            <div className="font-mono text-[11px] text-mute">language mix · repos</div>
            <ul className="mt-2 space-y-1.5">
              {languageCounts.map(([language, count], index) => (
                <li key={language} className="flex items-center gap-3 font-mono text-[11px]">
                  <span className="w-20 shrink-0 truncate text-mute">{language}</span>
                  <span className="h-1 flex-1 overflow-hidden rounded-[2px] bg-surface-2">
                    <span
                      className={`block h-full ${index === 0 ? 'bg-blue' : 'bg-hairline-strong'}`}
                      style={{ width: `${(count / maxLanguage) * 100}%` }}
                    />
                  </span>
                  <span className="w-4 shrink-0 text-right text-mute tabular-nums">{count}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-hairline p-4">
            <div className="font-mono text-[11px] text-mute">activity</div>
            <ul className="mt-2 space-y-1">
              {events.slice(0, 5).map((event) => (
                <li
                  key={event.id ?? `${event.type}-${event.created_at}`}
                  className="flex items-baseline gap-2 text-[12px]"
                >
                  <span className="text-hairline-strong">-</span>
                  <span className="min-w-0 flex-1 truncate text-mute">{describeEvent(event)}</span>
                  <span className="shrink-0 font-mono text-[11px] text-mute">{timeAgo(event.created_at)}</span>
                </li>
              ))}
            </ul>
            {fetchedAt && (
              <p className="mt-3 font-mono text-[11px] text-mute">
                fetched {timeAgo(new Date(fetchedAt).toISOString())}
              </p>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default function About() {
  return (
    <Section
      id="about"
      index="03"
      title="About"
      aside="The short version, plus what the machine looks like right now"
    >
      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <p className="max-w-xl text-[15px] leading-relaxed text-body">
            I'm Greyson, <span className="font-mono text-ink">wiyw</span> online. Most of my time goes into iOS
            firmware work: pulling IPSWs apart, diffing two releases, and chasing the interesting dylibs through
            decompilers until a CVE makes sense.
          </p>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-body">
            The rest is spread across Inversion Studios (real estate photography and 3D modeling), a Yocto layer
            for the Arduino UNO Q, a Linux From Scratch cross-build for ARM, and a NixOS + Hyprland setup that
            changes more often than it should.
          </p>

          <dl className="mt-8 grid grid-cols-[5.5rem_1fr] gap-x-4 gap-y-2 border-t border-hairline pt-6 font-mono text-[12px]">
            {neofetchSpecs.map((spec) => (
              <div key={spec.key} className="contents">
                <dt className="text-mute">{spec.key}</dt>
                <dd className="text-body">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <GithubCard />
      </div>
    </Section>
  )
}
