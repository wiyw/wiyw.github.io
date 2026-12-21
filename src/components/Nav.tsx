import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'
import { useFocusTrap } from '../lib/focus'

const links = [
  { href: '#work', label: 'work' },
  { href: '#writing', label: 'writing' },
  { href: '#stack', label: 'stack' },
  { href: '#about', label: 'about' },
  { href: '#contact', label: 'contact' },
]

export default function Nav({
  onOpenPalette,
  paletteOpen,
  themeChoice,
  onCycleTheme,
}: {
  onOpenPalette: () => void
  paletteOpen: boolean
  themeChoice: 'auto' | 'dark' | 'light'
  onCycleTheme: () => void
}) {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  useFocusTrap(menuRef, menuOpen)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      const current = links.reduce((found, link) => {
        const section = document.getElementById(link.href.slice(1))
        return section && section.getBoundingClientRect().top <= 140 ? link.href : found
      }, '')
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setActive(atBottom ? links[links.length - 1].href : current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [menuOpen])

  return (
    <>
      <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors ${
        scrolled ? 'border-hairline bg-canvas/85 backdrop-blur-md' : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-6 md:gap-6 md:px-8">
        <a href="#top" className="group flex items-baseline gap-2 max-sm:min-h-11 max-sm:items-center">
          <span className="font-pixel text-[14px] text-ink">wiyw</span>
          <span className="hidden font-mono text-[13px] text-mute transition-colors group-hover:text-ink sm:inline">
            ~/greyson
          </span>
        </a>

        <nav className="ml-auto hidden items-center gap-1 md:flex" aria-label="Sections">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? 'true' : undefined}
              className={`rounded-md px-3 py-1.5 text-[15px] transition-colors hover:bg-surface-2 hover:text-ink ${
                active === link.href ? 'bg-surface-2 text-ink' : 'text-mute'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={onCycleTheme}
          aria-label={`Theme: ${themeChoice}. Click to change.`}
          className="ml-auto flex items-center rounded-lg border border-hairline bg-surface px-2.5 py-1.5 font-mono text-[13px] text-mute transition-colors hover:border-hairline-strong hover:text-ink max-md:min-h-11 md:ml-0"
        >
          {themeChoice}
        </button>

        <button
          type="button"
          onClick={onOpenPalette}
          className="flex items-center gap-2 rounded-lg border border-hairline bg-surface px-2.5 py-1.5 text-[14px] text-mute transition-colors hover:border-hairline-strong hover:text-ink max-md:min-h-11"
          aria-haspopup="dialog"
          aria-expanded={paletteOpen}
          aria-keyshortcuts="Meta+K Control+K /"
        >
          <span>search</span>
          <kbd className="hidden rounded border border-hairline px-1.5 py-0.5 font-mono text-[13px] text-mute sm:inline">
            ⌘K
          </kbd>
          <span className="sr-only"> - open command palette</span>
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="flex min-h-11 items-center rounded-lg border border-hairline bg-surface px-2.5 py-1.5 text-[14px] text-mute transition-colors hover:border-hairline-strong hover:text-ink md:hidden"
        >
          menu
        </button>
      </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex flex-col bg-canvas md:hidden"
        >
          <div className="flex h-16 items-center border-b border-hairline px-6">
            <span className="font-mono text-[15px] text-ink">wiyw</span>
            <span className="ml-2 font-mono text-[13px] text-mute">~/greyson</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="ml-auto rounded-lg border border-hairline px-3 py-1.5 font-mono text-[13px] text-mute transition-colors hover:border-hairline-strong hover:text-ink"
            >
              close
            </button>
          </div>

          <nav className="flex flex-1 flex-col justify-center px-6" aria-label="Sections">
            {links.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline gap-4 border-b border-hairline py-5 text-2xl text-ink first:border-t"
              >
                <span className="font-mono text-[13px] text-mute">{String(index + 1).padStart(2, '0')}</span>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-5 border-t border-hairline px-6 py-6 font-mono text-[13px] text-mute">
            <a href={profile.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-ink">
              github ↗
            </a>
            <a href={profile.discordUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-ink">
              discord ↗
            </a>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false)
                onOpenPalette()
              }}
              className="ml-auto transition-colors hover:text-ink"
            >
              search ⌘K
            </button>
          </div>
        </div>
      )}
    </>
  )
}
