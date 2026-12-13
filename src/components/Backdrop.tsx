import { useEffect, useRef } from 'react'

const GAP = 28
const ACCENT = '122, 162, 247'

export default function Backdrop() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = 0
    let height = 0
    let raf = 0

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height)
      const phase = time / 1000
      for (let level = 0; level < 6; level += 1) {
        context.fillStyle = `rgba(${ACCENT}, ${0.05 + level * 0.045})`
        for (let x = GAP / 2; x < width; x += GAP) {
          for (let y = GAP / 2; y < height; y += GAP) {
            const wave = Math.sin((x + y * 0.7) * 0.011 - phase * 0.6)
            const bucket = Math.min(5, Math.max(0, Math.floor((wave + 1) * 3)))
            if (bucket === level) context.fillRect(x, y, 2, 2)
          }
        }
      }
    }

    const loop = (time: number) => {
      draw(time)
      raf = requestAnimationFrame(loop)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      if (reduce.matches) {
        draw(0)
      } else {
        raf = requestAnimationFrame(loop)
      }
    }

    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf)
      else start()
    }

    resize()
    start()
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    reduce.addEventListener('change', start)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
      reduce.removeEventListener('change', start)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />
}
