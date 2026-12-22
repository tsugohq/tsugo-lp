const PARTS = /(\/\/.*|'[^'\n]*'|"[^"\n]*"|`[^`\n]*`|\b(?:import|from|export|default|function|const|return|type|struct|func|package|async|await|if)\b)/

function toneOf(part: string) {
  if (part.startsWith('//')) return 'opacity-60'

  return /^['"`]/.test(part) ? 'text-kaki' : 'text-sky'
}

/** Code with three colors. The docs have the complete highlight. This one is small enough for an island. */
export function Code({ text }: { text: string }) {
  const parts = text.split(PARTS)

  return (
    <pre className="overflow-x-auto p-4 font-mono text-[14px] leading-6 text-white sm:p-5" tabIndex={0}>
      <code>
        {parts.map((part, i) => (i % 2 ? <span key={i} className={toneOf(part)}>{part}</span> : part))}
      </code>
    </pre>
  )
}
