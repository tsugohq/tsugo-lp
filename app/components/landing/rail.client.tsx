import { useEffect, useState } from 'react'

import { useParty } from '@/lib/party_line'

/** Milliseconds. */
const WOOF = 1500

/** "at" is from 0 to 1, as in moveTo(). The page scrolls softly, if the person permits motion. */
const goTo = (at: number) => window.scrollTo({ top: at * (document.documentElement.scrollHeight - window.innerHeight) })

/** The other people, at the place of the page that they read now. A press goes there. */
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
    <div className="rail" role="group" aria-label="The other people on this page">
      {people.map(({ id, coat, at }) => (
        <button
          key={id}
          type="button"
          className="on-rail"
          style={{ top: `calc(${at} * (100% - 40px))` }}
          aria-label={`Go to the ${coat} dog, at ${Math.round(at * 100)}% of the page`}
          onClick={() => goTo(at)}
        >
          <img src={`/dogs/${coat}.svg`} alt="" width="36" height="36" />

          {loud === id && <span className="tag woof">woof!</span>}
        </button>
      ))}

      <div className="on-rail me" aria-hidden="true">
        <span className="tag">You</span>

        <img src="/dogs/tsugo.svg" alt="" width="36" height="36" />
      </div>
    </div>
  )
}
