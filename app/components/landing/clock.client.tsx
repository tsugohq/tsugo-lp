import { useEffect, useState } from 'react'

/** The time since the page opened. A reload would start it again. */
export default function Clock() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const start = Date.now()
    const timer = setInterval(() => setSeconds(Math.floor((Date.now() - start) / 1000)), 1000)

    return () => clearInterval(timer)
  }, [])

  return <span className="mono">{`${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`}</span>
}
