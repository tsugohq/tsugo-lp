import { type Action, redirect } from '@tsugo/core'

import { tellReady } from '@/lib/tell_ready'
import { finishOrder } from '@/models/order'
import { visitorOf } from '@/models/visitor'

export default function finish({ params, request, session }: Action) {
  const visitor = visitorOf({ session })
  const order = finishOrder(visitor, Number(params.id))

  if (order) tellReady(visitor, order)

  // With Turbo, the channel already changes the page.
  return request.headers.has('x-tsugo-visit') ? new Response(null, { status: 204 }) : redirect('/#shop', 303)
}
