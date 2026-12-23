import { useState } from 'react'

import { Code } from '@/components/code'
import { FILES } from '@/lib/files'

const COLORS = { ts: 'bg-ts', go: 'bg-go', md: 'bg-white/45' }

/** The person chooses a file, and sees its address. */
export default function FilesDemo() {
  const [chosen, setChosen] = useState(1)
  const { file, method, address, says, code, more } = FILES[chosen]!

  return (
    <div className="grid overflow-hidden rounded-xl border border-line bg-panel lg:grid-cols-[23rem_minmax(0,1fr)]">
      <ul className="border-b border-line p-2 lg:border-r lg:border-b-0 lg:p-3" aria-label="Files of an app">
        {FILES.map((item, i) => (
          <li key={item.file}>
            <button
              type="button"
              className="flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-left font-mono text-sm text-quiet hover:text-text aria-pressed:bg-raise aria-pressed:text-text"
              aria-pressed={i === chosen}
              onClick={() => setChosen(i)}
            >
              <span className={`size-2.5 shrink-0 rounded-[3px] ${COLORS[item.kind]}`} />

              <span className="min-w-0 wrap-anywhere">{item.file}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="flex min-w-0 flex-col lg:min-h-112" aria-live="polite">
        <div className="p-5 pb-0 md:p-8 md:pb-0">
          <p className="flex min-h-11 items-center gap-3 overflow-x-auto rounded-lg border border-line bg-page px-4 font-mono text-[15px] whitespace-nowrap">
            {method && <b className="text-ts">{method}</b>}

            <span>{address}</span>
          </p>

          <p className="mt-5 max-w-[58ch] text-lg leading-relaxed">{says}</p>
        </div>

        <Code key={file} text={code} className="grow p-5 md:px-8" />

        <p className="px-5 pb-4 md:px-8 md:pb-6">
          <a href={more} className="link">Read about it in the docs</a>
        </p>
      </div>
    </div>
  )
}
