import type { Tab, TabId } from '../types'

export const tabs: Tab[] = [
  { id: 'home', label: '~/', command: 'whoami' },
  { id: 'projects', label: 'projects', command: 'projects' },
  { id: 'blog', label: 'blog', command: 'blog' },
  { id: 'github', label: 'github', command: 'github' },
  { id: 'contact', label: 'contact', command: 'contact' },
]

interface TabBarProps {
  active: TabId | null
  onSelect: (command: string) => void
}

export default function TabBar({ active, onSelect }: TabBarProps) {
  return (
    <nav
      aria-label="sections"
      className="flex shrink-0 items-stretch overflow-x-auto border-b border-border bg-surface text-[12px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {tabs.map((tab, index) => {
        const isActive = active === tab.id
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelect(tab.command)}
            aria-current={isActive ? 'page' : undefined}
            className={`shrink-0 border-b-2 px-2.5 py-1.5 transition-colors ${
              isActive
                ? 'border-accent bg-bg-alt font-bold text-accent'
                : 'border-transparent text-muted hover:bg-surface-2 hover:text-text'
            }`}
          >
            <span className={isActive ? 'text-accent' : 'text-dim'}>{index}</span>
            <span className="mx-0.5 text-dim">:</span>
            {tab.label}
          </button>
        )
      })}
    </nav>
  )
}
