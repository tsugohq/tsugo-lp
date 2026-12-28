import { ListeningDog, Picture } from '@/components/dog'
import { Rows, Source } from '@/components/file'
import Listener from '@/components/landing/listener.client'
import Machine from '@/components/landing/machine.client'
import { BEAT_GO, BEAT_TS } from '@/lib/samples'

export function Beat() {
  return (
    <section className="beat">
      <div className="wide duo">
        <div className="beat-main">
          <div>
            <h2 className="h2">Make your own beat</h2>

            <p className="lead">
              An action can stay open. Each pad goes over a WebSocket to the server, and comes back to all your windows.
              The session says which ones are yours. A small one is only this code.
            </p>
          </div>

          <Machine />
        </div>

        <div className="dj-side">
          <Listener>
            <Picture box="-14 -20 128 120"><ListeningDog /></Picture>
          </Listener>

          <BeatCode />
        </div>
      </div>
    </section>
  )
}

/** The CSS shows the file of the radio button, so this needs no script. */
function BeatCode() {
  return (
    <div className="file beat-code">
      <div className="tabs" role="radiogroup" aria-label="Language">
        <label>
          <input type="radio" name="beat" className="sr-only" defaultChecked />
          app/actions/beat.ts
        </label>

        <label>
          <input type="radio" name="beat" id="beat-go" className="sr-only" />
          beat.go
        </label>
      </div>

      <Source name="beat.ts" className="beat-ts"><Rows code={BEAT_TS} /></Source>

      <Source name="beat.go" className="beat-other"><Rows code={BEAT_GO} /></Source>
    </div>
  )
}
