import { useCallback, useEffect, useRef, useState } from 'react'
import type { GithubData, GithubEvent, GithubHook, GithubRepo, GithubState, GithubUser } from '../types'

const CACHE_KEY = 'wiyw:github:v2'
const TTL = 10 * 60 * 1000
const API = 'https://api.github.com/users/wiyw'

function readCache(allowStale = false): GithubData | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw) as GithubData
    if (!allowStale && Date.now() - data.fetchedAt > TTL) return null
    return data
  } catch {
    return null
  }
}

function writeCache(data: GithubData): void {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(data))
  } catch {
    // storage can be unavailable (private mode); the fetch still worked
  }
}

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } })
  if (!response.ok) {
    throw new Error(response.status === 403 ? 'rate limited' : `github api ${response.status}`)
  }
  return (await response.json()) as T
}

function initialState(): GithubState {
  const cached = readCache()
  if (cached) return { status: 'cached', ...cached, error: null }
  return { status: 'loading', user: null, repos: [], events: [], fetchedAt: null, error: null }
}

export function useGithub(): GithubHook {
  const [state, setState] = useState<GithubState>(initialState)
  const inFlight = useRef(false)

  const load = useCallback(async (force = false) => {
    if (inFlight.current) return
    if (!force) {
      const hit = readCache()
      if (hit) {
        setState({ status: 'cached', ...hit, error: null })
        return
      }
    }

    inFlight.current = true
    setState((prev) => ({ ...prev, status: prev.repos.length ? 'cached' : 'loading', error: null }))

    try {
      const [user, repos, events] = await Promise.all([
        getJson<GithubUser>(API),
        getJson<GithubRepo[]>(`${API}/repos?sort=updated&per_page=100`),
        getJson<GithubEvent[]>(`${API}/events/public?per_page=10`),
      ])
      const data: GithubData = {
        user: { login: user.login, public_repos: user.public_repos, followers: user.followers },
        repos,
        events,
        fetchedAt: Date.now(),
      }
      writeCache(data)
      setState({ status: 'live', ...data, error: null })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'fetch failed'
      const stale = readCache(true)
      if (stale) {
        setState({ status: 'cached', ...stale, error: message })
      } else {
        setState((prev) => ({ ...prev, status: 'offline', error: message }))
      }
    } finally {
      inFlight.current = false
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const refresh = useCallback(() => {
    void load(true)
  }, [load])

  return { ...state, refresh }
}
