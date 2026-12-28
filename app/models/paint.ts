import type { Load } from '@tsugo/core'

export const PAINTS = ['green', 'yellow', 'black'] as const

export type Paint = (typeof PAINTS)[number]

/** The first color of the page: --bg in app/styles/landing.css. The bar of the browser gets it too. */
const PAGE: Record<Paint, string> = { green: '#0f4a3a', yellow: '#ffce3d', black: '#000000' }

type Memory = { paint: Paint; visits: number }

export type Visit = Memory & {
  /** The cookie as the browser keeps it. Without a "yes" there is none. */
  sealed?: string

  /** What the person said about the cookie. */
  answer?: Answer
}

type Answer = 'yes' | 'no'

type Context = Pick<Load, 'request' | 'cookies'>

const COOKIE = 'paint'
const ANSWER = 'consent'

const visits = new WeakMap<Request, Visit>()

/** The color of this visit. The layout and the page both ask, and each request has one answer. */
export function visitOf(ctx: Context): Visit {
  const known = visits.get(ctx.request)

  if (known) return known

  const visit = open(ctx)

  visits.set(ctx.request, visit)

  return visit
}

function open({ request, cookies }: Context): Visit {
  const answer = answerOf(cookies.get(ANSWER))
  const last = answer === 'yes' ? cookies.encrypted.get<Memory>(COOKIE) : undefined
  const isHome = new URL(request.url).pathname === '/'

  // Only the first page changes the color. The others read it, so that a cache can keep them.
  if (!isHome) return { paint: last?.paint ?? 'yellow', visits: last?.visits ?? 0, answer }

  if (answer !== 'yes') return { paint: nextPaint(), visits: 1, answer }

  // Turbo gets a page with this header. The person did not open the site again, so the color stays.
  if (!last || !request.headers.has('x-tsugo-visit')) {
    cookies.permanent.encrypted.set(COOKIE, { paint: nextPaint(last?.paint), visits: (last?.visits ?? 0) + 1 })
  }

  return { ...cookies.encrypted.get<Memory>(COOKIE)!, sealed: cookies.get(COOKIE)!, answer }
}

/** Keeps what the person said, so that the page does not ask again. Only a "yes" writes the color. */
export function answer({ request, cookies }: Context, answer: Answer, paint: Paint) {
  cookies.permanent.set(ANSWER, answer)

  if (answer === 'yes') cookies.permanent.encrypted.set(COOKIE, { paint, visits: 1 })
  else cookies.delete(COOKIE)

  visits.set(request, { paint, visits: 1, sealed: answer === 'yes' ? cookies.get(COOKIE) : undefined, answer })
}

type BarColor = { color: string; media?: string }

/** What the browser puts around the page. The docs follow the light or dark mode of the device. */
export function barColorsOf(ctx: Context): BarColor[] {
  if (/^\/docs(\/|$)/.test(new URL(ctx.request.url).pathname)) {
    return [
      { color: '#ffffff', media: '(prefers-color-scheme: light)' },
      { color: '#000000', media: '(prefers-color-scheme: dark)' },
    ]
  }

  return [{ color: PAGE[visitOf(ctx).paint] }]
}

const answerOf = (text?: string): Answer | undefined => (text === 'yes' || text === 'no' ? text : undefined)

/** The first one is a surprise. After it, each visit gets the next color. */
const nextPaint = (last?: Paint): Paint => (last ? paintAfter(last) : PAINTS[Math.floor(Math.random() * PAINTS.length)]!)

/** After the last color, the first one comes again. */
export const paintAfter = (paint: Paint): Paint => PAINTS[(PAINTS.indexOf(paint) + 1) % PAINTS.length]!
