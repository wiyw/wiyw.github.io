import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { posts } from '../content/blog'
import { projects } from '../data/projects'
import { profile } from '../data/profile'

interface Command {
  id: string
  group: 'navigate' | 'projects' | 'writing' | 'elsewhere'
  label: string
  hint?: string
  icon: string
  run: () => void
}

const groupOrder = ['navigate', 'projects', 'writing', 'elsewhere'] as const

const groupLabels: Record<Command['group'], string> = {
  navigate: 'Navigate',
  projects: 'Projects',
  writing: 'Writing',
  elsewhere: 'Elsewhere',
}

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

function openUrl(href: string) {
  window.open(href, '_blank', 'noopener,noreferrer')
}

export default function CommandPalette({
  open,
  onClose,
  onOpenPost,
}: {
  open: boolean
  onClose: () => void
  onOpenPost: (slug: string) => void
}) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  const commands = useMemo<Command[]>(() => {
    const navigate: Command[] = [
      { id: 'nav-work', group: 'navigate', label: 'Work', hint: 'section', icon: '~/', run: () => scrollToSection('work') },
      { id: 'nav-writing', group: 'navigate', label: 'Writing', hint: 'section', icon: '~/', run: () => scrollToSection('writing') },
      { id: 'nav-about', group: 'navigate', label: 'About', hint: 'section', icon: '~/', run: () => scrollToSection('about') },
      { id: 'nav-contact', group: 'navigate', label: 'Contact', hint: 'section', icon: '~/', run: () => scrollToSection('contact') },
    ]
    const projectCommands: Command[] = projects.map((project) => ({
      id: `project-${project.id}`,
      group: 'projects',
      label: project.name,
      hint: project.language,
      icon: '{}',
      run: () => openUrl(project.href),
    }))
    const writing: Command[] = posts.map((post) => ({
      id: `post-${post.slug}`,
      group: 'writing',
      label: post.title,
      hint: post.draft ? 'draft' : post.date,
      icon: '#',
      run: () => onOpenPost(post.slug),
    }))
    const elsewhere: Command[] = [
      {
        id: 'link-github',
        group: 'elsewhere',
        label: 'GitHub · wiyw',
        hint: 'github.com',
        icon: '↗',
        run: () => openUrl(profile.github),
      },
      {
        id: 'link-discord',
        group: 'elsewhere',
        label: `Discord · ${profile.discord}`,
        hint: 'profile',
        icon: '↗',
        run: () => openUrl(profile.discordUrl),
      },
      {
        id: 'link-jb-analysis',
        group: 'elsewhere',
        label: 'jb-research · diff reports',
        hint: 'repo',
        icon: '↗',
        run: () => openUrl('https://github.com/wiyw/jb-research-analysis'),
      },
    ]
    return [...navigate, ...projectCommands, ...writing, ...elsewhere]
  }, [onOpenPost])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return commands
    return commands.filter((command) =>
      `${command.label} ${command.hint ?? ''} ${groupLabels[command.group]}`.toLowerCase().includes(needle),
    )
  }, [commands, query])

  const grouped = groupOrder
    .map((group) => ({ group, items: filtered.filter((command) => command.group === group) }))
    .filter((entry) => entry.items.length > 0)

  useEffect(() => {
    if (!open) return
    setQuery('')
    setActive(0)
    const frame = requestAnimationFrame(() => inputRef.current?.focus())
    return () => cancelAnimationFrame(frame)
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  useEffect(() => {
    if (!open) return
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [active, open, filtered])

  function run(command: Command) {
    onClose()
    command.run()
  }

  function onInputKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((index) => Math.min(index + 1, filtered.length - 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((index) => Math.max(index - 1, 0))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      const command = filtered[active]
      if (command) run(command)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    }
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="animate-palette w-full max-w-xl overflow-hidden rounded-xl border border-hairline-strong bg-surface shadow-[0_32px_120px_-20px_rgba(0,0,0,0.9)]"
      >
        <div className="flex items-center gap-3 border-b border-hairline px-4">
          <span aria-hidden="true" className="font-mono text-[12px] text-blue">
            ›
          </span>
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActive(0)
            }}
            onKeyDown={onInputKeyDown}
            placeholder="Jump to a project, post, or section…"
            className="h-12 min-w-0 flex-1 bg-transparent text-[14px] text-ink placeholder:text-dim focus:outline-none"
            aria-label="Search commands"
          />
          <kbd className="rounded border border-hairline px-1.5 py-0.5 font-mono text-[9.5px] text-dim">esc</kbd>
        </div>

        <div ref={listRef} className="max-h-[52vh] overflow-y-auto p-2">
          {grouped.map(({ group, items }) => (
            <div key={group} className="mb-1">
              <div className="px-2 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-dim">
                {groupLabels[group]}
              </div>
              {items.map((command) => {
                const index = filtered.indexOf(command)
                const isActive = index === active
                return (
                  <button
                    key={command.id}
                    type="button"
                    data-active={isActive}
                    onMouseEnter={() => setActive(index)}
                    onClick={() => run(command)}
                    className={`flex w-full items-center gap-3 rounded-md px-2 py-2 text-left text-[13px] transition-colors ${
                      isActive ? 'bg-surface-3 text-ink' : 'text-body'
                    }`}
                  >
                    <span
                      className={`grid h-6 w-6 shrink-0 place-items-center rounded border font-mono text-[10px] ${
                        isActive ? 'border-blue/40 bg-blue/10 text-blue' : 'border-hairline text-dim'
                      }`}
                    >
                      {command.icon}
                    </span>
                    <span className="min-w-0 flex-1 truncate">{command.label}</span>
                    {command.hint && (
                      <span className="shrink-0 font-mono text-[9.5px] text-dim">{command.hint}</span>
                    )}
                    {isActive && (
                      <span aria-hidden="true" className="font-mono text-[10px] text-dim">
                        ↵
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="px-3 py-10 text-center font-mono text-[11px] text-dim">
              nothing matches “{query}”
            </div>
          )}
        </div>

        <div className="flex items-center gap-4 border-t border-hairline px-4 py-2 font-mono text-[9.5px] text-dim">
          <span>↑↓ navigate</span>
          <span>↵ open</span>
          <span className="ml-auto">wiyw ~ command</span>
        </div>
      </div>
    </div>
  )
}
