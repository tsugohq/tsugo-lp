import { type ReactNode, useState } from 'react'

import { Tones } from '@/components/code'
import { Face } from '@/components/logo'

/** The two files start at these lines. The lines before them are the imports. */
const GO_LINE = 7
const TS_LINE = 6

const GO_BEFORE = ['type Input struct {', '\tMonth string `json:"month"`', '}', '', 'type Output struct {']

const GO_AFTER = [
  '}',
  '',
  'func Report(c *tsugo.Ctx[User], in Input) (Output, error) {',
  '\ttotal, err := sum(c, in.Month)',
  '',
  '\treturn Output{Total: total}, err',
  '}',
]

const TS_BEFORE = [
  'export default function Total({ month }: Props) {',
  '  const [total, setTotal] = useState(0)',
  '',
  '  const load = async () => {',
  `    const report = await call('/report', { month })`,
  '',
  '    if (report.ok) {',
]

const TS_AFTER = ['    }', '  }', '', '  return <button onClick={load}>{total}</button>', '}']

const NAMES = ['total', 'amount']

type EditorProps = { file: string; language: 'Go' | 'TypeScript'; children: ReactNode }

function Editor({ file, language, children }: EditorProps) {
  return (
    <figure className={`types-editor types-${language === 'Go' ? 'go' : 'ts'}`}>
      <figcaption className="types-bar">
        <span className="types-dot" />

        <span className="grow">{file}</span>

        <span className="max-sm:hidden">{language}</span>
      </figcaption>

      <pre tabIndex={0}><code>{children}</code></pre>
    </figure>
  )
}

function Rows({ lines, from }: { lines: string[]; from: number }) {
  return lines.map((line, i) => (
    <span key={i} className="types-row" data-line={from + i}>
      <Tones text={line} />
    </span>
  ))
}

/** ツ between the two files. It is sad when the types do not fit. */
function Judge({ isHappy }: { isHappy: boolean }) {
  return (
    <svg key={String(isHappy)} viewBox="0 0 100 100" className="types-judge" stroke="#17171c" aria-hidden="true">
      <rect width="100" height="100" rx="28" fill="#fff" stroke="none" />

      {isHappy ? <Face /> : <path d="M25 37L36 49M36 37L25 49M50 33L61 45M61 33L50 45M36 77C43 63 60 58 74 65" fill="none" strokeWidth="9" strokeLinecap="round" />}
    </svg>
  )
}

/** The wire from the Go field to the line that uses it. On a phone, one file is above the other. */
function Wire({ isHappy }: { isHappy: boolean }) {
  return (
    <div className="types-wire">
      <svg viewBox="0 0 96 480" className="max-lg:hidden" aria-hidden="true">
        <path className="types-wire-go" d="M0 213C28 213 40 224 48 241" />
        <path className="types-wire-ts" d={isHappy ? 'M96 269C68 269 56 258 48 241' : 'M96 269C78 269 70 292 76 330'} />
      </svg>

      <svg viewBox="0 0 96 112" className="lg:hidden" aria-hidden="true">
        <path className="types-wire-go" d="M48 0V56" />
        <path className="types-wire-ts" d={isHappy ? 'M48 112V56' : 'M48 112C48 98 62 98 84 92'} />
      </svg>

      <Judge isHappy={isHappy} />
    </div>
  )
}

/** The person renames a field in the Go file, and sees what the build says about the page. */
export default function TypesDemo() {
  const [name, setName] = useState('total')
  const fits = name === 'total'

  return (
    <div className="types" data-fits={fits}>
      <Editor file="app/actions/report.go" language="Go">
        <Rows lines={GO_BEFORE} from={GO_LINE} />

        <span className="types-row types-hot" data-line={GO_LINE + GO_BEFORE.length}>
          {'\tTotal int '}

          <span className="code-text">{'`json:"'}</span>

          <span className="types-names" role="group" aria-label="The name of the field in JSON">
            {NAMES.map(item => (
              <button key={item} type="button" aria-pressed={item === name} onClick={() => setName(item)}>{item}</button>
            ))}
          </span>

          <span className="code-text">{'"`'}</span>
        </span>

        <Rows lines={GO_AFTER} from={GO_LINE + GO_BEFORE.length + 1} />
      </Editor>

      <Wire isHappy={fits} />

      <Editor file="app/components/total.client.tsx" language="TypeScript">
        <Rows lines={TS_BEFORE} from={TS_LINE} />

        <span className="types-row types-hot" data-line={TS_LINE + TS_BEFORE.length}>
          {'      setTotal(report.data.'}

          <span className="types-use">
            total

            <span className="types-hint">{fits ? 'total: number' : 'no such field'}</span>
          </span>

          )
        </span>

        <Rows lines={TS_AFTER} from={TS_LINE + TS_BEFORE.length + 1} />
      </Editor>

      <div className="types-says" aria-live="polite">
        <p><span className="text-quiet">$</span> tsugo build</p>

        {fits
          ? (
              <>
                <p><b className="types-good">✓</b> 2 routes in out/server</p>

                <p className="mt-1.5 font-sans text-base text-quiet">Now press “amount” in the Go file.</p>
              </>
            )
          : (
              <p>
                <b className="types-bad">✗ The types are not correct:</b>
                <br />
                app/components/total.client.tsx(13,28): <span className="types-bad">error TS2339</span>: Property 'total' does not
                exist on type '&#123; amount: number; &#125;'.
              </p>
            )}
      </div>
    </div>
  )
}
