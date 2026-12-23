type LogoProps = { className?: string }

/** The "t": a post, and a beam that goes through it. It is also the icon of the site. */
function Letter() {
  return (
    <>
      <path className="fill-beam" stroke="none" d="M0-18H100V18H0Z" />
      <path className="stroke-ts" d="M52-62V66A34 34 0 0 0 86 100H100" />
    </>
  )
}

/** The word, in letters of one stroke. "g" and "o" share a stem. */
export function Logo({ className }: LogoProps) {
  return (
    <svg viewBox="0 -62 658 232" className={className} fill="none" stroke="currentColor" strokeWidth="36" role="img" aria-label="tsugo">
      <Letter />

      <path d="M233 0H168A25 25 0 0 0 168 50H213A25 25 0 0 1 213 100H143" />
      <path d="M289-18V50A50 50 0 0 0 389 50V-18" />

      <path d="M490 0A50 50 0 1 0 490 100A50 50 0 1 0 490 0Z" />
      <path d="M540-18V112A40 40 0 0 1 500 152H450" />
      <path d="M590 0A50 50 0 1 0 590 100A50 50 0 1 0 590 0Z" />
    </svg>
  )
}

export function Mark({ className }: LogoProps) {
  return (
    <svg viewBox="-41 -63 182 182" className={className} fill="none" strokeWidth="36" aria-hidden="true">
      <Letter />
    </svg>
  )
}
