import { useEffect, useState } from 'react'

import { Icon } from '@/components/icon'
import { drum } from '@/lib/drum'
import { COATS, STEPS, VOICES } from '@/lib/party'
import { padsNow, press, useParty } from '@/lib/party_line'
import { hit } from '@/lib/sound'

/** Milliseconds for one step. */
const STEP = 245

const steps = Array.from({ length: STEPS }, (_, step) => step)

/** All the people on the page share the pads. Each person hears them in their own time. */
export default function Machine() {
  const { isOpen, you, count, pads, last } = useParty()
  const [isPlaying, setPlaying] = useState(false)
  const [now, setNow] = useState(-1)

  useEffect(() => {
    if (!isPlaying) return

    let step = 0

    const play = () => {
      const voices = VOICES.keys().filter(voice => padsNow()[`${voice}-${step}`]).toArray()

      for (const voice of voices) hit(voice, step)

      if (voices.length) drum()

      setNow(step)
      step = (step + 1) % STEPS
    }

    play()

    const timer = setInterval(play, STEP)

    return () => {
      clearInterval(timer)
      setNow(-1)
    }
  }, [isPlaying])

  function news() {
    if (!isOpen) return 'The page connects to the server.'

    if (last) return `${last.id === you ? 'You' : 'Somebody'} ${last.isOn ? 'added' : 'removed'} one.`

    return count === 1 ? 'Only you are here now. Open this page in a second window to see it work.' : `${count - 1} more here now. Press a pad, and they hear it.`
  }

  return (
    <div className="machine">
      <div className="m-top">
        <button type="button" className="big play" onClick={() => setPlaying(!isPlaying)}>
          <Icon name={isPlaying ? 'stop' : 'play'} />

          {isPlaying ? 'Stop' : 'Start the beat'}
        </button>

        <p aria-live="polite">{news()}</p>
      </div>

      <div className="pads">
        {VOICES.map((name, voice) => [
          <span key={name}>{name}</span>,

          ...steps.map(step => {
            const pad = pads[`${voice}-${step}`]

            return (
              <button
                key={`${name} ${step}`}
                type="button"
                className="pad"
                data-by={pad ? (pad.by === you ? 'you' : pad.coat) : 'none'}
                data-now={step === now}
                aria-pressed={Boolean(pad)}
                aria-label={`${name}, step ${step + 1}`}
                disabled={!isOpen}
                onClick={() => press(voice, step)}
              />
            )
          }),
        ])}
      </div>

      <ul className="who">
        <li>
          <i data-by="you" />

          You
        </li>

        <li>
          {COATS.map(coat => <i key={coat} data-by={coat} />)}

          The others, in the color of their dog
        </li>
      </ul>
    </div>
  )
}
