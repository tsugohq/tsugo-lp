import { type ReactNode, useEffect, useRef, useState } from 'react'

import { bark, useParty } from '@/lib/party_line'

/** Milliseconds. */
const GLAD = 750

type PetProps = { className: string; children: ReactNode }

/** A dog that barks. Each press goes to all the people on the page. */
export default function Pet({ className, children }: PetProps) {
  const { barks, barker, you } = useParty()
  const [hops, setHops] = useState(0)
  const [isGlad, setGlad] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  function hop() {
    setHops(count => count + 1)
    setGlad(true)

    clearTimeout(timer.current)
    timer.current = setTimeout(() => setGlad(false), GLAD)
  }

  // The dog also hears the others. The own bark already moved it.
  useEffect(() => {
    if (barker && barker !== you) hop()
  }, [barks, barker, you])

  useEffect(() => () => clearTimeout(timer.current), [])

  function press() {
    bark()
    hop()
  }

  return (
    <button type="button" className={className} data-glad={isGlad} data-hop={hops ? hops % 2 : undefined} aria-label="Press the dog, and it barks" onClick={press}>
      {children}

      {isGlad && <span className="say">woof!</span>}
    </button>
  )
}
