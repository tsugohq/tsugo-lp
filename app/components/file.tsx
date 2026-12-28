import type { CSSProperties, ReactNode } from 'react'

const PARTS = /(\/\/.*$|'[^']*'|`[^`]*`|"[^"]*"|\b(?:import|from|export|default|function|return|const|async|await|type|struct|func|var|if|for|of|range|defer|nil|new)\b)/

function toneOf(part: string) {
  if (part.startsWith('//')) return 'c-dim'

  return /^['"`]/.test(part) ? 'c-str' : 'c-kw'
}

/** One line of code with its colors. */
export function Tones({ text }: { text: string }) {
  return text.split(PARTS).map((part, i) => (i % 2 ? <span key={i} className={toneOf(part)}>{part}</span> : part))
}

type FileProps = { name: string; language?: 'ts' | 'go'; className?: string; children: ReactNode }

export function File({ name, language = 'ts', className = '', children }: FileProps) {
  return (
    <div className={`file ${className}`}>
      <div className="tab">
        <b className={`dot dot-${language}`} />

        <span>{name}</span>
      </div>

      <Source name={name}>{children}</Source>
    </div>
  )
}

/** The keyboard can scroll it. */
export function Source({ name, className = '', children }: { name: string; className?: string; children: ReactNode }) {
  return <div className={`src ${className}`} tabIndex={0} role="region" aria-label={name}>{children}</div>
}

export function Rows({ code }: { code: string }) {
  return code.split('\n').map((text, i) => (
    <span key={i} className="row">
      <i>{i + 1}</i>

      <span><Tones text={text || ' '} /></span>
    </span>
  ))
}

type TypedRowsProps = {
  code: string

  /** The number of the first line. */
  from: number

  /** The part of the scroll that writes the code, from 0 to 1. */
  start: number
  length: number

  /** Lines that the page draws in its own way. */
  special?: Record<number, ReactNode>
}

/** Code that the scroll writes. An empty line also takes a little time. */
export function TypedRows({ code, from, start, length, special = {} }: TypedRowsProps) {
  const lines = code.split('\n')
  const sizes = lines.map(line => Math.max(line.length, 4))
  const all = sizes.reduce((sum, size) => sum + size, 0)

  return lines.map((text, i) => {
    const before = sizes.slice(0, i).reduce((sum, size) => sum + size, 0)
    const size = sizes[i]!

    return (
      <span key={i} className="row">
        <i>{from + i}</i>

        {special[i] ?? (
          <Typed start={start + (length * before) / all} length={(length * size) / all} size={size}>
            <Tones text={text || ' '} />
          </Typed>
        )}
      </span>
    )
  })
}

type TypedProps = { start: number; length: number; size: number; children: ReactNode }

/** "size" is the number of letters. */
export function Typed({ start, length, size, children }: TypedProps) {
  const style = { '--s': start.toFixed(4), '--d': length.toFixed(4), '--n': size } as CSSProperties

  return <span className="ty" style={style}>{children}</span>
}
