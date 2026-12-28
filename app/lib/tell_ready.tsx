import Turbo from '@tsugo/turbo'

import { OrderState } from '@/components/shop'
import type { Order } from '@/models/order'

/** The ticket leaves each open counter, and the page of the buyer says that the order is ready. */
export function tellReady(order: Order) {
  Turbo.broadcast('counter', <turbo-stream action="remove" target={`ticket_${order.id}`} />)

  Turbo.broadcast(
    'counter',

    <turbo-stream action="replace" target={`order_${order.id}`}>
      <template><OrderState order={order} /></template>
    </turbo-stream>,
  )
}
