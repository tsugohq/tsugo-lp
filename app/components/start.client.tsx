import { useState } from 'react'

import { Code } from '@/components/code'
import CopyCommand from '@/components/copy.client'
import { commandFor, MANAGERS, PARTS } from '@/lib/start'

const PAGE = `// app/views/index.tsx
export default function HomePage() {
  return <h1>Hello</h1>
}`

const CHOICE = 'min-h-11 cursor-pointer rounded-lg px-4 font-mono text-[15px] text-quiet hover:text-text aria-pressed:bg-raise aria-pressed:text-text'
const CARD = 'flex min-w-0 flex-col rounded-xl bg-page p-5 text-text md:p-7'

/** The person chooses the program and the parts, and gets the command for them. */
export default function StartDemo() {
  const [chosen, setChosen] = useState(0)
  const [parts, setParts] = useState<string[]>([])

  const { start, dev } = MANAGERS[chosen]!
  const hasGo = parts.includes('go')

  // An action in Go needs a server, so --go is sufficient.
  const flags = PARTS.map(({ flag }) => flag).filter(flag => parts.includes(flag) && !(flag === 'server' && hasGo))
  const isOn = (flag: string) => parts.includes(flag) || (flag === 'server' && hasGo)

  function change(flag: string) {
    const without = parts.filter(part => part !== flag && !(flag === 'server' && part === 'go'))

    setParts(isOn(flag) ? without : [...parts, flag])
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <div className={CARD}>
        <div className="-mx-1 flex flex-wrap gap-1" role="group" aria-label="Package manager">
          {MANAGERS.map(({ name }, i) => (
            <button key={name} type="button" className={CHOICE} aria-pressed={i === chosen} onClick={() => setChosen(i)}>{name}</button>
          ))}
        </div>

        <div className="mt-4 flex min-w-0">
          <CopyCommand command={commandFor(start, flags)} wraps />
        </div>

        <Code text={`cd my-app\n${dev}\n\n// http://localhost:3000`} className="mt-4 px-4" />

        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-5" role="group" aria-label="Parts of the app">
          <span className="mr-2 text-lg text-quiet">Add</span>

          {PARTS.map(({ flag, title }) => (
            <button
              key={flag}
              type="button"
              className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border border-line px-4 font-medium hover:border-quiet aria-pressed:border-text aria-pressed:bg-text aria-pressed:text-ink"
              aria-pressed={isOn(flag)}
              onClick={() => change(flag)}
            >
              {title}
            </button>
          ))}
        </div>
      </div>

      <div className={CARD}>
        <h3 className="text-xl font-semibold">Then change the first page</h3>

        <p className="mt-1.5 text-lg leading-relaxed text-quiet">Save the file, and the browser shows it at once.</p>

        <Code text={PAGE} className="mt-5" />
      </div>
    </div>
  )
}
