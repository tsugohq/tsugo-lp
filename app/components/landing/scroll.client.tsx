import { useEffect } from 'react'

import { moveTo } from '@/lib/party_line'

/** The same rules as in app/styles/landing.css. */
const PINNED = '(width >= 1000px) and (height >= 740px) and (prefers-reduced-motion: no-preference)'
const STILL = '(prefers-reduced-motion: reduce)'

/** The part of the way that a scene goes in each frame, so that it moves softly. */
const EASE = 0.16

const limit = (value: number, from = 0, to = 1) => Math.max(from, Math.min(to, value))

/** Gives each element with "data-track" its progress, from 0 to 1, in the CSS variable --p. The drawings are only CSS. */
export default function Scroll() {
  useEffect(() => {
    const isPinned = window.matchMedia(PINNED)
    const isStill = window.matchMedia(STILL)
    const root = document.documentElement
    const progress = new WeakMap<Element, number>()
    const stop = new AbortController()

    let frame = 0

    function goalOf(track: HTMLElement): number {
      const { top, height } = track.getBoundingClientRect()
      const kind = track.dataset.track

      if (kind === 'hero') return isStill.matches ? 0 : limit(-top / height)

      if (isStill.matches) return 1

      if (kind === 'pin' && isPinned.matches) return limit((-top / (height - innerHeight)) * 1.08 - 0.02)

      return limit((innerHeight * 0.86 - top) / Math.max(height * 0.92, innerHeight * 0.55))
    }

    function draw() {
      frame = 0

      let isMoving = false

      for (const track of document.querySelectorAll<HTMLElement>('[data-track]')) {
        const goal = goalOf(track)
        const was = progress.get(track) ?? goal
        const isNear = Math.abs(goal - was) < 0.0008 || isStill.matches
        const now = isNear ? goal : was + (goal - was) * EASE

        isMoving ||= !isNear

        progress.set(track, now)
        track.style.setProperty('--p', now.toFixed(4))

        if (track.classList.contains('sky')) walk(track, now)
      }

      const way = root.scrollHeight - innerHeight
      const at = way > 0 ? limit(scrollY / way) : 0

      root.style.setProperty('--me', at.toFixed(4))
      moveTo(at)

      if (isMoving) wake()
    }

    function walk(sky: HTMLElement, now: number) {
      const step = now * 74

      sky.style.setProperty('--leg', isStill.matches ? '9' : (Math.sin(step) * 17).toFixed(2))
      sky.style.setProperty('--hop', isStill.matches ? '0' : Math.abs(Math.cos(step)).toFixed(3))
    }

    function wake() {
      frame ||= requestAnimationFrame(draw)
    }

    function look({ clientX, clientY }: PointerEvent) {
      const dog = document.querySelector('.dogbox')?.getBoundingClientRect()

      if (!dog || isStill.matches) return

      const x = (clientX - dog.left - dog.width / 2) / (innerWidth / 2)
      const y = (clientY - dog.top - dog.height * 0.45) / (innerHeight / 2)

      root.style.setProperty('--lx', limit(x * 1.6, -1).toFixed(3))
      root.style.setProperty('--ly', limit(y * 1.6, -1).toFixed(3))
    }

    // A refresh of Turbo has the HTML of the server, without the progress. A second window can also change the cookie of the color.
    function keep(event: Event) {
      const { attributeName } = (event as CustomEvent<{ attributeName: string }>).detail
      const isProgress = attributeName === 'style' && (event.target as Element).matches('[data-track]')

      if (isProgress || attributeName === 'data-paint') event.preventDefault()
    }

    const { signal } = stop

    window.addEventListener('resize', wake, { signal })
    window.addEventListener('scroll', wake, { passive: true, signal })
    window.addEventListener('pointermove', look, { passive: true, signal })
    document.addEventListener('turbo:before-morph-attribute', keep, { signal })
    isPinned.addEventListener('change', wake, { signal })
    isStill.addEventListener('change', wake, { signal })

    draw()

    return () => {
      stop.abort()
      cancelAnimationFrame(frame)
    }
  }, [])

  return null
}
