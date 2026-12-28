import { commandFor, MANAGERS } from '@/lib/start'
import { useCopy } from '@/lib/use_copy'

/** The command of the first screen. A press copies it. */
export default function Command() {
  const command = commandFor(MANAGERS[0]!.start)
  const { isCopied, copy } = useCopy(command)

  return (
    <button type="button" className="big cmd" aria-label={`Copy the command ${command}`} onClick={copy}>
      <span aria-live="polite">{isCopied ? 'Copied' : command}</span>
    </button>
  )
}
