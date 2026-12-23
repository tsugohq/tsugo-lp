import { useState } from 'react'

const ICONS = {
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  done: 'M5 12.5l4.5 4.5L19 7.5',
}

type Props = { command: string; wraps?: boolean }

/** A command, with a button that copies it. A long one scrolls, or wraps. */
export default function CopyCommand({ command, wraps = false }: Props) {
  const [isCopied, setCopied] = useState(false)

  const copy = async () => {
    const isDone = await navigator.clipboard.writeText(command).then(() => true, () => false)

    setCopied(isDone)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex min-w-0 max-w-full items-stretch overflow-hidden rounded-lg border border-line bg-panel text-left text-text">
      <code className={`px-4 py-3 font-mono text-[15px] leading-6 ${wraps ? 'min-w-0' : 'overflow-x-auto whitespace-nowrap'}`}>{command}</code>

      <button
        type="button"
        className="grid w-12 shrink-0 cursor-pointer place-items-center border-l border-line text-quiet hover:bg-raise hover:text-text focus-visible:-outline-offset-3"
        aria-label={isCopied ? 'Copied' : 'Copy the command'}
        onClick={copy}
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={isCopied ? ICONS.done : ICONS.copy} />
        </svg>
      </button>
    </div>
  )
}
