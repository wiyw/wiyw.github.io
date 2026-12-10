import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import type { TabId, TerminalApi, TerminalEntry } from '../types'
import TabBar from './TabBar'
import Prompt, { PromptLabel } from './Prompt'
import StatusLine from './StatusLine'
import { renderCommand } from './output'
import { complete } from '../lib/commands'
import { loginStamp } from '../lib/format'
import { resolveDir } from '../lib/vfs'
import Neofetch from './output/Neofetch'

function tabForCommand(raw: string): TabId | null {
  const parts = raw.trim().split(/\s+/)
  const first = parts[0] ?? ''
  switch (first) {
    case 'whoami':
    case 'neofetch':
      return 'home'
    case 'projects':
    case 'jb':
      return 'projects'
    case 'blog':
    case 'cat':
      return 'blog'
    case 'github':
    case 'repos':
      return 'github'
    case 'contact':
      return 'contact'
    case 'ls': {
      const second = parts[1]
      if (second === 'projects') return 'projects'
      if (second === 'blog' || second === 'writeups') return 'blog'
      return null
    }
    default:
      return null
  }
}

const HISTORY_KEY = 'wiyw:shell-history'

function readHistory(): string[] {
  try {
    const raw = sessionStorage.getItem(HISTORY_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : []
  } catch {
    return []
  }
}

function createInitialEntries(): TerminalEntry[] {
  return [
    { id: -2, command: null, output: <p className="text-[12px] text-dim">{loginStamp()}</p> },
    { id: -1, command: 'whoami', output: <Neofetch /> },
    {
      id: 0,
      command: null,
      output: (
        <p className="text-[12px] text-dim">
          type <span className="text-accent">help</span> for the full command list, or{' '}
          <span className="text-accent">jb</span> for the jb-research work.
        </p>
      ),
    },
  ]
}

export default function Terminal() {
  const [entries, setEntries] = useState<TerminalEntry[]>(createInitialEntries)
  const [value, setValue] = useState('')
  const [matches, setMatches] = useState<string[] | null>(null)
  const [active, setActive] = useState<TabId | null>(null)
  const [cwd, setCwd] = useState('~')
  const [cmdHistory, setCmdHistory] = useState<string[]>(readHistory)
  const historyPos = useRef(-1)
  const draft = useRef('')
  const nextId = useRef(1)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      inputRef.current?.focus({ preventScroll: true })
    }
  }, [])

  function scrollToEnd() {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }

  function clear() {
    setEntries([])
    setActive(null)
  }

  function changeDir(target?: string): string | null {
    const result = resolveDir(cwd, target)
    if ('error' in result) return result.error
    setCwd(result.path)
    return null
  }

  function run(raw: string) {
    const trimmed = raw.trim()
    if (!trimmed) return

    setCmdHistory((prev) => {
      if (prev[prev.length - 1] === trimmed) return prev
      const next = [...prev, trimmed].slice(-100)
      try {
        sessionStorage.setItem(HISTORY_KEY, JSON.stringify(next))
      } catch {
        // storage can be unavailable; the in-memory history still works
      }
      return next
    })
    historyPos.current = -1
    draft.current = ''
    setActive(tabForCommand(trimmed))

    const api: TerminalApi = { run, clear, cwd, changeDir }
    const output = renderCommand(trimmed, api)
    if (output !== null) {
      const entry: TerminalEntry = { id: nextId.current++, command: trimmed, cwd, output }
      setEntries((prev) => [...prev, entry])
      requestAnimationFrame(scrollToEnd)
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      event.preventDefault()
      run(value)
      setValue('')
      setMatches(null)
      return
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (!cmdHistory.length) return
      if (historyPos.current === -1) {
        draft.current = value
        historyPos.current = cmdHistory.length - 1
      } else {
        historyPos.current = Math.max(0, historyPos.current - 1)
      }
      setValue(cmdHistory[historyPos.current] ?? '')
      return
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (historyPos.current === -1) return
      if (historyPos.current >= cmdHistory.length - 1) {
        historyPos.current = -1
        setValue(draft.current)
      } else {
        historyPos.current += 1
        setValue(cmdHistory[historyPos.current] ?? '')
      }
      return
    }

    if (event.key === 'Tab') {
      event.preventDefault()
      const result = complete(value)
      setValue(result.value)
      setMatches(result.matches.length > 1 ? result.matches : null)
      return
    }

    if (event.ctrlKey && event.key.toLowerCase() === 'l') {
      event.preventDefault()
      clear()
      return
    }

    if (event.ctrlKey && event.key.toLowerCase() === 'c') {
      event.preventDefault()
      setValue('')
      setMatches(null)
    }
  }

  function handleChange(next: string) {
    setValue(next)
    setMatches(null)
  }

  function focusInput() {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      inputRef.current?.focus({ preventScroll: true })
    }
  }

  return (
    <>
      <TabBar active={active} onSelect={run} />
      <div
        ref={scrollRef}
        onClick={focusInput}
        role="log"
        aria-label="terminal output"
        className="min-h-0 flex-1 overflow-y-auto px-3 py-3 sm:px-4 sm:py-4"
      >
        <div className="space-y-3">
          {entries.map((entry) => (
            <div key={entry.id} className="animate-rise">
              {entry.command !== null && (
                <div className="mb-1 flex flex-wrap items-baseline gap-x-1.5 text-[13px] sm:text-[14px]">
                  <PromptLabel cwd={entry.cwd} />
                  <span className="break-all text-text">{entry.command}</span>
                </div>
              )}
              <div>{entry.output}</div>
            </div>
          ))}
        </div>
      </div>
      <Prompt
        inputRef={inputRef}
        value={value}
        cwd={cwd}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        matches={matches}
      />
      <StatusLine active={active} />
    </>
  )
}
