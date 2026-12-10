import type { ReactNode } from 'react'

export interface CommandSpec {
  name: string
  desc: string
  aliases?: string[]
  args?: string[]
}

export interface TerminalApi {
  run: (raw: string) => void
  clear: () => void
  cwd: string
  changeDir: (target?: string) => string | null
}

export interface TerminalEntry {
  id: number
  command: string | null
  cwd?: string
  output: ReactNode
}

export interface Completion {
  value: string
  matches: string[]
}

export type TabId = 'home' | 'projects' | 'blog' | 'github' | 'contact'

export interface Tab {
  id: TabId
  label: string
  command: string
}

export interface ProjectStat {
  area: string
  added: number
  removed: number
  updated: number
}

export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  id: string
  name: string
  language: string
  featured?: boolean
  tagline: string
  description: string
  href: string
  links?: ProjectLink[]
  topics: string[]
  meta?: Array<[string, string]>
  stats?: ProjectStat[]
}

export interface PostMeta {
  title?: string
  date?: string
  tags?: string[]
  summary?: string
  draft?: boolean
}

export interface Post extends PostMeta {
  slug: string
  title: string
  date: string
  tags: string[]
  summary: string
  draft: boolean
  body: string
}

export interface GithubRepo {
  id: number
  name: string
  description: string | null
  language: string | null
  stargazers_count: number
  updated_at: string
  html_url: string
  fork: boolean
}

export interface GithubUser {
  login: string
  public_repos: number
  followers: number
}

export interface GithubEventPayload {
  commits?: unknown[]
  size?: number
  action?: string
  number?: number
  ref_type?: string
}

export interface GithubEvent {
  id?: string
  type: string
  repo: { name: string }
  created_at: string
  payload?: GithubEventPayload
}

export interface GithubData {
  user: GithubUser | null
  repos: GithubRepo[]
  events: GithubEvent[]
  fetchedAt: number
}

export type GithubStatus = 'loading' | 'live' | 'cached' | 'offline'

export interface GithubState {
  status: GithubStatus
  user: GithubUser | null
  repos: GithubRepo[]
  events: GithubEvent[]
  fetchedAt: number | null
  error: string | null
}

export type GithubHook = GithubState & { refresh: () => void }
