const LANTERNS = [
  { x: 90, y: 84, size: 1, color: 'red' },
  { x: 290, y: 136, size: 1.35, color: 'plum' },
  { x: 500, y: 150, size: 0.95, color: 'white' },
  { x: 700, y: 161, size: 1.45, color: 'red' },
  { x: 900, y: 131, size: 1.05, color: 'plum' },
  { x: 1110, y: 91, size: 1.3, color: 'white' },
]

/** Paper lanterns on a rope. */
export function Lanterns() {
  return (
    <svg className="lanterns" viewBox="0 0 1200 350" aria-hidden="true">
      <path className="rope" d="M-20 30Q600 235 1220 30" />

      {LANTERNS.map(({ x, y, size, color }) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${size})`}>
          <g className={`lantern lantern-${color}`}>
            <path className="rope" d="M0-22V8" />
            <ellipse cx="0" cy="62" rx="56" ry="48" />
            <path className="fold" d="M-46 36Q0 48 46 36M-55 58Q0 72 55 58M-48 84Q0 98 48 84" />
            <path className="cap" d="M-24 6H24V18H-24ZM-24 106H24V118H-24Z" />
          </g>
        </g>
      ))}
    </svg>
  )
}
