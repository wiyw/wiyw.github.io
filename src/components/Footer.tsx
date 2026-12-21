import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-6 py-8 font-mono text-[13px] text-mute md:px-8">
        <span>© 2026 greyson</span>
        <span className="text-hairline-strong">/</span>
        <span>built with react · vite · tailwind</span>
        <span className="ml-auto flex items-center gap-4">
          <a href="#top" className="transition-colors hover:text-ink">
            top ↑
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center transition-colors hover:text-ink max-sm:min-h-11"
          >
            github ↗
          </a>
          <a
            href={profile.discordUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center transition-colors hover:text-ink max-sm:min-h-11"
          >
            discord ↗
          </a>
          <a
            href="https://github.com/wiyw/wiyw.github.io"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center transition-colors hover:text-ink max-sm:min-h-11"
          >
            source ↗
          </a>
          <span className="hidden sm:inline">⌘K</span>
        </span>
      </div>
    </footer>
  )
}
