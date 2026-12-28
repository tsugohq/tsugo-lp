import { useEffect, useState } from 'react'

import { useParty } from '@/lib/party_line'

/** Milliseconds. */
const WOOF = 1500

/** The other people, at the place of the page that they read now. */
export default function Rail() {
  const { people, barks, barker } = useParty()
  const [loud, setLoud] = useState(0)

  useEffect(() => {
    if (!barker) return

    setLoud(barker)

    const timer = setTimeout(() => setLoud(0), WOOF)

    return () => clearTimeout(timer)
  }, [barks, barker])

  return (
    <div className="rail" aria-hidden="true">
      {people.map(({ id, coat, at }) => (
        <div key={id} className="on-rail" style={{ top: `calc(${at} * (100% - 40px))` }}>
          <img src={`/dogs/${coat}.svg`} alt="" width="36" height="36" />

          {loud === id && <span className="tag woof">woof!</span>}
        </div>
      ))}

      <div className="on-rail me">
        <span className="tag">You</span>

        <img src="/dogs/tsugo.svg" alt="" width="36" height="36" />
      </div>
    </div>
  )
}
