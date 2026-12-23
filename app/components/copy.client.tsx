import { useState } from 'react'

/** A command, with a button that copies it. */
export default function CopyCommand({ command }: { command: string }) {
  const [label, setLabel] = useState('Copy')

  const copy = async () => {
    const isCopied = await navigator.clipboard.writeText(command).then(() => true, () => false)

    setLabel(isCopied ? 'Copied' : 'Select it')
    setTimeout(() => setLabel('Copy'), 2000)
  }

  return (
    <div className="flex max-w-full items-stretch overflow-hidden rounded-lg bg-panel text-white">
      <code className="overflow-x-auto px-4 py-3 font-mono text-[15px] leading-6 whitespace-nowrap">{command}</code>

      <button type="button" className="min-h-12 w-24 shrink-0 cursor-pointer bg-white/12 font-bold hover:bg-white hover:text-ink" onClick={copy}>
        <span aria-live="polite">{label}</span>
      </button>
    </div>
  )
}
