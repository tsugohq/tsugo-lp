import type { ReactNode } from 'react'

import { type Fur, TSUGO } from '@/lib/coats'

const INK = '#17171c'
const TONGUE = '#ff7f9c'

const FACE = 'M50 19.5C54.5 19.5 58.5 20 62.5 21.2C67.5 14.5 75.5 8 84 3.8C87.5 2.2 90.8 4 91.2 7.8C92.4 18.5 92.4 28 90.8 37C92.6 43.5 95.4 49.5 99 54.5C95.6 55.4 93.8 56.5 92.6 58.2C93.6 61.8 95 65 96.8 67.8C93.2 68.2 91 69.4 89.4 71.4C81.5 86.5 67 94.5 50 94.5C33 94.5 18.5 86.5 10.6 71.4C9 69.4 6.8 68.2 3.2 67.8C5 65 6.4 61.8 7.4 58.2C6.2 56.5 4.4 55.4 1 54.5C4.6 49.5 7.4 43.5 9.2 37C7.6 28 7.6 18.5 8.8 7.8C9.2 4 12.5 2.2 16 3.8C24.5 8 32.5 14.5 37.5 21.2C41.5 20 45.5 19.5 50 19.5Z'
const CHEEKS = 'M50 46C56.5 46 61 50 63.8 56.5C68.5 49.5 76.5 46.5 84.5 48.2C90 49.4 95 51.6 99 54.5C95.6 55.4 93.8 56.5 92.6 58.2C93.6 61.8 95 65 96.8 67.8C93.2 68.2 91 69.4 89.4 71.4C81.5 86.5 67 94.5 50 94.5C33 94.5 18.5 86.5 10.6 71.4C9 69.4 6.8 68.2 3.2 67.8C5 65 6.4 61.8 7.4 58.2C6.2 56.5 4.4 55.4 1 54.5C5 51.6 10 49.4 15.5 48.2C23.5 46.5 31.5 49.5 36.2 56.5C39 50 43.5 46 50 46Z'
const MUZZLE = 'M50 51C56 51 60 54.5 62.8 61.5C67.5 55 76 51.8 83.5 53C88 53.8 91.5 55.5 92.6 58.2C93.6 61.8 95 65 96.8 67.8C93.2 68.2 91 69.4 89.4 71.4C81.5 86.5 67 94.5 50 94.5C33 94.5 18.5 86.5 10.6 71.4C9 69.4 6.8 68.2 3.2 67.8C5 65 6.4 61.8 7.4 58.2C8.5 55.5 12 53.8 16.5 53C24 51.8 32.5 55 37.2 61.5C40 54.5 44 51 50 51Z'
const EARS = 'M83.5 13.5C76.5 16.8 71.5 20.8 68 25.2C73.5 27.7 78.5 31.8 82 37C84.8 29 85 21 83.5 13.5ZM16.5 13.5C23.5 16.8 28.5 20.8 32 25.2C26.5 27.7 21.5 31.8 18 37C15.2 29 15 21 16.5 13.5Z'
const NOSE = 'M50 54.5C56 54.5 60 56 60 60C60 64.8 54.5 69 50 69C45.5 69 40 64.8 40 60C40 56 44 54.5 50 54.5Z'

const SMILE = 'M50 67V72.5C46.5 80 37.5 79.5 34.5 73.5M50 72.5C53.5 80 62.5 79.5 65.5 73.5'
const FROWN = 'M50 67V73M37.5 80.5C40 74.5 45 73 50 73C55 73 60 74.5 62.5 80.5'

const CLOSED_EYES = {
  glad: 'M27.5 46Q33.5 37 39.5 46M60.5 46Q66.5 37 72.5 46',
  sad: 'M28 48Q33.5 45.5 38 39.5M72 48Q66.5 45.5 62 39.5',
  asleep: 'M27.5 42.5Q33.5 49.5 39.5 42.5M60.5 42.5Q66.5 49.5 72.5 42.5',
}

const ROUND = { strokeLinecap: 'round', strokeLinejoin: 'round' } as const

type StrokeProps = { d: string; color: string; width: number }

const Stroke = ({ d, color, width }: StrokeProps) => <path d={d} fill="none" stroke={color} strokeWidth={width} {...ROUND} />

type Mood = 'calm' | keyof typeof CLOSED_EYES

type HeadProps = {
  fur?: Fur
  mood?: Mood

  /** The width of the white line around it, in the units of the head. */
  line?: number
  hasTongue?: boolean
}

/** The head, in a box of 100. */
export function Head({ fur = TSUGO, mood = 'calm', line = 0, hasTongue = false }: HeadProps) {
  return (
    <>
      {line > 0 && <path d={FACE} fill="#fff" stroke="#fff" strokeWidth={line * 2} strokeLinejoin="round" />}

      <path d={FACE} fill={fur.main} />
      <path d={CHEEKS} fill={fur.cheek} stroke={fur.cheek} strokeWidth=".7" />
      <path d={MUZZLE} fill={fur.light} stroke={fur.light} strokeWidth=".7" />
      <path d={EARS} fill={fur.ear} />

      <ellipse cx="37.5" cy="31.5" rx="4.8" ry="3.3" fill={fur.light} transform="rotate(-24 37.5 31.5)" />
      <ellipse cx="62.5" cy="31.5" rx="4.8" ry="3.3" fill={fur.light} transform="rotate(24 62.5 31.5)" />

      {mood === 'calm' ? [33.5, 66.5].map(x => <Eye key={x} x={x} ring={fur.light} />) : <Stroke d={CLOSED_EYES[mood]} color={fur.light} width={4.2} />}

      {hasTongue && <path d="M43.5 75.5H56.5V81.5C56.5 90.5 43.5 90.5 43.5 81.5Z" fill={TONGUE} />}

      <Stroke d={mood === 'sad' ? FROWN : SMILE} color={INK} width={3.9} />

      <path d={NOSE} fill={INK} />
      <ellipse cx="46.3" cy="58.2" rx="2.9" ry="1.4" fill="#fff" transform="rotate(-10 46.3 58.2)" />
    </>
  )
}

/** The part "look" follows the pointer. */
function Eye({ x, ring }: { x: number; ring: string }) {
  return (
    <>
      <ellipse cx={x} cy="43.5" rx="7.8" ry="8.3" fill={ring} />

      <g className="look">
        <ellipse cx={x} cy="43.5" rx="5.8" ry="6.4" fill={INK} />
        <circle cx={x + 1.8} cy="41" r="2.2" fill="#fff" />
        <circle cx={x - 1.7} cy="46.2" r="1.1" fill="#fff" />
      </g>
    </>
  )
}

type PictureProps = { box: string; className?: string; label?: string; children: ReactNode }

export function Picture({ box, className, label, children }: PictureProps) {
  const name = label ? { 'role': 'img', 'aria-label': label } : { 'aria-hidden': true }

  return <svg viewBox={box} className={className} {...name}>{children}</svg>
}

export function HeadPicture({ className, ...props }: HeadProps & { className?: string }) {
  return (
    <Picture box="-6 -5 112 106" className={className}>
      <Head line={2.6} {...props} />
    </Picture>
  )
}

/** The large head on the edge of a section. Its paws are a different picture, in front of the edge. */
export function PeekingHead(props: HeadProps) {
  return (
    <g transform="translate(78 4) scale(2.44)">
      <Head line={2.46} {...props} />
    </g>
  )
}

export function Paws({ fur = TSUGO }: { fur?: Fur }) {
  return [22, 302].map(x => (
    <g key={x}>
      <rect x={x} y="176" width="76" height="58" rx="29" fill={fur.light} stroke="#fff" strokeWidth="12" paintOrder="stroke" />

      <Stroke d={`M${x + 22} 212v13M${x + 38} 212v13M${x + 54} 212v13`} color={INK} width={5.5} />
    </g>
  ))
}

const toes = (x: number, y: number) => [-9, 0, 9].map(move => `M${x + move} ${y}v7`).join('')

const SEAT = 'M200 214C262 214 306 262 318 318C326 360 312 392 276 394H124C88 392 74 360 82 318C94 262 138 214 200 214Z'
const CHEST = 'M200 150C250 150 270 196 276 250C282 310 276 360 270 394H130C124 360 118 310 124 250C130 196 150 150 200 150Z'
const SITTING_TAIL = 'M306 330C372 340 402 268 356 244C322 228 296 262 320 282C332 291 346 284 344 272'

export function SittingDog({ fur = TSUGO }: { fur?: Fur }) {
  return (
    <>
      <g className="wag">
        <Stroke d={SITTING_TAIL} color="#fff" width={54} />
        <Stroke d={SITTING_TAIL} color={fur.main} width={40} />
        <Stroke d="M352 262C334 252 318 262 328 272" color={fur.light} width={9} />
      </g>

      <g fill="#fff" stroke="#fff" strokeWidth="14" {...ROUND}>
        <path d={SEAT} />
        <path d={CHEST} />

        {[100, 160, 240, 300].map(x => <ellipse key={x} cx={x} cy="386" rx="34" ry="17" />)}
      </g>

      <path d={SEAT} fill={fur.main} />
      <path d={CHEST} fill={fur.main} />
      <Stroke d="M118 300C104 322 100 344 108 366M282 300C296 322 300 344 292 366" color={fur.shade} width={5} />

      <path d="M200 176C232 176 246 208 242 246C239 266 222 276 200 288C178 276 161 266 158 246C154 208 168 176 200 176Z" fill={fur.light} />

      <Stroke d="M200 326V390M135 330V372M265 330V372" color={fur.shade} width={5} />

      {[100, 300, 160, 240].map(x => (
        <g key={x}>
          <ellipse cx={x} cy="386" rx={x === 100 || x === 300 ? 34 : 31} ry="17.5" fill={fur.light} />
          <Stroke d={toes(x, 387)} color={INK} width={3.4} />
        </g>
      ))}

      <g transform="translate(82 -2) scale(2.36)">
        <Head fur={fur} mood="glad" line={2.97} hasTongue />
      </g>
    </>
  )
}

const CURL = 'M205 18C312 16 388 80 388 162C388 224 338 246 262 246H112C50 246 12 214 16 160C24 78 108 20 205 18Z'
const CURLED_TAIL = 'M362 176C352 226 296 232 236 230C196 228 178 212 190 196'

export function SleepingDog({ fur = TSUGO }: { fur?: Fur }) {
  return (
    <>
      <Stroke d={CURL} color="#fff" width={14} />
      <Stroke d={CURLED_TAIL} color="#fff" width={68} />

      <path d={CURL} fill={fur.main} />
      <Stroke d="M232 54l10 9M272 64l10 9M308 88l10 9M256 96l10 9M334 122l10 9M296 132l10 9" color={fur.hair} width={4.5} />

      <g transform="translate(6 34) scale(1.98) rotate(6 50 50)">
        <Head fur={fur} mood="asleep" line={2.53} />
      </g>

      <Stroke d={CURLED_TAIL} color={fur.shade} width={54} />
      <Stroke d={CURLED_TAIL} color={fur.main} width={44} />
      <Stroke d="M280 231C246 231 206 230 197 205" color={fur.light} width={12} />
    </>
  )
}

type LegShape = { d: string; hip: number; paw: number; group: 'a' | 'b' }

const FAR_LEGS: LegShape[] = [
  { d: 'M216 214C222 250 236 262 230 292', hip: 216, paw: 230, group: 'b' },
  { d: 'M320 200C316 244 288 262 296 292', hip: 320, paw: 296, group: 'a' },
]

const NEAR_LEGS: LegShape[] = [
  { d: 'M176 214C172 250 150 262 142 296', hip: 176, paw: 142, group: 'a' },
  { d: 'M356 200C376 244 352 262 366 296', hip: 356, paw: 366, group: 'b' },
]

type LegProps = { leg: LegShape; y: number; color: string; paw: string; width?: number; line?: number; hasToes?: boolean }

/** The scroll moves the two groups of legs. */
function Leg({ leg: { d, hip, paw: x, group }, y, color, paw, width = 36, line = 0, hasToes = false }: LegProps) {
  return (
    <g className={`leg-${group}`} style={{ transformOrigin: `${hip}px 214px` }}>
      <Stroke d={d} color={color} width={width} />
      <ellipse cx={x - 7} cy={y} rx="29" ry="15" fill={paw} stroke={paw} strokeWidth={line} />

      {hasToes && <Stroke d={toes(x - 14, y + 1)} color={INK} width={3.4} />}
    </g>
  )
}

const BODY = 'M120 170C130 120 190 116 250 122C316 118 384 126 392 182C398 232 356 246 316 240C268 232 240 246 196 246C146 246 110 220 120 170Z'
const BELLY = 'M186 224C206 226 226 220 252 218C288 216 316 222 338 238C330 241 322 241 316 240C268 232 240 246 196 246C190 240 186 232 186 224Z'
const WALKING_TAIL = 'M372 168C436 150 436 66 376 60C330 58 320 112 356 118C374 120 384 104 374 94'

export function WalkingDog({ fur = TSUGO }: { fur?: Fur }) {
  return (
    <>
      <g className="wag wag-walk">
        <Stroke d={WALKING_TAIL} color="#fff" width={52} />
        <Stroke d={WALKING_TAIL} color={fur.main} width={38} />
        <Stroke d="M384 80C362 70 342 88 356 98" color={fur.light} width={9} />
      </g>

      <path d={BODY} fill="#fff" stroke="#fff" strokeWidth="14" />

      {FAR_LEGS.map(leg => <Leg key={leg.hip} leg={leg} y={301} color="#fff" paw="#fff" width={50} line={14} />)}
      {NEAR_LEGS.map(leg => <Leg key={leg.hip} leg={leg} y={304} color="#fff" paw="#fff" width={50} line={14} />)}

      {FAR_LEGS.map(leg => <Leg key={leg.hip} leg={leg} y={301} color={fur.shade} paw={fur.far} />)}

      <path d={BODY} fill={fur.main} />
      <path d={BELLY} fill={fur.light} />

      {NEAR_LEGS.map(leg => <Leg key={leg.hip} leg={leg} y={304} color={fur.main} paw={fur.light} hasToes />)}

      <Stroke d="M270 146l11 5M300 160l11 5M332 148l11 5M250 172l11 5" color={fur.hair} width={4} />

      <g transform="translate(6 4) scale(1.98) rotate(-5 50 50)">
        <Head fur={fur} mood="glad" line={3.5} hasTongue />
      </g>
    </>
  )
}

const BAND = 'M5 50C3 4 26 -11 50 -11C74 -11 97 4 95 50'

/** The dog of the drum machine, with its headphones. */
export function ListeningDog() {
  return (
    <>
      <Stroke d={BAND} color="#fff" width={15} />
      <Stroke d={BAND} color="var(--pop)" width={8.5} />

      <Head line={2.6} />

      {[-5, 90].map(x => <rect key={x} x={x} y="38" width="15" height="28" rx="7" fill="var(--pop)" stroke="#fff" strokeWidth="3" />)}
    </>
  )
}
