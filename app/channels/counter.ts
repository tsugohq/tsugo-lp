import { notFound } from '@tsugo/core'
import type { Channel } from '@tsugo/plugins/turbo'

import { counterOf } from '@/lib/counter'

/** Each person has a counter, and it is the same one in all their windows. */
export default function counter({ session }: Channel) {
  const visitor = session.get('visitor')

  return visitor ? counterOf(visitor) : notFound()
}
