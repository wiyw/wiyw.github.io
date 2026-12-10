import { useEffect, useState } from 'react'

const links = [
  { href: '#work', label: 'work' },
  { href: '#writing', label: 'writing' },
  { href: '#about', label: 'about' },
  { href: '#contact', label: 'contact' },
]

export default function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors ${
        scrolled ? 'border-hairline bg-canvas/85 backdrop-blur-md' : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-6 px-6 md:px-8">
        <a href="#top" className="group flex items-baseline gap-2">
          <span className="font-mono text-[13px] font-semibold tracking-tight text-ink">wiyw</span>
          <span className="hidden font-mono text-[11px] text-dim transition-colors group-hover:text-mute sm:inline">
            ~/greyson
          </span>
        </a>

        <nav className="ml-auto hidden items-center gap-1 md:flex" aria-label="Sections">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-1.5 text-[13px] text-mute transition-colors hover:bg-surface-2 hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={onOpenPalette}
          className="ml-auto flex items-center gap-2 rounded-md border border-hairline bg-surface px-2.5 py-1.5 text-[12px] text-mute transition-colors hover:border-hairline-strong hover:text-ink md:ml-0"
          aria-label="Open command palette"
        >
          <span aria-hidden="true" className="font-mono text-[11px] text-dim">
            &gt;
          </span>
          <span className="hidden sm:inline">search</span>
          <kbd className="rounded border border-hairline px-1.5 py-0.5 font-mono text-[9.5px] text-dim">⌘K</kbd>
        </button>
      </div>
    </header>
  )
}
