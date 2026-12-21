import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { posts } from '../content/blog'
import { projects } from '../data/projects'
import { profile } from '../data/profile'
import { useFocusTrap } from '../lib/focus'

interface Command {
  id: string
  group: 'navigate' | 'projects' | 'writing' | 'elsewhere'
  label: string
  hint?: string
  keywords?: string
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
  onSetTheme,
}: {
  open: boolean
  onClose: () => void
  onOpenPost: (slug: string) => void
  onSetTheme: (choice: 'auto' | 'dark' | 'light') => void
}) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  useFocusTrap(panelRef, open)

  const commands = useMemo<Command[]>(() => {
    const navigate: Command[] = ['work', 'writing', 'stack', 'about', 'contact'].map((id) => ({
      id: `nav-${id}`,
      group: 'navigate',
      label: id[0].toUpperCase() + id.slice(1),
      hint: 'section',
      keywords: `cd ${id} go ${id}`,
      run: () => scrollToSection(id),
    }))
    const projectCommands: Command[] = projects.map((project) => ({
      id: `project-${project.id}`,
      group: 'projects',
      label: project.name,
      hint: project.language,
      keywords: `open ${project.id.toLowerCase()}`,
      run: () => openUrl(project.href),
    }))
    const writing: Command[] = posts.map((post) => ({
      id: `post-${post.slug}`,
      group: 'writing',
      label: post.title,
      hint: post.draft ? 'draft' : post.date,
      keywords: `read ${post.slug}`,
      run: () => onOpenPost(post.slug),
    }))
    const elsewhere: Command[] = [
      {
        id: 'link-github',
        group: 'elsewhere',
        label: 'GitHub · wiyw',
        hint: 'github.com',
        keywords: 'open github',
        run: () => openUrl(profile.github),
      },
      {
        id: 'link-discord',
        group: 'elsewhere',
        label: `Discord · ${profile.discord}`,
        hint: 'profile',
        keywords: 'open discord',
        run: () => openUrl(profile.discordUrl),
      },
      {
        id: 'link-jb-analysis',
        group: 'elsewhere',
        label: 'jb-research · diff reports',
        hint: 'repo',
        run: () => openUrl('https://github.com/wiyw/jb-research-analysis'),
      },
      {
        id: 'link-rss',
        group: 'elsewhere',
        label: 'Writing · RSS feed',
        hint: 'rss',
        keywords: 'rss feed subscribe',
        run: () => openUrl('/rss.xml'),
      },
      ...(['auto', 'dark', 'light'] as const).map((mode) => ({
        id: `theme-${mode}`,
        group: 'elsewhere' as const,
        label: `Theme · ${mode}`,
        hint: mode === 'auto' ? 'system' : mode,
        keywords: `theme ${mode}`,
        run: () => onSetTheme(mode),
      })),
    ]
    return [...navigate, ...projectCommands, ...writing, ...elsewhere]
  }, [onOpenPost, onSetTheme])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return commands
    return commands.filter((command) =>
      `${command.label} ${command.hint ?? ''} ${command.keywords ?? ''} ${groupLabels[command.group]}`
        .toLowerCase()
        .includes(needle),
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
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="animate-palette w-full max-w-xl overflow-hidden rounded-xl border border-hairline-strong bg-surface shadow-[0_32px_120px_-20px_rgba(0,0,0,0.9)]"
      >
        <div className="flex items-center gap-3 border-b border-hairline px-4">
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActive(0)
            }}
            onKeyDown={onInputKeyDown}
            placeholder="Jump to a project, post, or section"
            className="h-12 min-w-0 flex-1 bg-transparent text-[16px] text-ink placeholder:text-mute focus:outline-none"
            aria-label="Search commands"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-autocomplete="list"
            aria-activedescendant={filtered[active]?.id}
          />
          <kbd className="rounded border border-hairline px-1.5 py-0.5 font-mono text-[13px] text-mute">esc</kbd>
        </div>

        <div ref={listRef} className="max-h-[52vh] overflow-y-auto p-2">
          <div id="command-list" role="listbox" aria-label="Commands">
            {grouped.map(({ group, items }) => (
              <div key={group} role="group" aria-label={groupLabels[group]} className="mb-1">
                <div aria-hidden="true" className="px-2.5 py-1.5 font-mono text-[13px] text-mute">
                  {groupLabels[group]}
                </div>
                {items.map((command) => {
                  const index = filtered.indexOf(command)
                  const isActive = index === active
                  return (
                    <button
                      key={command.id}
                      id={command.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      data-active={isActive}
                      onMouseEnter={() => setActive(index)}
                      onClick={() => run(command)}
                      className={`flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left text-[15px] transition-colors max-sm:min-h-11 ${
                        isActive
                          ? 'bg-surface-3 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]'
                          : 'text-body'
                      }`}
                    >
                      <span className="min-w-0 flex-1 truncate">{command.label}</span>
                      {command.hint && (
                        <span className="shrink-0 font-mono text-[13px] text-mute">{command.hint}</span>
                      )}
                    </button>
                  )
                })}
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="px-3 py-10 text-center font-mono text-[14px] text-mute">
              nothing matches “{query}”
            </div>
          )}
        </div>

        <div className="flex items-center gap-4 border-t border-hairline px-4 py-2 font-mono text-[13px] text-mute">
          <span>↑↓ navigate</span>
          <span>↵ open</span>
          <span className="ml-auto">wiyw ~ command</span>
        </div>
      </div>
    </div>
  )
}
