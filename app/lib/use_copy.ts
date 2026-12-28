import { useState } from 'react'

export function useCopy(text: string) {
  const [isCopied, setCopied] = useState(false)

  const copy = async () => {
    const isDone = await navigator.clipboard.writeText(text).then(() => true, () => false)

    setCopied(isDone)
    setTimeout(() => setCopied(false), 1600)
  }

  return { isCopied, copy }
}
