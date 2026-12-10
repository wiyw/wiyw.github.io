import type { CommandSpec, Completion } from '../types'
import { posts } from '../content/blog'

export const baseCommands: CommandSpec[] = [
  { name: 'help', desc: 'list every command' },
  { name: 'whoami', desc: 'the short version of me', aliases: ['neofetch'] },
  { name: 'projects', desc: 'open the project index', aliases: ['ls projects'] },
  { name: 'jb', desc: 'jb-research, up close' },
  { name: 'blog', desc: 'read writeups', args: ['<post>'], aliases: ['cat writeups'] },
  { name: 'github', desc: 'live repos + activity from the api' },
  { name: 'repos', desc: 'every public repo, filterable', args: ['<filter>'] },
  { name: 'contact', desc: 'where to find me' },
  { name: 'clear', desc: 'wipe the scrollback' },
  { name: 'ls', desc: 'list a directory', args: ['projects', 'blog'] },
  { name: 'cd', desc: 'change directory', args: ['<dir>', '..', '~'] },
  { name: 'pwd', desc: 'print the working directory' },
  { name: 'cat', desc: 'print a file', args: ['writeups', 'writeups/<post>.md'] },
]

function completionCandidates(): string[] {
  const base = [
    'help',
    'whoami',
    'neofetch',
    'projects',
    'jb',
    'ls',
    'ls projects',
    'ls blog',
    'cd',
    'cd projects',
    'cd blog',
    'cd ..',
    'cd ~',
    'pwd',
    'blog',
    'cat',
    'cat writeups',
    'github',
    'repos',
    'repos python',
    'repos rust',
    'contact',
    'clear',
  ]
  const postCommands = posts.flatMap((post) => [`blog ${post.slug}`, `cat writeups/${post.slug}.md`])
  return [...base, ...postCommands]
}

export function complete(value: string): Completion {
  const trimmed = value.replace(/\s+$/, '')
  const candidates = completionCandidates()
  const matches = candidates.filter((candidate) => candidate.startsWith(trimmed) && candidate !== trimmed)
  if (matches.length === 0) return { value, matches: [] }

  let prefix = matches[0]
  for (const match of matches) {
    while (prefix && !match.startsWith(prefix)) prefix = prefix.slice(0, -1)
  }

  if (matches.length === 1) return { value: `${prefix} `, matches }
  return { value: prefix, matches }
}
