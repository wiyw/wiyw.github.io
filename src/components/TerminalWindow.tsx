import type { ReactNode } from 'react'
import TitleBar from './TitleBar'

export default function TerminalWindow({ children }: { children: ReactNode }) {
  return (
    <section className="flex h-full w-full flex-col overflow-hidden bg-bg">
      <TitleBar />
      {children}
    </section>
  )
}
