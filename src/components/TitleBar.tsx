export default function TitleBar() {
  return (
    <header className="flex h-8 shrink-0 items-center gap-2 border-b border-border bg-surface px-3 text-[12px]">
      <span className="font-bold text-accent">wiyw</span>
      <span className="text-muted">@mac</span>
      <span className="text-border-strong" aria-hidden="true">
        |
      </span>
      <span className="truncate text-muted">~/wiyw.github.io</span>
      <a
        href="https://github.com/wiyw"
        target="_blank"
        rel="noreferrer"
        className="ml-auto shrink-0 text-blue underline-offset-4 hover:text-cyan hover:underline"
      >
        github ↗
      </a>
    </header>
  )
}
