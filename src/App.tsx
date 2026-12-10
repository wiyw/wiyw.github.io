import { useCallback, useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Work from './components/Work'
import Writing from './components/Writing'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CommandPalette from './components/CommandPalette'
import PostReader from './components/PostReader'
import { findPost } from './content/blog'
import type { Post } from './types'

function postFromLocation(): Post | null {
  const match = window.location.hash.match(/^#\/writing\/(.+)$/)
  return match ? findPost(decodeURIComponent(match[1])) : null
}

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [post, setPost] = useState<Post | null>(postFromLocation)

  useEffect(() => {
    const onPop = () => setPost(postFromLocation())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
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
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="min-h-screen bg-canvas">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-md focus:border focus:border-blue/40 focus:bg-surface focus:px-3 focus:py-2 focus:font-mono focus:text-[12px] focus:text-ink"
      >
        skip to content
      </a>
      <Nav onOpenPalette={() => setPaletteOpen(true)} />
      <main id="content">
        <Hero />
        <Work />
        <Writing onOpenPost={openPost} />
        <About />
        <Contact />
      </main>
      <Footer />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} onOpenPost={openPost} />
      {post && <PostReader post={post} onClose={closePost} />}
    </div>
  )
}
