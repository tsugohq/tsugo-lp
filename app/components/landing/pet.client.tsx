import { type ReactNode, useEffect, useRef, useState } from 'react'

import { bark } from '@/lib/barks'

/** Milliseconds. */
const GLAD = 750

type PetProps = { className: string; children: ReactNode }

/** A dog that barks, only for the person who presses it. */
export default function Pet({ className, children }: PetProps) {
  const [hops, setHops] = useState(0)
  const [isGlad, setGlad] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  function press() {
    bark()
    setHops(count => count + 1)
    setGlad(true)

    clearTimeout(timer.current)
    timer.current = setTimeout(() => setGlad(false), GLAD)
  }

  return (
    <button type="button" className={className} data-glad={isGlad} data-hop={hops ? hops % 2 : undefined} aria-label="Press the dog, and it barks" onClick={press}>
      {children}

      {isGlad && <span className="say">woof!</span>}
    </button>
  )
}
