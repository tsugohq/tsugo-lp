import { type Action, redirect } from '@tsugo/core'

import { tellReady } from '@/lib/tell_ready'
import { finishOrder } from '@/models/order'

export default function finish({ params, request }: Action) {
  const order = finishOrder(Number(params.id))

  if (order) tellReady(order)

  // With Turbo, the channel already changes the page.
  return request.headers.has('x-tsugo-visit') ? new Response(null, { status: 204 }) : redirect('/#shop', 303)
}
