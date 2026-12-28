import { Paws, PeekingHead, Picture } from '@/components/dog'
import { File, Rows } from '@/components/file'
import Clock from '@/components/landing/clock.client'
import Keeper from '@/components/landing/keeper.client'
import ShelfAddress from '@/components/landing/shelf_address.client'
import ShelfLog from '@/components/landing/shelf_log.client'
import { Goods, Ticket } from '@/components/shop'
import { COUNTER, CREATE, SHELF } from '@/lib/samples'
import type { Order } from '@/models/order'

export function ShopSection({ orders }: { orders: Order[] }) {
  return (
    <section className="shop" id="shop">
      <div className="wide">
        <div className="head2">
          <h2 className="h2">Two screens, and no reload</h2>

          <p className="lead">
            The shelf is a Turbo Frame: a link in it changes only that part, so your note and the clock stay. Buy
            something, and the counter gets it at once.
          </p>
        </div>

        <div className="screens">
          <ShopWindow />

          <CounterWindow orders={orders} />
        </div>

        <div className="pair">
          <div className="stack">
            <File name="app/components/shop.tsx"><Rows code={SHELF} /></File>

            <File name="app/components/landing/shop_section.tsx"><Rows code={COUNTER} /></File>
          </div>

          <File name="app/actions/orders/create.tsx"><Rows code={CREATE} /></File>
        </div>
      </div>
    </section>
  )
}

function ShopWindow() {
  return (
    <div className="win">
      <div className="win-top">
        <ShelfAddress />

        <label className="tog">
          <input type="checkbox" className="sr-only" defaultChecked />

          <span>Show the frame</span>

          <i />
        </label>
      </div>

      <div className="page">
        <div className="page-top">
          <b>Corner shop</b>

          <span>Page open for <Clock /></span>

          <input id="shop-note" type="text" data-turbo-permanent aria-label="A note for the shop" placeholder="Write a note here" autoComplete="off" />
        </div>

        <div className="frame">
          <span className="frame-name" aria-hidden="true">turbo-frame#shelf</span>

          <Goods />
        </div>
      </div>

      <ShelfLog />
    </div>
  )
}

/** All the people see the same counter, and each one can finish an order. */
function CounterWindow({ orders }: { orders: Order[] }) {
  return (
    <div className="win counter">
      <Keeper>
        <Picture box="0 -10 400 260">
          <PeekingHead mood="glad" />
          <Paws />
        </Picture>
      </Keeper>

      <div className="win-top">
        <span className="addr">The counter</span>
      </div>

      <turbo-channel name="counter" />

      <ul className="tickets" id="orders" aria-live="polite">
        {orders.map(order => <Ticket key={order.id} order={order} />)}
      </ul>

      <p className="empty">No orders now. Buy something in the shop.</p>
    </div>
  )
}
