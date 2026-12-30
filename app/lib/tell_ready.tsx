import Turbo from '@tsugo/plugins/turbo'

import { OrderState } from '@/components/shop'
import { counterOf } from '@/lib/counter'
import type { Order } from '@/models/order'

/** The ticket leaves each open counter, and the page of the buyer says that the order is ready. */
export function tellReady(visitor: string, order: Order) {
  const counter = counterOf(visitor)

  Turbo.broadcast(counter, <turbo-stream action="remove" target={`ticket_${order.id}`} />)

  Turbo.broadcast(
    counter,

    <turbo-stream action="replace" target={`order_${order.id}`}>
      <template><OrderState order={order} /></template>
    </turbo-stream>,
  )
}
