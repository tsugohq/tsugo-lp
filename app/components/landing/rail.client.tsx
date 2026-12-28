import { useEffect, useState } from 'react'

import { useParty } from '@/lib/party_line'
import { scrollToTop } from '@/lib/touch_scroll'

/** Milliseconds. */
const WOOF = 1500

/** "at" is from 0 to 1, as in moveTo(). The page scrolls softly, if the person permits motion. */
const goTo = (at: number) => scrollToTop(at * (document.documentElement.scrollHeight - window.innerHeight))

/** The other people, at the place of the page that they read now. A press goes there. */
export default function Rail() {
  const { people, loud } = useParty()
  const [barking, setBarking] = useState<number[]>([])

  useEffect(() => {
    if (!loud.length) return

    setBarking(ids => [...ids, ...loud])

    // The oldest ones are first. A new bark must not stop the others.
    setTimeout(() => setBarking(ids => ids.slice(loud.length)), WOOF)
  }, [loud])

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

          {barking.includes(id) && <span className="tag woof">woof!</span>}
        </button>
      ))}

      <div className="on-rail me" aria-hidden="true">
        <span className="tag">You</span>

        <img src="/dogs/tsugo.svg" alt="" width="36" height="36" />
      </div>
    </div>
  )
}
