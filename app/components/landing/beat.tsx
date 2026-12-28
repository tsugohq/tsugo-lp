import INDEX from '@/actions/beat/index.go' with { type: 'text' }
import WAV from '@/actions/beat/wav.go' with { type: 'text' }
import { ListeningDog, Picture } from '@/components/dog'
import { Rows, Source } from '@/components/file'
import Listener from '@/components/landing/listener.client'
import Machine from '@/components/landing/machine.client'

export function Beat() {
  return (
    <section className="beat">
      <div className="wide duo">
        <div className="beat-main">
          <div>
            <h2 className="h2">Make your own beat</h2>

            <p className="lead">
              Go runs this part. Each pad goes over a WebSocket to an action in Go, and comes back to all your windows.
              A second action makes a sound file of your beat. The code here is the code that runs.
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

const asRows = (file: string) => file.trimEnd().replaceAll('\t', '  ')

/** The real files. The CSS shows the file of the radio button, so this needs no script. */
function BeatCode() {
  return (
    <div className="file beat-code">
      <div className="tabs" role="radiogroup" aria-label="File">
        <label>
          <input type="radio" name="beat" className="sr-only" defaultChecked />
          beat/index.go
        </label>

        <label>
          <input type="radio" name="beat" id="beat-wav" className="sr-only" />
          beat/wav.go
        </label>
      </div>

      <Source name="app/actions/beat/index.go" className="beat-index"><Rows code={asRows(INDEX)} /></Source>

      <Source name="app/actions/beat/wav.go" className="beat-sound"><Rows code={asRows(WAV)} /></Source>
    </div>
  )
}
