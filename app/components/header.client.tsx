import { useEffect, useRef, useState } from 'react'

import { Logo } from '@/components/logo'
import { LINKS } from '@/lib/site'

const BAR = 'absolute left-2.5 h-0.5 w-6 bg-current transition-transform duration-200 motion-reduce:transition-none'

/** Goes away when the person scrolls down, and comes back when they scroll up. */
export default function Header() {
  const [isOpen, setOpen] = useState(false)
  const [isHidden, setHidden] = useState(false)
  const last = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const now = Math.max(0, window.scrollY)

      if (Math.abs(now - last.current) < 6) return

      setHidden(now > last.current && now > 80)
      last.current = now
    }

    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isOpen) return

    const wide = window.matchMedia('(min-width: 768px)')
    const close = () => setOpen(false)
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && close()

    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', close)

    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', close)
    }
  }, [isOpen])

  const place = isHidden && !isOpen ? '-translate-y-full' : ''

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-20 bg-page/85 pt-[env(safe-area-inset-top)] text-text backdrop-blur-lg transition-transform duration-200 focus-within:translate-y-0 motion-reduce:transition-none ${place}`}>
        <div className="wide flex h-17 items-center justify-between">
          <a href="/" className="flex min-h-11 items-center">
            <Logo className="h-8.5 w-auto" />
          </a>

          <nav className="hidden gap-8 md:flex" aria-label="Main">
            {LINKS.map(({ title, href }) => (
              <a key={href} href={href} className="flex min-h-11 items-center font-medium text-quiet hover:text-text">{title}</a>
            ))}
          </nav>

          <button
            type="button"
            className="relative size-11 md:hidden"
            aria-label={isOpen ? 'Close the menu' : 'Open the menu'}
            aria-expanded={isOpen}
            aria-controls="menu"
            onClick={() => setOpen(!isOpen)}
          >
            <span className={`${BAR} top-3.5 ${isOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
            <span className={`${BAR} top-[21px] ${isOpen ? 'scale-x-0' : ''}`} />
            <span className={`${BAR} top-7 ${isOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
          </button>
        </div>
      </header>

      <nav id="menu" hidden={!isOpen} className="fixed inset-0 z-10 overflow-y-auto bg-page pt-[calc(5rem+env(safe-area-inset-top))] text-text md:hidden" aria-label="Menu">
        <div className="wide grid">
          {LINKS.map(({ title, href }) => (
            <a key={href} href={href} className="border-b border-line py-4 text-3xl font-semibold tracking-tight" onClick={() => setOpen(false)}>{title}</a>
          ))}
        </div>
      </nav>
    </>
  )
}
