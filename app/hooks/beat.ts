import type { Context } from '@tsugo/core'

import { createLimit } from '@/lib/limit'
import { visitorOf } from '@/models/visitor'

const isPermitted = createLimit(60, 60_000)

/** Runs before the two actions in Go, and tells them whose beat it is. */
function knowVisitor({ ip, session }: Context) {
  if (!isPermitted(ip)) return new Response('Too many requests. Wait one minute.', { status: 429 })

  return { visitor: visitorOf({ session }) }
}

export const before = [{ action: knowVisitor }]
