import { useState } from 'react'

import { Tones } from '@/components/code'

const REACT = `// app/components/total.client.tsx
export default function Total({ month }) {
  const [total, setTotal] = useState(0)

  const load = async () => {
    const report = await call('/report', { month })

    if (report.ok) setTotal(report.data.total)
  }

  return <button onClick={load}>{total}</button>
}`

const GO_START = `// app/actions/report.go
type Output struct {
	Total `

const GO_END = ` \`json:"total"\`
}

func Report(c *tsugo.Ctx[User], in Input) (Output, error) {
	total, err := sum(c, in.Month)

	return Output{Total: total}, err
}`

const TYPES = [
  { go: 'int', ts: 'number' },
  { go: 'string', ts: 'string' },
]

const CODE = 'overflow-x-auto font-mono text-[14px] leading-[1.75] sm:text-[15px]'

/** Two files, as two pieces of wood. With the wrong type in Go, the pieces do not fit. */
export default function Joint() {
  const [type, setType] = useState('int')
  const fits = type === 'int'

  return (
    <div className="joint" data-fits={fits}>
      <div className="joint-pieces">
        <div className="joint-ts">
          <p className="joint-name">TypeScript</p>

          <pre className={CODE} tabIndex={0}><code><Tones text={REACT} /></code></pre>

          <p className="joint-key">total: number</p>
        </div>

        <div className="joint-go">
          <p className="joint-name">Go</p>

          <pre className={CODE} tabIndex={0}>
            <code>
              <Tones text={GO_START} />

              <span className="joint-types" role="group" aria-label="The type of Total in Go">
                {TYPES.map(({ go }) => (
                  <button key={go} type="button" aria-pressed={go === type} onClick={() => setType(go)}>{go}</button>
                ))}
              </span>

              <Tones text={GO_END} />
            </code>
          </pre>
        </div>
      </div>

      <div className="joint-says" aria-live="polite">
        {fits
          ? <p><b>The types fit.</b> Now change <code>int</code> to <code>string</code> in the Go file.</p>
          : <p><b>The build stops.</b> <code>total.client.tsx: error TS2345: Argument of type 'string' is not assignable to parameter of type 'SetStateAction&lt;number&gt;'.</code></p>}
      </div>
    </div>
  )
}
