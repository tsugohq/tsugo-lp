import { useState } from 'react'

import { commandFor, MANAGERS } from '@/lib/start'
import { useCopy } from '@/lib/use_copy'

export default function Start() {
  const [chosen, setChosen] = useState(0)

  const command = commandFor(MANAGERS[chosen]!.start)
  const { isCopied, copy } = useCopy(command)

  return (
    <div className="start">
      <div className="tabs" role="group" aria-label="Package manager">
        {MANAGERS.map(({ name }, i) => <button key={name} type="button" aria-pressed={i === chosen} onClick={() => setChosen(i)}>{name}</button>)}
      </div>

      <div className="start-line mono">
        <span>{command}</span>

        <button type="button" className="copy" onClick={copy}>{isCopied ? 'Copied' : 'Copy'}</button>
      </div>
    </div>
  )
}
