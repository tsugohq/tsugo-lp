import { INSTALL, NEW_APP } from '@/lib/start'
import { useCopy } from '@/lib/use_copy'

/** Two lines for the terminal. Each one has its own button. */
export default function Start() {
  return (
    <div className="start">
      <Line command={INSTALL} />
      <Line command={NEW_APP} />
    </div>
  )
}

function Line({ command }: { command: string }) {
  const { isCopied, copy } = useCopy(command)

  return (
    <div className="start-line mono">
      <span>{command}</span>

      <button type="button" className="copy" aria-label={`Copy the command ${command}`} onClick={copy}>
        <span aria-live="polite">{isCopied ? 'Copied' : 'Copy'}</span>
      </button>
    </div>
  )
}
