import { useEffect, useState } from 'react'

import { Icon } from '@/components/icon'
import { drum } from '@/lib/drum'
import { STEPS, VOICES } from '@/lib/party'
import { padsNow, press, useParty } from '@/lib/party_line'
import { hit } from '@/lib/sound'

/** Milliseconds for one step. */
const STEP = 245

const steps = Array.from({ length: STEPS }, (_, step) => step)

/** Each person has their own pads, in all their windows. */
export default function Machine() {
  const { isOpen, pads } = useParty()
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

  return (
    <div className="machine">
      <div className="m-top">
        <button type="button" className="big play" onClick={() => setPlaying(!isPlaying)}>
          <Icon name={isPlaying ? 'stop' : 'play'} />

          {isPlaying ? 'Stop' : 'Start the beat'}
        </button>

        <p aria-live="polite">{isOpen ? 'Press the pads. A second window of your browser has the same ones.' : 'The page connects to the server.'}</p>
      </div>

      <div className="pads">
        {VOICES.map((name, voice) => [
          <span key={name}>{name}</span>,

          ...steps.map(step => {
            const isOn = `${voice}-${step}` in pads

            return (
              <button
                key={`${name} ${step}`}
                type="button"
                className="pad"
                data-now={step === now}
                aria-pressed={isOn}
                aria-label={`${name}, step ${step + 1}`}
                disabled={!isOpen}
                onClick={() => press(voice, step)}
              />
            )
          }),
        ])}
      </div>
    </div>
  )
}
