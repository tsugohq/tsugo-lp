import type { CSSProperties } from 'react'

import { HeadPicture, Paws, Picture } from '@/components/dog'
import { File, Typed, TypedRows } from '@/components/file'
import { GO, TSX } from '@/lib/samples'

/** The part of the scroll that each step uses, from 0 to 1. */
const STEPS = [
  { from: 0, length: 0.3, title: 'Write the action in Go', text: 'The file is the route. The struct is the answer.' },
  { from: 0.3, length: 0.33, title: 'Use it in the page', text: 'TypeScript already knows the field and its type.' },
  { from: 0.63, length: 0.37, title: 'Rename the field', text: 'Go still compiles, but tsugo stops the build at the line that uses it.' },
]

/** The name changes from "total" to "amount" in the last step. */
function FieldRow() {
  return (
    <>
      <Typed start={0.02} length={0.015} size={21}>
        {'    Total int '}

        <span className="c-str">{'`json:"'}</span>
      </Typed>

      <span className="cut old c-str">total</span>

      <span className="cut new">amount</span>

      <Typed start={0.055} length={0.005} size={2}>
        <span className="c-str">{'"`'}</span>
      </Typed>
    </>
  )
}

function UseRow() {
  return (
    <>
      <Typed start={0.47} length={0.04} size={28}>
        {'    setTotal(res.data.'}

        <span className="bad">total</span>

        {')'}
      </Typed>

      <span className="hint">total: number</span>
    </>
  )
}

export function Types() {
  return (
    <section className="dark" id="types">
      <Picture box="0 -10 400 260" className="edge">
        <Paws />
      </Picture>

      <div className="pinned" data-track="pin" style={{ '--long': 3.6 } as CSSProperties}>
        <div className="hold">
          <div className="wide duo">
            <div>
              <h2 className="h2">Two languages that know the same types</h2>

              <ol className="steps">
                {STEPS.map(({ from, length, title, text }) => (
                  <li key={title} style={{ '--a': from, '--l': length } as CSSProperties}>
                    <h3>{title}</h3>

                    <p>{text}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="files">
              <File name="app/actions/report.go" language="go" className="go-file">
                <TypedRows code={GO} from={11} start={0} length={0.28} special={{ 1: <FieldRow /> }} />
              </File>

              <File name="app/components/total.client.tsx" className="ts-file">
                <TypedRows code={TSX} from={9} start={0.32} length={0.22} special={{ 4: <UseRow /> }} />
              </File>

              <div className="file mono term" role="note">
                <p><span className="c-dim">$</span> tsugo build</p>
                <p><b>✗ The types are not correct:</b></p>
                <p>app/components/total.client.tsx(13,25): <b>error TS2339</b>: Property &apos;total&apos; does not exist on type {'\'{ amount: number; }\''}.</p>
              </div>

              <div className="judge">
                <HeadPicture className="j1" mood="glad" hasTongue />
                <HeadPicture className="j2" mood="sad" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
