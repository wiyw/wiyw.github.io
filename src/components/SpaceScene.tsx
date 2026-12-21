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

const SKY_HEX = {
  dark: {
    cool: ['#0a0d18', '#101731', '#1a2450', '#2b3a74', '#44589e', '#6b82c4', '#9ab8ff', '#c9a6ff', '#ff9ad5'],
    warm: ['#0a0d18', '#1a1020', '#331a2e', '#5c2a3c', '#8f4442', '#c96a4c', '#f0a05c', '#ffd08a', '#fff1d6'],
  },
  light: {
    cool: ['#f4f1e8', '#e7e9f1', '#d3daeb', '#bbc8e1', '#a1b2d2', '#8799bf', '#6f80a8', '#7d6496', '#a26085'],
    warm: ['#f4f1e8', '#f5e7e2', '#eed3ce', '#e2b9b8', '#d3a1a7', '#c08994', '#aa717f', '#925a6b', '#7a4556'],
  },
}

export const SCENES = [
  { id: 'blackhole', label: 'black hole' },
  { id: 'wormhole', label: 'wormhole' },
  { id: 'supernova', label: 'supernova' },
  { id: 'pulsar', label: 'pulsar' },
  { id: 'galaxy', label: 'galaxy' },
  { id: 'comet', label: 'comet' },
  { id: 'eclipse', label: 'eclipse' },
] as const

export type SceneId = (typeof SCENES)[number]['id']

const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
]

const bayerAt = (x: number, y: number) => (BAYER[y & 3][x & 3] + 0.5) / 16 - 0.5

const fract = (value: number) => value - Math.floor(value)
const hash = (x: number, y: number) => fract(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453)

function rgbOf(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function pack(hex: string): number {
  const [r, g, b] = rgbOf(hex)
  return ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0
}

function packRgb(r: number, g: number, b: number): number {
  return ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0
}

const VOID = pack('#000000')

export default function SpaceScene({ scene, theme }: { scene: SceneId; theme: 'dark' | 'light' }) {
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
    const SKY_COOL_RGB = SKY_HEX[theme].cool.map(rgbOf)
    const SKY_WARM_RGB = SKY_HEX[theme].warm.map(rgbOf)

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

      if (scene === 'blackhole') {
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
      } else {
        for (let y = 0; y < GRID; y += 1) {
          for (let x = 0; x < GRID; x += 1) {
            const dx = x + 0.5 - cx
            const dy = y + 0.5 - cy
            const r = Math.sqrt(dx * dx + dy * dy)
            const angle = Math.atan2(dy, dx)
            let value = 0
            let warmth = 0

            if (scene === 'wormhole') {
              const swirl = Math.sin(angle * 2 + r * 0.5 - t * 1.8) * 0.5 + 0.5
              const rings = 0.5 + 0.5 * Math.sin(r * 0.9 - t * 1.5)
              const tunnel = Math.exp(-r / 22)
              const rim = Math.exp(-((r - 5.5) ** 2) / 6)
              value = tunnel * (0.35 + rings * 0.45 + swirl * 0.25) + rim * 0.9
              if (r < 3.5) value *= 0.2
              warmth = Math.min(1, rim * 0.8 + tunnel * 0.25)
            } else if (scene === 'supernova') {
              const core = Math.exp(-r * 5) * (1 + 0.2 * Math.sin(t * 3))
              const phase = (t * 0.12) % 1
              const shockRadius = 6 + phase * 30
              const shock = Math.exp(-((r - shockRadius) ** 2) / 8) * (1 - phase) * 1.4
              const filaments =
                Math.pow(0.5 + 0.5 * Math.sin(angle * 7 + r * 0.5 - t * 0.6), 3) * Math.exp(-r / 18) * 0.8
              value = core * 1.4 + shock + filaments
              warmth = Math.min(1, core * 1.2 + shock * 0.4)
              if (hash(x, y) > 0.985 && r < 40) {
                value += 0.5
                warmth = 0.6
              }
            } else if (scene === 'galaxy') {
              const spiral = angle + 2.2 * Math.log(r + 2) - t * 0.25
              const arm = Math.pow(0.5 + 0.5 * Math.cos(3 * spiral), 3)
              const disk = Math.exp(-r / 16)
              const core = Math.exp(-r * 4) * 1.3
              const grain = 0.55 + hash(Math.floor(x / 2), Math.floor(y / 2)) * 0.65
              value = disk * arm * grain + core
              warmth = Math.min(1, core * 1.2)
            } else if (scene === 'comet') {
              const headX = cx - 8 + Math.sin(t * 0.35) * 10
              const headY = cy - 10
              const ox = x + 0.5 - headX
              const oy = y + 0.5 - headY
              const distance = Math.sqrt(ox * ox + oy * oy)
              const dirX = Math.cos(-0.5)
              const dirY = Math.sin(-0.5)
              const along = ox * dirX + oy * dirY
              const across = -ox * dirY + oy * dirX
              const tail =
                along > 0 ? Math.exp(-(across * across) / (5 + along * 0.7)) * Math.exp(-along / 28) : 0
              const head = Math.exp(-distance * 1.1) * 1.7
              value = head + tail * (0.65 + 0.35 * Math.sin(along * 0.5 - t * 3))
              warmth = Math.min(1, head * 1.1 + tail * 0.25)
            } else if (scene === 'eclipse') {
              if (r < 10) {
                pixels[y * GRID + x] = VOID
                continue
              }
              const corona = Math.exp(-(r - 10) / 6) * (0.7 + 0.3 * Math.sin(angle * 5 + t * 0.8))
              const diamond = Math.exp(-((angle - 0.6) ** 2) / 0.02) * Math.exp(-((r - 10.5) ** 2) / 1.5) * 1.6
              value = corona + diamond
              warmth = 0.55
            } else {
              const axis = t * 0.8
              const beam = Math.pow(Math.abs(Math.cos(angle - axis)), 24) * Math.exp(-r / 25) * 1.6
              const core = Math.exp(-r * 3.5) * 1.3
              const rings = Math.exp(-((r - 10) ** 2) / 20) * 0.3 * (0.5 + 0.5 * Math.sin(r * 2 - t * 3))
              value = beam + core + rings
              warmth = Math.min(1, core * 1.3)
            }

            const level = Math.max(0, Math.min(8, Math.round(value * 7 + bayerAt(x, y) * 0.9)))
            if (level === 0) continue
            const w = Math.min(1, Math.max(0, warmth))
            const cool = SKY_COOL_RGB[level]
            const warm = SKY_WARM_RGB[level]
            pixels[y * GRID + x] = packRgb(
              Math.round(cool[0] + (warm[0] - cool[0]) * w),
              Math.round(cool[1] + (warm[1] - cool[1]) * w),
              Math.round(cool[2] + (warm[2] - cool[2]) * w),
            )
          }
        }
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
  }, [scene, theme])

  return <canvas ref={ref} aria-hidden="true" className="block aspect-square w-full" />
}
