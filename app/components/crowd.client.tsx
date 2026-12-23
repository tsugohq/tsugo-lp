import { useEffect, useRef } from 'react'

import { Face } from '@/components/logo'
import { CROWD } from '@/lib/crowd'

type Wave = { x: number; y: number; start: number }

const WAVE_TIME = 1500

/** How much a wave lifts a face, at a distance from where it started. */
function lift(wave: Wave, x: number, y: number, now: number) {
  const age = (now - wave.start) / WAVE_TIME
  const front = Math.hypot(x - wave.x, y - wave.y) - age * 52

  return Math.exp(-(front * front) / 5) * 0.5 * (1 - age)
}

/** The name, made of faces. They look at the pointer, and a click sends a wave through them. */
export default function Crowd({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current

    if (!svg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const nodes = [...svg.querySelectorAll<SVGGElement>('.crowd-tile')]
    const cells = nodes.map((node, i) => ({ node, face: node.lastElementChild as SVGElement, ...CROWD.tiles[i]! }))

    const goal = { x: CROWD.width / 2, y: CROWD.height / 2, power: 0 }
    const eye = { ...goal }

    let waves: Wave[] = []
    let frame = 0

    const draw = (now: number) => {
      eye.x += (goal.x - eye.x) * 0.2
      eye.y += (goal.y - eye.y) * 0.2
      eye.power += (goal.power - eye.power) * 0.12

      waves = waves.filter(({ start }) => now - start < WAVE_TIME)

      for (const { node, face, x, y } of cells) {
        const dx = eye.x - x
        const dy = eye.y - y
        const far = Math.hypot(dx, dy) || 1

        const look = (Math.min(1, far / 3) * 0.13 * eye.power) / far
        const near = Math.exp(-(far * far) / 7) * 0.35 * eye.power
        const up = waves.reduce((sum, wave) => sum + lift(wave, x, y, now), near)

        node.style.scale = String(1 + up)
        face.style.translate = `${(dx * look).toFixed(3)}px ${(dy * look).toFixed(3)}px`
        face.style.rotate = `${(dx * look * 110).toFixed(1)}deg`
      }

      const rest = Math.hypot(goal.x - eye.x, goal.y - eye.y) + Math.abs(goal.power - eye.power)

      frame = waves.length || rest > 0.01 ? requestAnimationFrame(draw) : 0
    }

    const wake = () => {
      frame ||= requestAnimationFrame(draw)
    }

    const placeOf = (event: PointerEvent) => {
      const box = svg.getBoundingClientRect()
      const size = box.width / CROWD.width

      return { x: (event.clientX - box.left) / size - 0.5, y: (event.clientY - box.top) / size - 0.5, isSeen: box.bottom > 0 }
    }

    const onMove = (event: PointerEvent) => {
      const { x, y, isSeen } = placeOf(event)

      if (!isSeen) return

      Object.assign(goal, { x, y, power: 1 })
      wake()
    }

    const onLeave = () => {
      goal.power = 0
      wake()
    }

    const onDown = (event: PointerEvent) => {
      const { x, y } = placeOf(event)

      waves.push({ x, y, start: performance.now() })
      wake()
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    svg.addEventListener('pointerdown', onDown)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      svg.removeEventListener('pointerdown', onDown)
    }
  }, [])

  return (
    <svg ref={ref} viewBox={`-.4 -.4 ${CROWD.width + 0.8} ${CROWD.height + 0.8}`} className={`crowd ${className ?? ''}`} role="img" aria-label="tsugo">
      <defs>
        <rect id="crowd-box" x="-.48" y="-.48" width=".96" height=".96" rx=".27" />

        <g id="crowd-face" transform="translate(-.44 -.44) scale(.0088)">
          <Face />
        </g>
      </defs>

      {CROWD.tiles.map(({ x, y, tone }) => (
        <g key={`${x}-${y}`} transform={`translate(${x + 0.5} ${y + 0.5})`}>
          <g className={`crowd-tile crowd-${tone}`} style={{ animationDelay: `${x * 14 + y * 9}ms` }}>
            <use href="#crowd-box" />

            <use href="#crowd-face" />
          </g>
        </g>
      ))}
    </svg>
  )
}
