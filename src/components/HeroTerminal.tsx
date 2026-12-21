import { useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { neofetchSpecs, profile } from '../data/profile'
import { projects } from '../data/projects'
import { posts } from '../content/blog'
import type { ThemeChoice } from '../lib/theme'

type Line = { id: number; kind: 'command' | 'output'; text: string }

const specs = neofetchSpecs.map((spec) => `${spec.key.padEnd(8)}${spec.value}`).join('\n')
const spec = (key: string) => neofetchSpecs.find((entry) => entry.key === key)?.value ?? ''
const projectNames = projects.map((project) => project.name).join('  ')
const cve = 'CVE-2026-112415  AppleAVD (vid.hevc)  fixed in 27.2 (24B119)'

const responses: Record<string, string[]> = {
  help: [
    'help       this list',
    'ls         what is here',
    'cat <f>    about · contact · cve · rice',
    'neofetch   machine and rice',
    'projects   project index',
    'open <p>   open a project repo',
    'cd <s>     jump to a section',
    'echo <t>   say it back',
    'date       the time here',
    'writing    posts',
    'theme <m>  auto · dark · light',
    'sudo       no',
    'clear      wipe the screen',
  ],
  ls: ['about.txt  contact.txt  cve.txt  rice.txt'],
  neofetch: [specs],
  projects: [projectNames],
  writing: posts.map((post) => `${post.slug}${post.draft ? '  (wip)' : ''}`),
  whoami: [`${profile.name} (${profile.handle}) · reverse engineer`],
}

function respond(name: string, arg: string): string[] {
  if (name === 'cat') {
    switch (arg.toLowerCase()) {
      case 'about.txt':
        return [`${profile.name} (${profile.handle}) · reverse engineer`, 'iOS firmware · patch diffing · CVEs', spec('loc')]
      case 'contact.txt':
        return [`github   ${profile.github}`, `discord  @${profile.discord}`, 'web      wiyw.github.io']
      case 'cve.txt':
        return [cve]
      case 'rice.txt':
        return [spec('rice')]
      default:
        return [`cat: ${arg || '?'}: no such file`]
    }
  }
  if (name === 'cd') {
    const target = arg.toLowerCase()
    if (!target || target === '~' || target === '..') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return ['cd ~']
    }
    const element = document.getElementById(target)
    if (!element) return [`cd: no such directory: ${arg}`]
    element.scrollIntoView({ behavior: 'smooth' })
    return [`cd ${target}`]
  }
  if (name === 'echo') return [arg]
  if (name === 'date') return [new Date().toString()]
  if (name === 'open') {
    const project = projects.find(
      (entry) => entry.id.toLowerCase() === arg.toLowerCase() || entry.name.toLowerCase() === arg.toLowerCase(),
    )
    if (!project) return [`open: ${arg || '?'}: no such project`]
    window.open(project.href, '_blank', 'noopener,noreferrer')
    return [`opening ${project.name} ↗`]
  }
  if (name === 'sudo') return ['wiyw is not in the sudoers file. This incident will be reported.']
  if (name in responses) return responses[name]
  if (!name) return []
  return [`command not found: ${name} · try help`]
}

const initial: Line[] = [
  { id: 0, kind: 'command', text: 'neofetch' },
  { id: 1, kind: 'output', text: specs },
  { id: 2, kind: 'command', text: 'cat rice.txt' },
  { id: 3, kind: 'output', text: spec('rice') },
  { id: 4, kind: 'command', text: 'ls ~/projects' },
  { id: 5, kind: 'output', text: projectNames },
]

export default function HeroTerminal({ onSetTheme }: { onSetTheme?: (choice: ThemeChoice) => void }) {
  const [lines, setLines] = useState<Line[]>(initial)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const outputRef = useRef<HTMLDivElement>(null)
  const idRef = useRef(initial.length)

  function scrollToEnd() {
    requestAnimationFrame(() => {
      const node = outputRef.current
      if (node) node.scrollTop = node.scrollHeight
    })
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    const raw = input.trim()
    if (!raw) return
    const [name, ...rest] = raw.split(/\s+/)
    const command = name.toLowerCase()
    const arg = rest.join(' ')

    if (command === 'clear') {
      setLines([])
    } else {
      let output = respond(command, arg)
      if (command === 'theme') {
        const value = arg.toLowerCase()
        const next = (['auto', 'dark', 'light'].includes(value) ? value : null) as ThemeChoice | null
        if (next && onSetTheme) {
          onSetTheme(next)
          output = [`theme: ${next}`]
        } else {
          output = ['usage: theme auto · dark · light']
        }
      }
      setLines((previous) => [
        ...previous,
        { id: idRef.current++, kind: 'command', text: raw },
        ...output.map((text) => ({ id: idRef.current++, kind: 'output' as const, text })),
      ])
    }

    setHistory((previous) => [raw, ...previous])
    setHistoryIndex(-1)
    setInput('')
    scrollToEnd()
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      const next = Math.min(historyIndex + 1, history.length - 1)
      if (history[next] !== undefined) {
        setHistoryIndex(next)
        setInput(history[next])
      }
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      const next = historyIndex - 1
      if (next < 0) {
        setHistoryIndex(-1)
        setInput('')
      } else {
        setHistoryIndex(next)
        setInput(history[next])
      }
    }
  }

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-hairline bg-surface">
      <div className="flex items-center gap-2 border-b border-hairline px-4 py-2.5">
        <span className="h-2 w-2 bg-red/70" />
        <span className="h-2 w-2 bg-yellow/70" />
        <span className="h-2 w-2 bg-green/70" />
        <span className="ml-2 font-mono text-[13px] text-mute">greyson@mac: ~</span>
        <span className="ml-auto font-mono text-[13px] text-mute">zsh · try help</span>
      </div>

      <div
        ref={outputRef}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
        tabIndex={0}
        className="max-h-[320px] min-h-0 flex-1 space-y-1 overflow-y-auto p-4 font-mono text-[14px] leading-relaxed md:p-5 lg:max-h-none"
      >
        {lines.map((line) =>
          line.kind === 'command' ? (
            <div key={line.id} className="flex items-baseline gap-1.5">
              <span className="text-green">$</span>
              <span className="text-ink">{line.text}</span>
            </div>
          ) : (
            <div key={line.id} className="whitespace-pre-wrap pb-2 text-mute">
              {line.text}
            </div>
          ),
        )}
      </div>

      <form
        onSubmit={submit}
        className="flex items-baseline gap-1.5 border-t border-hairline px-4 py-3 font-mono text-[14px] md:px-5"
      >
        <span className="text-green">$</span>
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder="help"
          aria-label="Terminal command"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          className="min-h-11 min-w-0 flex-1 bg-transparent text-ink caret-blue placeholder:text-hairline-strong focus:outline-none"
        />
      </form>
    </div>
  )
}
