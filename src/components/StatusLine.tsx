import { useEffect, useState } from 'react'
import type { TabId } from '../types'
import { tabs } from './TabBar'

function Clock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <span className="tabular-nums">
      {now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' })}
    </span>
  )
}

function Hint({ keys, label }: { keys: string; label: string }) {
  return (
    <span>
      <span className="font-bold text-accent">{keys}</span> {label}
    </span>
  )
}

export default function StatusLine({ active }: { active: TabId | null }) {
  const label = tabs.find((tab) => tab.id === active)?.label ?? '~'

  return (
    <footer className="flex shrink-0 items-stretch border-t border-border bg-surface text-[10px] text-muted">
      <span className="bg-accent px-2 py-0.5 font-bold text-bg">zsh</span>
      <span className="px-2 py-0.5 font-medium text-text">{label}</span>
      <span className="ml-auto hidden items-center gap-2 px-2 sm:flex">
        <Hint keys="tab" label="complete" />
        <span className="text-border-strong">·</span>
        <Hint keys="↑↓" label="history" />
        <span className="text-border-strong">·</span>
        <Hint keys="^l" label="clear" />
      </span>
      <span className="border-l border-border px-2 py-0.5">
        <Clock />
      </span>
    </footer>
  )
}
