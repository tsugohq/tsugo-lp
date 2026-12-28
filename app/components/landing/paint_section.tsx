import { File, Rows } from '@/components/file'
import { COOKIE } from '@/lib/samples'
import { otherPaint, type Visit } from '@/models/paint'

/** How much of the cookie has space on a phone. */
const SHOWN = 150

/** It has the color of the next visit. */
export function PaintSection({ visit }: { visit: Visit }) {
  return (
    <section id="paint" className="paint" data-paint={otherPaint(visit.paint)} data-turbo-permanent>
      <PaintText visit={visit} />
    </section>
  )
}

/** The answer about the cookie changes this part. */
export function PaintText({ visit }: { visit: Visit }) {
  return (
    <div id="paint_text" className="wide duo">
      {visit.sealed ? <WithCookie {...visit} /> : <WithoutCookie {...visit} />}

      <div className="stack">
        <File name="app/models/paint.ts"><Rows code={COOKIE} /></File>

        <div className="file mono jar">
          <p className="c-dim">The cookie in your browser</p>

          <Jar sealed={visit.sealed} />
        </div>
      </div>
    </div>
  )
}

function WithCookie({ paint, visits }: Visit) {
  const next = otherPaint(paint)

  return (
    <div>
      <h2 className="h2">Your next visit is {next}</h2>

      <p className="lead">
        {visits === 1 ? 'This is your first visit, and the server chose' : `This is visit ${visits}, and you got`} {paint}.
        The answer is in an encrypted cookie: your browser keeps it, and only the server can read it.
      </p>

      <a className="big main" href="/" data-turbo="false">See it in {next}</a>
    </div>
  )
}

function WithoutCookie({ paint }: Visit) {
  return (
    <div>
      <h2 className="h2">Your next visit can be {otherPaint(paint)}</h2>

      <p className="lead">
        The server chose {paint}, and it does not remember you. With an encrypted cookie, each visit gets the other color:
        your browser keeps it, and only the server can read it.
      </p>

      <form method="post" action="/cookies">
        <input type="hidden" name="paint" value={paint} />

        <button className="big main" name="answer" value="yes">Accept the cookie</button>
      </form>
    </div>
  )
}

function Jar({ sealed }: Pick<Visit, 'sealed'>) {
  if (!sealed) return <p>None. The server writes it only after you accept.</p>

  return (
    <p>
      <b>paint=</b>

      {sealed.slice(0, SHOWN)}

      {sealed.length > SHOWN && '…'}
    </p>
  )
}
