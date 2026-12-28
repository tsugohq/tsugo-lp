import type { Load } from '@tsugo/core'

export type Paint = 'green' | 'yellow'

type Memory = { paint: Paint; visits: number }

export type Visit = Memory & {
  /** The cookie as the browser keeps it. */
  sealed: string
}

const COOKIE = 'paint'

const visits = new WeakMap<Request, Visit>()

/** The color of this visit. The layout and the page both ask, and each request has one answer. */
export function visitOf(ctx: Pick<Load, 'request' | 'cookies'>): Visit {
  const known = visits.get(ctx.request)

  if (known) return known

  const visit = open(ctx)

  visits.set(ctx.request, visit)

  return visit
}

function open({ request, cookies }: Pick<Load, 'request' | 'cookies'>): Visit {
  const last = cookies.encrypted.get<Memory>(COOKIE)
  const isHome = new URL(request.url).pathname === '/'

  // Only the first page changes the color. The others read it, so that a cache can keep them.
  if (!isHome) return { paint: last?.paint ?? 'yellow', visits: last?.visits ?? 0, sealed: '' }

  // Turbo gets a page with this header. The person did not open the site again, so the color stays.
  if (!last || !request.headers.has('x-tsugo-visit')) {
    cookies.permanent.encrypted.set(COOKIE, { paint: nextPaint(last?.paint), visits: (last?.visits ?? 0) + 1 })
  }

  return { ...cookies.encrypted.get<Memory>(COOKIE)!, sealed: cookies.get(COOKIE)! }
}

/** The first one is a surprise. After it, each visit gets the other color. */
function nextPaint(last?: Paint): Paint {
  if (last) return otherPaint(last)

  return Math.random() < 0.5 ? 'green' : 'yellow'
}

export const otherPaint = (paint: Paint): Paint => (paint === 'green' ? 'yellow' : 'green')
