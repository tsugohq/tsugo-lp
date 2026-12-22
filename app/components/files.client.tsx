import { useState } from 'react'

import { Code } from '@/components/code'
import { FILES } from '@/lib/files'

/** The person chooses a file, and sees its address. */
export default function FilesDemo() {
  const [chosen, setChosen] = useState(0)
  const { file, method, address, says, code } = FILES[chosen]!

  return (
    <div className="grid bg-ink text-white md:grid-cols-[19rem_minmax(0,1fr)]">
      <ul className="border-b border-white/20 py-2 md:border-r md:border-b-0" aria-label="Files of an app">
        {FILES.map((item, i) => (
          <li key={item.file}>
            <button
              type="button"
              className="min-h-11 w-full cursor-pointer px-4 text-left font-mono text-[14px] hover:bg-white/10 aria-pressed:bg-white aria-pressed:text-ink sm:px-5"
              aria-pressed={i === chosen}
              onClick={() => setChosen(i)}
            >
              {item.file}
            </button>
          </li>
        ))}
      </ul>

      <div className="flex min-w-0 flex-col md:min-h-88" aria-live="polite">
        <div className="border-b border-white/20 p-4 sm:p-5">
          <p className="font-display text-2xl break-words sm:text-3xl">
            {method && <span className="mr-3 text-kaki">{method}</span>}
            {address}
          </p>

          <p className="mt-2 text-white/85">{says}</p>
        </div>

        <Code key={file} text={code} />
      </div>
    </div>
  )
}
