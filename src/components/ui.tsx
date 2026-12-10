export type Tone = 'primary' | 'info' | 'success' | 'warning' | 'danger' | 'cyan' | 'magenta'

const toneText: Record<Tone, string> = {
  primary: 'text-accent',
  info: 'text-blue',
  success: 'text-green',
  warning: 'text-yellow',
  danger: 'text-red',
  cyan: 'text-cyan',
  magenta: 'text-magenta',
}

interface SectionHeaderProps {
  label: string
  meta?: string
  tone?: Tone
}

export function SectionHeader({ label, meta, tone = 'info' }: SectionHeaderProps) {
  return (
    <div className="mb-2 flex items-baseline gap-2 text-[13px] font-bold">
      <span className="text-border-strong">┤</span>
      <span className={`${toneText[tone]} uppercase tracking-[0.04em]`}>{label}</span>
      <span className="text-border-strong">├</span>
      <span className="ml-auto text-[11px] font-medium text-muted">{meta}</span>
    </div>
  )
}
