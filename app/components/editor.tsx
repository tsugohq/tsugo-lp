import type { ReactNode } from 'react'

import { Tones } from '@/components/code'

export type Language = 'Go' | 'TypeScript'

type EditorProps = { file: ReactNode; language: Language; side?: ReactNode; className?: string; children: ReactNode }

/** A dark editor. Its color is the one of the language. */
export function Editor({ file, language, side, className = '', children }: EditorProps) {
  return (
    <figure className={`types-editor types-${language === 'Go' ? 'go' : 'ts'} ${className}`}>
      <figcaption className="types-bar">
        <span className="types-dot" />

        <span className="grow">{file}</span>

        {side ?? <span className="max-sm:hidden">{language}</span>}
      </figcaption>

      <pre tabIndex={0}><code>{children}</code></pre>
    </figure>
  )
}

export function Rows({ lines, from }: { lines: string[]; from: number }) {
  return lines.map((line, i) => (
    <span key={i} className="types-row" data-line={from + i}>
      <Tones text={line} />
    </span>
  ))
}
