import { posts } from '../content/blog'

interface VfsDir {
  dirs?: Record<string, VfsDir>
  files?: string[]
}

const tree: VfsDir = {
  dirs: {
    projects: {
      dirs: {
        'jb-research': {},
        horizon: {},
        'lfs-build': {},
        SekaiPop: {},
        'nixos-config': {},
      },
    },
    blog: {
      files: posts.map((post) => `${post.slug}.md`),
    },
  },
  files: ['contact.txt', 'README.md'],
}

function segmentsOf(path: string): string[] {
  return path === '~' ? [] : path.replace(/^~\//, '').split('/')
}

function walk(segments: string[]): VfsDir | null {
  let node = tree
  for (const segment of segments) {
    const next = node.dirs?.[segment]
    if (!next) return null
    node = next
  }
  return node
}

export function displayPath(segments: string[]): string {
  return segments.length ? `~/${segments.join('/')}` : '~'
}

export function resolveDir(cwd: string, target?: string): { path: string } | { error: string } {
  const trimmed = (target ?? '').trim()
  let segments: string[]

  if (trimmed === '' || trimmed === '~' || trimmed === '/') {
    segments = []
  } else {
    const absolute = trimmed.startsWith('~') || trimmed.startsWith('/')
    const rest = trimmed.startsWith('~/') ? trimmed.slice(2) : trimmed.replace(/^[~/]/, '')
    segments = absolute ? [] : segmentsOf(cwd)
    for (const part of rest.split('/')) {
      if (!part || part === '.') continue
      if (part === '..') {
        segments.pop()
      } else {
        segments.push(part)
      }
    }
  }

  const last = segments[segments.length - 1]
  const parent = walk(segments.slice(0, -1))
  if (last && parent?.files?.includes(last)) {
    return { error: `cd: not a directory: ${trimmed}` }
  }
  if (!walk(segments)) {
    return { error: `cd: no such file or directory: ${trimmed}` }
  }
  return { path: displayPath(segments) }
}

export function listDir(path: string): { dirs: string[]; files: string[] } {
  const node = walk(segmentsOf(path)) ?? tree
  return { dirs: Object.keys(node.dirs ?? {}), files: node.files ?? [] }
}
