import type { Load } from '@tsugo/core'

/** The orders and the beat of a person belong to this name. The first page writes it in the session. */
export function visitorOf({ session }: Pick<Load, 'session'>): string {
  const known = session.get('visitor')

  if (known) return known

  const visitor = crypto.randomUUID()

  session.set('visitor', visitor)

  return visitor
}
