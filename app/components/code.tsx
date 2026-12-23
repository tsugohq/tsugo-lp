const PARTS = /(\/\/.*|'[^'\n]*'|"[^"\n]*"|`[^`\n]*`|\b(?:import|from|export|default|function|const|return|type|struct|func|package|async|await|if)\b)/

function toneOf(part: string) {
  if (part.startsWith('//')) return 'code-note'

  return /^['"`]/.test(part) ? 'code-text' : 'code-word'
}

/** The text with its colors. Each surface gives the colors, in app/site.css. */
export function Tones({ text }: { text: string }) {
  return text.split(PARTS).map((part, i) => (i % 2 ? <span key={i} className={toneOf(part)}>{part}</span> : part))
}

/** Code with three colors. The docs have the complete highlight. This one is small enough for an island. */
export function Code({ text, className = 'p-5' }: { text: string; className?: string }) {
  return (
    <pre className={`overflow-x-auto font-mono text-[15px] leading-[1.7] ${className}`} tabIndex={0}>
      <code><Tones text={text} /></code>
    </pre>
  )
}
