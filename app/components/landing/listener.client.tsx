import { type ReactNode, useEffect, useState } from 'react'

import { onDrum } from '@/lib/drum'

/** Milliseconds. */
const DOWN = 110

/** The dog with the headphones moves its head with the drum machine. */
export default function Listener({ children }: { children: ReactNode }) {
  const [isDown, setDown] = useState(false)

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>

    const stop = onDrum(() => {
      setDown(true)
      timer = setTimeout(() => setDown(false), DOWN)
    })

    return () => {
      stop()
      clearTimeout(timer)
    }
  }, [])

  return <div className="dj" data-down={isDown}>{children}</div>
}
