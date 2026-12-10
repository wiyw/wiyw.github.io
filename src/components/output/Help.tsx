import type { TerminalApi } from '../../types'
import { baseCommands } from '../../lib/commands'
import { SectionHeader } from '../ui'

export default function Help({ terminal }: { terminal: TerminalApi }) {
  return (
    <div className="max-w-xl">
      <SectionHeader label="commands" meta={`${baseCommands.length}`} tone="success" />
      <ul className="space-y-1">
        {baseCommands.map((spec) => (
          <li key={spec.name} className="flex flex-wrap items-baseline gap-x-3">
            <button
              type="button"
              onClick={() => terminal.run(spec.name)}
              className="min-w-20 text-left text-[13px] font-bold text-accent underline-offset-4 hover:text-accent-hover hover:underline"
            >
              {spec.name}
            </button>
            <span className="text-[12px] text-muted">{spec.desc}</span>
            {spec.aliases && <span className="text-[11px] text-dim">({spec.aliases.join(', ')})</span>}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[11px] text-dim">
        <span className="text-accent">tab</span> completes · <span className="text-accent">↑↓</span> walks history ·{' '}
        <span className="text-accent">ctrl+l</span> clears
      </p>
    </div>
  )
}
