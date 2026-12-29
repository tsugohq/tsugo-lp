import { useCopy } from '@/lib/use_copy'

type CopyTextProps = { text: string; label: string; isCode?: boolean }

/** A button that copies a command, or a text for an AI. */
export default function CopyText({ text, label, isCode }: CopyTextProps) {
  const { isCopied, copy } = useCopy(text)

  return (
    <button type="button" className={isCode ? 'home-button home-command' : 'home-button'} onClick={copy}>
      <span aria-live="polite">{isCopied ? 'Copied' : label}</span>
    </button>
  )
}
