import { useEffect, useRef } from 'react'

interface Star {
  x: number
  y: number
  size: number
  phase: number
  speed: number
  color: string
  parallax: number
  alpha: number
}

interface GalaxyDot {
  x: number
  y: number
  color: string
  size: number
  alpha: number
}

interface Meteor {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  max: number
  length: number
  boost: number
}

interface Cross {
  x: number
  y: number
  arm: number
  phase: number
  speed: number
  color: string
}

interface SkyNode {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  phase: number
  speed: number
  color: string
}

interface Palette {
  star: string[]
  dot: string[]
  cool: [number, number, number][]
  warm: [number, number, number][]
  meteorHead: string
  meteorTail: string
}

const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
]

const rgb = (hex: string): [number, number, number] => {
  const n = parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

const PALETTES: Record<'dark' | 'light', Palette> = {
  dark: {
    star: ['#c0caf5', '#c0caf5', '#7aa2f7', '#7aa2f7', '#9ece6a', '#e0af68', '#828bb0'],
    dot: ['#c0caf5', '#9ab8ff', '#c9a6ff', '#ff9ad5', '#ffe0a3', '#7dcfff'],
    cool: ['#0b0b14', '#101731', '#1a2450', '#2b3a74', '#44589e', '#6b82c4', '#9ab8ff', '#c9a6ff', '#ff9ad5'].map(rgb),
    warm: ['#0b0b14', '#1a1020', '#331a2e', '#5c2a3c', '#8f4442', '#c96a4c', '#f0a05c', '#ffd08a', '#fff1d6'].map(rgb),
    meteorHead: '#e6e9f5',
    meteorTail: '#7aa2f7',
  },
  light: {
    star: ['#7f87a8', '#7aa2f7', '#a88bd6', '#c08a4a', '#7f9c5a', '#9aa3b8'],
    dot: ['#6b82c4', '#8a74c0', '#c07aa8', '#c0a06b', '#7f9cc9', '#a88bc9'],
    cool: ['#f4f1e8', '#e7e9f1', '#d3daeb', '#bbc8e1', '#a1b2d2', '#8799bf', '#6f80a8', '#7d6496', '#a26085'].map(rgb),
    warm: ['#f4f1e8', '#f5e7e2', '#eed3ce', '#e2b9b8', '#d3a1a7', '#c08994', '#aa717f', '#925a6b', '#7a4556'].map(rgb),
    meteorHead: '#3f4258',
    meteorTail: '#6f8ac6',
  },
}

const packRgb = (r: number, g: number, b: number) => ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0

const hash2 = (x: number, y: number): number => {
  let n = x * 374761393 + y * 668265263
  n = (n ^ (n >> 13)) * 1274126177
  n ^= n >> 16
  return (n >>> 0) / 4294967295
}

const valueNoise = (x: number, y: number): number => {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const xf = x - xi
  const yf = y - yi
  const u = xf * xf * (3 - 2 * xf)
  const v = yf * yf * (3 - 2 * yf)
  const a = hash2(xi, yi)
  const b = hash2(xi + 1, yi)
  const c = hash2(xi, yi + 1)
  const d = hash2(xi + 1, yi + 1)
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}

const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)]

const wrap = (value: number, max: number) => ((value % max) + max) % max

const bayerAt = (x: number, y: number) => (BAYER[y & 3][x & 3] + 0.5) / 16 - 0.5

function buildDots(count: number, colors: string[]): GalaxyDot[] {
  const points: GalaxyDot[] = []
  const push = (x: number, y: number, color: string, size: number, alpha: number) => {
    points.push({ x, y, color, size, alpha })
  }

  for (let i = 0; i < count; i += 1) {
    const x = (Math.random() - 0.5) * 4.4
    const y = ((Math.random() + Math.random() + Math.random()) / 3 - 0.5) * 1.1
    push(x, y, pick(colors), Math.random() < 0.1 ? 2 : 1, 0.35 + Math.random() * 0.6)
  }

  for (let i = 0; i < 120; i += 1) {
    const x = (Math.random() - 0.5) * 1.2
    const y = (Math.random() + Math.random() - 1) * 0.25
    push(x, y, colors[i % colors.length], Math.random() < 0.3 ? 2 : 1, 1)
  }

  return points
}

export default function Backdrop({ theme }: { theme: 'dark' | 'light' }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const palette = PALETTES[theme]
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = 0
    let height = 0
    let stars: Star[] = []
    let crosses: Cross[] = []
    let nodes: SkyNode[] = []
    let pairs: Array<[number, number]> = []
    let meteors: Meteor[] = []
    let nextMeteor = 3000
    let last = 0
    let raf = 0
    let scrollTarget = window.scrollY
    let scrollCurrent = window.scrollY
    let maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    let nebulaStep = -1
    const dots = theme === 'dark' ? buildDots(window.innerWidth < 640 ? 1200 : 2000, palette.dot) : []

    const nebula = document.createElement('canvas')
    const nebulaContext = nebula.getContext('2d')

    const renderNebula = (progress: number) => {
      if (!nebulaContext) return
      const bw = width < 640 ? 160 : 260
      const bh = Math.max(120, Math.round((bw * height) / width))
      if (nebula.width !== bw || nebula.height !== bh) {
        nebula.width = bw
        nebula.height = bh
      }
      const image = nebulaContext.createImageData(bw, bh)
      const data = new Uint32Array(image.data.buffer)
      const unit = Math.min(bw, bh) / 2
      const zoom = 1 + progress * 0.9
      const cosT = Math.cos(-0.38)
      const sinT = Math.sin(-0.38)

      for (let y = 0; y < bh; y += 1) {
        const ny = (y - bh / 2) / unit
        for (let x = 0; x < bw; x += 1) {
          const nx = (x - bw / 2) / unit
          const zx = (nx * cosT - ny * sinT) * zoom
          const zy = (nx * sinT + ny * cosT) * zoom

          const warp = zy + 0.1 * Math.sin(zx * 1.6 + 0.8)
          const band = Math.exp(-(warp * warp) / 0.2)
          if (band < 0.02) continue

          const n1 = valueNoise(zx * 1.4 + 7, zy * 1.4 + 3)
          const n2 = valueNoise(zx * 3.8 + 2, zy * 3.8 + 9)
          const n3 = valueNoise(zx * 9 + 5, zy * 9 + 1)
          const clouds = 0.3 + n1 * 0.55 + n2 * 0.3 + n3 * 0.15
          const rift = Math.max(0, 1 - Math.abs(valueNoise(zx * 2.6 + 4, zy * 5.5 + 6) - 0.48) * 5)
          const core = Math.exp(-(zx * zx) / 0.55) * band
          const value = band * clouds * 0.62 * (1 - rift * band * 0.8) + core * 0.3

          const level = Math.max(0, Math.min(8, Math.round(value * 7.5 + bayerAt(x, y) * 0.9)))
          if (level === 0) continue

          const warmth = Math.min(1, core * 1.6 + n2 * 0.08)
          const cool = palette.cool[level]
          const warm = palette.warm[level]
          data[y * bw + x] = packRgb(
            Math.round(cool[0] + (warm[0] - cool[0]) * warmth),
            Math.round(cool[1] + (warm[1] - cool[1]) * warmth),
            Math.round(cool[2] + (warm[2] - cool[2]) * warmth),
          )
        }
      }

      nebulaContext.putImageData(image, 0, 0)
    }

    const makeStar = (parallax: number, alpha: number, sizes: number[]): Star => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: sizes[Math.floor(Math.random() * sizes.length)],
      phase: Math.random() * Math.PI * 2,
      speed: 0.3 + Math.random() * 0.9,
      color: palette.star[Math.floor(Math.random() * palette.star.length)],
      parallax,
      alpha,
    })

    const buildSky = () => {
      nodes = Array.from({ length: 44 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 0.5) * 10,
        size: Math.random() < 0.25 ? 3 : Math.random() < 0.5 ? 2 : 1,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 0.8,
        color: Math.random() < 0.25 ? '#3458b8' : '#1b1c28',
      }))
      pairs = []
      const seen = new Set<string>()
      nodes.forEach((node, index) => {
        nodes
          .map((other, otherIndex) => ({ otherIndex, d: Math.hypot(other.x - node.x, other.y - node.y) }))
          .filter((entry) => entry.otherIndex !== index)
          .sort((a, b) => a.d - b.d)
          .slice(0, Math.random() < 0.4 ? 2 : 1)
          .forEach((entry) => {
            const key = [index, entry.otherIndex].sort((a, b) => a - b).join('-')
            if (seen.has(key)) return
            seen.add(key)
            pairs.push([index, entry.otherIndex])
          })
      })
    }

    const build = () => {
      const area = width * height
      stars = [
        ...Array.from({ length: Math.round(area / 18000) }, () => makeStar(0.06, 0.3, [1])),
        ...Array.from({ length: Math.round(area / 36000) }, () => makeStar(0.14, 0.5, [1, 1, 2])),
        ...Array.from({ length: Math.round(area / 95000) }, () => makeStar(0.28, 0.75, [2, 2, 3])),
      ]
      crosses = Array.from({ length: 7 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        arm: 2 + Math.floor(Math.random() * 4),
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 0.6,
        color: palette.star[Math.floor(Math.random() * palette.star.length)],
      }))
      buildSky()
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      nebulaStep = -1
      build()
    }

    const onScroll = () => {
      const next = window.scrollY
      if (Math.abs(next - scrollCurrent) > window.innerHeight * 1.5) scrollCurrent = next
      scrollTarget = next
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    }

    const drawSky = (time: number, shift: number, dt: number) => {
      const margin = 24
      for (const node of nodes) {
        if (!reduce.matches) {
          node.x += (node.vx * dt) / 1000
          node.y += (node.vy * dt) / 1000
          if (node.x < -margin) node.x = width + margin
          if (node.x > width + margin) node.x = -margin
          if (node.y < -margin) node.y = height + margin
          if (node.y > height + margin) node.y = -margin
        }
      }

      for (const [a, b] of pairs) {
        const from = nodes[a]
        const to = nodes[b]
        const ax = from.x
        const ay = wrap(from.y - shift * 0.05, height)
        const bx = to.x
        const by = wrap(to.y - shift * 0.05, height)
        const dx = bx - ax
        const dy = by - ay
        const distance = Math.hypot(dx, dy)
        if (distance > 190) continue
        const alpha = (1 - distance / 190) * 0.5
        context.fillStyle = `rgba(75, 85, 107, ${alpha})`
        const steps = Math.ceil(distance)
        for (let i = 0; i <= steps; i += 1) {
          const t = i / steps
          context.fillRect(Math.round(ax + dx * t), Math.round(ay + dy * t), 1, 1)
        }
      }

      for (const node of nodes) {
        const y = wrap(node.y - shift * 0.05, height)
        const twinkle = 0.5 + 0.5 * Math.sin(time * 0.001 * node.speed + node.phase)
        context.globalAlpha = 0.55 + twinkle * 0.45
        context.fillStyle = node.color
        context.fillRect(Math.round(node.x), Math.round(y), node.size, node.size)
        if (node.size === 3) {
          context.globalAlpha *= 0.6
          context.fillRect(Math.round(node.x) - 2, Math.round(y) + 1, 1, 1)
          context.fillRect(Math.round(node.x) + 3, Math.round(y) + 1, 1, 1)
          context.fillRect(Math.round(node.x) + 1, Math.round(y) - 2, 1, 1)
          context.fillRect(Math.round(node.x) + 1, Math.round(y) + 3, 1, 1)
        }
      }
      context.globalAlpha = 1
    }

    const draw = (time: number) => {
      const dt = last ? Math.min(50, time - last) : 16
      last = time
      context.clearRect(0, 0, width, height)

      scrollCurrent += (scrollTarget - scrollCurrent) * 0.08
      if (Math.abs(scrollTarget - scrollCurrent) < 0.5) scrollCurrent = scrollTarget
      const shift = reduce.matches ? 0 : scrollCurrent
      const progress = reduce.matches ? 0 : Math.min(1, Math.max(0, shift / maxScroll))

      if (theme === 'light') {
        drawSky(time, shift, dt)
      } else {
        const step = Math.round(progress * 100)
        if (step !== nebulaStep) {
          renderNebula(progress)
          nebulaStep = step
        }
        context.imageSmoothingEnabled = false
        context.drawImage(nebula, 0, 0, width, height)

        const zoom = 1 + progress * 0.9
        const cosT = Math.cos(-0.38)
        const sinT = Math.sin(-0.38)
        const unitCss = Math.min(width, height) / 2
        const gx = width / 2
        const gy = height / 2

        for (const dot of dots) {
          const x = gx + (dot.x * cosT - dot.y * sinT) * unitCss * zoom
          const y = gy + (dot.x * sinT + dot.y * cosT) * unitCss * zoom
          if (x < -4 || y < -4 || x > width + 4 || y > height + 4) continue
          context.globalAlpha = dot.alpha
          context.fillStyle = dot.color
          context.fillRect(Math.round(x), Math.round(y), dot.size, dot.size)
        }
      }

      for (const star of stars) {
        if (!reduce.matches) {
          star.x -= (star.parallax * 4 * dt) / 1000
          if (star.x < -4) {
            star.x = width + 4
            star.y = Math.random() * height
          }
        }
        const x = wrap(star.x, width + 8) - 4
        const y = wrap(star.y - shift * star.parallax, height + 8) - 4
        const wave = 0.5 + 0.5 * Math.sin(time * 0.001 * star.speed + star.phase)
        context.globalAlpha = star.alpha * (reduce.matches ? 0.7 : 0.3 + wave * 0.7)
        context.fillStyle = star.color
        context.fillRect(Math.round(x), Math.round(y), star.size, star.size)
      }

      for (const cross of crosses) {
        const x = Math.round(wrap(cross.x - shift * 0.18, width))
        const y = Math.round(wrap(cross.y - shift * 0.18, height))
        const twinkle = 0.5 + 0.5 * Math.sin(time * 0.001 * cross.speed + cross.phase)
        const baseAlpha = 0.3 + twinkle * 0.55
        context.fillStyle = cross.color
        context.globalAlpha = baseAlpha
        context.fillRect(x, y, 2, 2)
        for (let i = 1; i <= cross.arm; i += 1) {
          context.globalAlpha = baseAlpha * (1 - i / (cross.arm + 1))
          context.fillRect(x - i, y, 1, 2)
          context.fillRect(x + 1 + i, y, 1, 2)
          context.fillRect(x, y - i, 2, 1)
          context.fillRect(x, y + 1 + i, 2, 1)
        }
      }

      if (!reduce.matches) {
        if (time > nextMeteor) {
          const bright = Math.random() < 0.3
          meteors.push({
            x: width * (0.1 + Math.random() * 0.95),
            y: height * Math.random() * 0.65,
            vx: -(0.1 + Math.random() * 0.2),
            vy: 0.05 + Math.random() * 0.09,
            life: 0,
            max: bright ? 1500 + Math.random() * 700 : 800 + Math.random() * 500,
            length: bright ? 22 + Math.floor(Math.random() * 8) : 8 + Math.floor(Math.random() * 6),
            boost: bright ? 1 : 0.5,
          })
          if (meteors.length > 12) meteors.shift()
          nextMeteor = time + 220 + Math.random() * 380
        }
        meteors = meteors.filter((meteor) => meteor.life < meteor.max)
        for (const meteor of meteors) {
          meteor.life += dt
          meteor.x += meteor.vx * dt
          meteor.y += meteor.vy * dt
          const fade = 1 - meteor.life / meteor.max
          for (let i = 0; i < meteor.length; i += 1) {
            const tailX = meteor.x - meteor.vx * i * 12
            const tailY = meteor.y - meteor.vy * i * 12
            context.globalAlpha = Math.min(1, fade * (1 - i / meteor.length) * 1.15 * meteor.boost)
            context.fillStyle = i < 4 ? palette.meteorHead : palette.meteorTail
            const size = i < 4 ? (meteor.boost > 0.7 ? 3 : 2) : i < 8 ? 2 : 1
            context.fillRect(Math.round(tailX), Math.round(tailY), size, size)
          }
        }
      }

      context.globalAlpha = 1
    }

    const loop = (time: number) => {
      draw(time)
      raf = requestAnimationFrame(loop)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      last = 0
      scrollTarget = window.scrollY
      scrollCurrent = window.scrollY
      if (reduce.matches) draw(0)
      else raf = requestAnimationFrame(loop)
    }

    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf)
      else start()
    }

    resize()
    start()
    window.addEventListener('resize', resize)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    reduce.addEventListener('change', start)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVisibility)
      reduce.removeEventListener('change', start)
    }
  }, [theme])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />
}
