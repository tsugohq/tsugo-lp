import { File, Rows } from '@/components/file'
import { COOKIE } from '@/lib/samples'
import { otherPaint, type Visit } from '@/models/paint'

/** How much of the cookie has space on a phone. */
const SHOWN = 150

/** It has the color of the next visit. */
export function PaintSection({ visit: { paint, visits, sealed } }: { visit: Visit }) {
  const next = otherPaint(paint)

  return (
    <section id="paint" className="paint" data-paint={next} data-turbo-permanent>
      <div className="wide duo">
        <div>
          <h2 className="h2">Your next visit is {next}</h2>

          <p className="lead">
            {visits === 1 ? 'This is your first visit, and the server chose' : `This is visit ${visits}, and you got`} {paint}.
            The answer is in an encrypted cookie: your browser keeps it, and only the server can read it.
          </p>

          <a className="big main" href="/" data-turbo="false">See it in {next}</a>
        </div>

        <div className="stack">
          <File name="app/models/paint.ts"><Rows code={COOKIE} /></File>

          <div className="file mono jar">
            <p className="c-dim">The cookie in your browser</p>

            <p>
              <b>paint=</b>

              {sealed.slice(0, SHOWN)}

              {sealed.length > SHOWN && '…'}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
