import { useEffect, useState } from 'react'

import { Icon } from '@/components/icon'
import { isOnNow, press, STEPS, useBeat, VOICES } from '@/lib/beat_line'
import { drum } from '@/lib/drum'
import { hit } from '@/lib/sound'

/** Milliseconds for one step. */
const STEP = 245

const steps = Array.from({ length: STEPS }, (_, step) => step)

/** Each person has their own pads, in all their windows. The server for it is in Go. */
export default function Machine() {
  const { pads, took } = useBeat()
  const [isPlaying, setPlaying] = useState(false)
  const [now, setNow] = useState(-1)

  useEffect(() => {
    if (!isPlaying) return

    let step = 0

    const play = () => {
      const voices = VOICES.keys().filter(voice => isOnNow(voice, step)).toArray()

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
    if (!pads) return 'The page connects to the server.'

    return took ? `Go answered in ${took} ms.` : 'Press a pad, and Go answers.'
  }

  return (
    <div className="machine">
      <div className="m-top">
        <button type="button" className="big play" onClick={() => setPlaying(!isPlaying)}>
          <Icon name={isPlaying ? 'stop' : 'play'} />

          {isPlaying ? 'Stop' : 'Start the beat'}
        </button>

        <p aria-live="polite">{news()}</p>

        <a className="to-file" href="/beat/wav" download="my-beat.wav" data-turbo="false">Download my beat</a>
      </div>

      <div className="pads">
        {VOICES.map((name, voice) => [
          <span key={name}>{name}</span>,

          ...steps.map(step => {
            const isOn = pads?.[voice]?.[step] ?? false

            return (
              <button
                key={`${name} ${step}`}
                type="button"
                className="pad"
                data-voice={name}
                data-now={step === now}
                aria-pressed={isOn}
                aria-label={`${name}, step ${step + 1}`}
                disabled={!pads}
                onClick={() => press(voice, step)}
              />
            )
          }),
        ])}
      </div>
    </div>
  )
}
