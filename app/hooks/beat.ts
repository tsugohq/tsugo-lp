import type { Context } from '@tsugo/core'

import { createLimit } from '@/lib/limit'
import { refuse } from '@/lib/refuse'
import { visitorOf } from '@/models/visitor'

const isPermitted = createLimit(60, 60_000)

/** Runs before the two actions in Go, and tells them whose beat it is. */
function knowVisitor({ ip, session }: Context) {
  if (!isPermitted(ip)) return refuse(429, 'Too many requests. Wait one minute.')

  return { visitor: visitorOf({ session }) }
}

export const before = [{ action: knowVisitor }]
