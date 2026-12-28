import { INSTALL } from '@/lib/start'
import { useCopy } from '@/lib/use_copy'

/** The command of the first screen. A press copies it. */
export default function Command() {
  const { isCopied, copy } = useCopy(INSTALL)

  return (
    <button type="button" className="big cmd" aria-label={`Copy the command ${INSTALL}`} onClick={copy}>
      <span aria-live="polite">{isCopied ? 'Copied' : INSTALL}</span>
    </button>
  )
}
