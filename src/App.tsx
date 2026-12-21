import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Work from './components/Work'
import Writing from './components/Writing'
import Stack from './components/Stack'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CommandPalette from './components/CommandPalette'
import Backdrop from './components/Backdrop'
import { findPost } from './content/blog'
import { useTheme } from './lib/theme'
import type { Post } from './types'

const PostReader = lazy(() => import('./components/PostReader'))

function postFromLocation(): Post | null {
  const match = window.location.hash.match(/^#\/writing\/(.+)$/)
  return match ? findPost(decodeURIComponent(match[1])) : null
}

export default function App() {
  const { choice, theme, cycle, choose } = useTheme()
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [post, setPost] = useState<Post | null>(postFromLocation)

  useEffect(() => {
    const onPop = () => setPost(postFromLocation())
    window.addEventListener('popstate', onPop)
    window.addEventListener('hashchange', onPop)
    return () => {
      window.removeEventListener('popstate', onPop)
      window.removeEventListener('hashchange', onPop)
    }
  }, [])

  const openPost = useCallback((slug: string) => {
    window.history.pushState(null, '', `#/writing/${slug}`)
    setPost(findPost(slug))
  }, [])

  const closePost = useCallback(() => {
    window.history.pushState(null, '', window.location.pathname + window.location.search)
    setPost(null)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const typing =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      } else if (event.key === '/' && !typing) {
        event.preventDefault()
        setPaletteOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="relative min-h-screen bg-canvas">
      <Backdrop theme={theme} />
      <div className="relative z-10">
        <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-md focus:border focus:border-blue/40 focus:bg-surface focus:px-3 focus:py-2 focus:font-mono focus:text-[14px] focus:text-ink"
      >
        skip to content
      </a>
      <Nav onOpenPalette={() => setPaletteOpen(true)} paletteOpen={paletteOpen} themeChoice={choice} onCycleTheme={cycle} />
      <main id="content">
        <Hero theme={theme} />
        <Work />
        <Writing onOpenPost={openPost} />
        <Stack />
        <About onSetTheme={choose} />
        <Contact />
      </main>
      <Footer />
      </div>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} onOpenPost={openPost} onToggleTheme={cycle} />
      {post && (
        <Suspense
          fallback={
            <div className="fixed inset-0 z-50 grid place-items-center bg-canvas/85 backdrop-blur-sm">
              <div role="status" className="flex items-baseline gap-2 font-mono text-[15px] text-mute">
                <span className="text-green">$</span>
                <span>loading post</span>
                <span aria-hidden="true" className="inline-block h-4 w-[8px] bg-blue" />
              </div>
            </div>
          }
        >
          <PostReader post={post} onClose={closePost} onNavigate={openPost} />
        </Suspense>
      )}
    </div>
  )
}
