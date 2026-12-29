import { type Action, redirect } from '@tsugo/core'
import Turbo from '@tsugo/turbo'
import { z } from 'zod'

import { Ticket } from '@/components/shop'
import { counterOf } from '@/lib/counter'
import { findGood } from '@/lib/goods'
import { createLimit } from '@/lib/limit'
import { refuse } from '@/lib/refuse'
import { tellReady } from '@/lib/tell_ready'
import { createOrder } from '@/models/order'
import { visitorOf } from '@/models/visitor'

export const schema = z.object({
  good: z.string().refine(id => findGood(id), 'The shop does not sell this'),
})

const isPermitted = createLimit(20, 60_000)

export default function create({ input, ip, session }: Action<typeof schema>) {
  if (!isPermitted(ip)) return refuse(429, 'Too many orders. Wait one minute.')

  const visitor = visitorOf({ session })
  const { order, pushed } = createOrder(visitor, input.good)

  if (pushed) tellReady(visitor, pushed)

  Turbo.broadcast(
    counterOf(visitor),

    <turbo-stream action="append" target="orders">
      <template><Ticket order={order} /></template>
    </turbo-stream>,
  )

  return redirect(`/orders/${order.id}`, 303)
}
