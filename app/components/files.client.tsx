import { useState } from 'react'

import { Code } from '@/components/code'
import { FILES } from '@/lib/files'

const COLORS = { ts: 'bg-ts', go: 'bg-beam', md: 'bg-white/45' }

/** The person chooses a file, and sees its address. */
export default function FilesDemo() {
  const [chosen, setChosen] = useState(1)
  const { file, method, address, says, code } = FILES[chosen]!

  return (
    <div className="on-ink grid overflow-hidden rounded-xl bg-ink text-white md:grid-cols-[21rem_minmax(0,1fr)]">
      <ul className="border-b border-white/15 p-2 md:border-r md:border-b-0 md:p-3" aria-label="Files of an app">
        {FILES.map((item, i) => (
          <li key={item.file}>
            <button
              type="button"
              className="flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-left font-mono text-[15px] text-white/75 hover:text-white aria-pressed:bg-white/12 aria-pressed:text-white"
              aria-pressed={i === chosen}
              onClick={() => setChosen(i)}
            >
              <span className={`size-2.5 shrink-0 ${COLORS[item.kind]}`} />

              {item.file}
            </button>
          </li>
        ))}
      </ul>

      <div className="flex min-w-0 flex-col md:min-h-96" aria-live="polite">
        <div className="p-5 pb-0 md:p-8 md:pb-0">
          <p className="flex min-h-11 items-center gap-3 overflow-x-auto rounded-lg bg-white/8 px-4 font-mono text-[15px] whitespace-nowrap">
            {method && <b className="text-ts">{method}</b>}

            <span>{address}</span>
          </p>

          <p className="mt-5 max-w-[58ch] text-lg leading-relaxed">{says}</p>
        </div>

        <Code key={file} text={code} className="p-5 md:px-8" />
      </div>
    </div>
  )
}
