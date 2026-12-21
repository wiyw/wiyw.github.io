import { useEffect, useRef } from 'react'

const GRID = 120
const DISK_HEX = {
  dark: ['#2a1230', '#5c1f3a', '#9c2f3f', '#d94f3a', '#ff7a45', '#ffb86b', '#ffe0a3', '#fff6e0'],
  light: ['#f7e9da', '#efd2b6', '#e3b591', '#d4956d', '#c1744c', '#a55530', '#82391b', '#5a240f'],
}
const STAR_HEX = {
  dark: ['#2a2f45', '#3a4058', '#565f89', '#7aa2f7', '#c0caf5', '#e0af68'],
  light: ['#9aa3b8', '#7f87a8', '#6b82c4', '#8a74c0', '#4b556b', '#c08a4a'],
}
const RING_HEX = { dark: '#ffe0a3', light: '#a55530' }

function pack(hex: string): number {
  const n = parseInt(hex.slice(1), 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  return ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0
}

const VOID = pack('#000000')

export default function BlackHole({ theme }: { theme: 'dark' | 'light' }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const buffer = document.createElement('canvas')
    buffer.width = GRID
    buffer.height = GRID
    const bufferContext = buffer.getContext('2d')
    if (!bufferContext) return

    const image = bufferContext.createImageData(GRID, GRID)
    const pixels = new Uint32Array(image.data.buffer)
    const base = new Uint32Array(GRID * GRID)

    const DISK = DISK_HEX[theme].map(pack)
    const STARS = STAR_HEX[theme].map(pack)
    const RING = pack(RING_HEX[theme])

    const put = (target: Uint32Array, x: number, y: number, color: number) => {
      if (x < 0 || y < 0 || x >= GRID || y >= GRID) return
      target[y * GRID + x] = color
    }

    for (let i = 0; i < 110; i += 1) {
      const x = Math.floor(Math.random() * GRID)
      const y = Math.floor(Math.random() * GRID)
      const color = STARS[Math.floor(Math.random() * STARS.length)]
      put(base, x, y, color)
      if (Math.random() < 0.12) {
        put(base, x + 1, y, color)
        put(base, x - 1, y, color)
        put(base, x, y + 1, color)
        put(base, x, y - 1, color)
      }
    }

    const gx = 24
    const gy = 30
    for (let i = 0; i < 320; i += 1) {
      const t = i / 320
      const angle = t * Math.PI * 5.5
      const radius = 2 + t * 17
      const x = Math.round(gx + Math.cos(angle) * radius)
      const y = Math.round(gy + Math.sin(angle) * radius * 0.55)
      const color = radius < 7 ? STARS[4] : radius < 12 ? STARS[3] : STARS[1]
      put(base, x, y, color)
      if (Math.random() < 0.35) put(base, x + 1, y, color)
    }
    for (let i = 0; i < 30; i += 1) {
      put(base, gx + Math.round((Math.random() - 0.5) * 5), gy + Math.round((Math.random() - 0.5) * 3), STARS[4])
    }

    const cx = GRID / 2
    const cy = GRID / 2 + 6

    const render = (time: number) => {
      const t = time / 1000
      pixels.set(base)

      for (let y = 0; y < GRID; y += 1) {
        for (let x = 0; x < GRID; x += 1) {
          const sx = x + 0.5 - cx
          const sy = y + 0.5 - cy
          const sr = Math.sqrt(sx * sx + sy * sy)
          const dx = sx
          const dy = sy / 0.42
          const dr = Math.sqrt(dx * dx + dy * dy)
          const index = y * GRID + x
          const front = sy > 0

          let disk = 0
          if (dr > 11 && dr < 31) {
            const angle = Math.atan2(dy, dx)
            const swirl = Math.sin(angle * 3 + dr * 0.42 - t * 1.4) * 0.5 + 0.5
            const falloff = 1 - (dr - 11) / 20
            disk = Math.pow(swirl, 1.4) * falloff * (front ? 1 : 0.5)
          }

          if (sr < 8.5) {
            pixels[index] = front && disk > 0.05 ? DISK[Math.min(7, Math.floor(disk * 8))] : VOID
          } else if (sr < 10.5) {
            pixels[index] = RING
          } else if (disk > 0.05) {
            pixels[index] = DISK[Math.min(7, Math.floor(disk * 8))]
          }
        }
      }

      for (let i = 0; i < 14; i += 1) {
        const angle = t * (0.2 + (i % 5) * 0.03) + i * 2.4
        const radius = 13 + (i % 7) * 2.4
        put(
          pixels,
          Math.round(cx + Math.cos(angle) * radius),
          Math.round(cy + Math.sin(angle) * radius * 0.42),
          i % 3 === 0 ? RING : DISK[6],
        )
      }

      bufferContext.putImageData(image, 0, 0)
      context.imageSmoothingEnabled = false
      context.clearRect(0, 0, canvas.width, canvas.height)
      context.drawImage(buffer, 0, 0, canvas.width, canvas.height)
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(rect.width * dpr))
      canvas.height = Math.max(1, Math.round(rect.height * dpr))
      render(0)
    }

    const loop = (time: number) => {
      render(time)
      raf = requestAnimationFrame(loop)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      if (reduce.matches) render(0)
      else raf = requestAnimationFrame(loop)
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
  }, [theme])

  return <canvas ref={ref} aria-hidden="true" className="block aspect-square w-full" />
}
