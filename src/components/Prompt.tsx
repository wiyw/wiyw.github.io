import type { KeyboardEvent, RefObject } from 'react'

export function PromptLabel({ cwd = '~' }: { cwd?: string }) {
  return (
    <span className="shrink-0 text-[13px] sm:text-[14px]">
      <span className="text-text">greyson@mac</span>
      <span className="text-muted"> {cwd} </span>
      <span className="font-bold text-accent">%</span>
      <span> </span>
    </span>
  )
}

interface PromptProps {
  inputRef: RefObject<HTMLInputElement | null>
  value: string
  cwd: string
  onChange: (value: string) => void
  onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void
  matches: string[] | null
}

export default function Prompt({ inputRef, value, cwd, onChange, onKeyDown, matches }: PromptProps) {
  const visible = matches ? matches.slice(0, 12) : []
  const hidden = matches ? matches.length - visible.length : 0

  return (
    <div className="border-t border-border bg-surface p-2 sm:p-3">
      <div className="flex items-center border border-border-strong border-l-2 border-l-accent bg-bg-alt px-2.5 py-1.5 focus-within:border-accent">
        <PromptLabel cwd={cwd} />
        <input
          ref={inputRef}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={onKeyDown}
          className="min-w-0 flex-1 bg-transparent text-[16px] text-text caret-accent outline-none sm:text-[14px]"
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="send"
          aria-label="terminal command"
        />
      </div>
      {matches && matches.length > 1 && (
        <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-dim sm:pl-[8.5rem]">
          {visible.map((match) => (
            <span key={match}>{match}</span>
          ))}
          {hidden > 0 && <span>+{hidden} more</span>}
        </div>
      )}
    </div>
  )
}
