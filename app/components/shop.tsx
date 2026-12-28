import { type Good, searchGoods } from '@/lib/goods'
import type { Order } from '@/models/order'

const yen = (price: number) => `¥${price}`

const Picture = ({ good, size }: { good: Good; size: number }) => <img src={`/shop/${good.id}.svg`} alt="" width={size} height={size} loading="lazy" />

/** What the links of the frame change. The rest of the page stays. */
function Shelf({ children }: { children: React.ReactNode }) {
  return <turbo-frame id="shelf">{children}</turbo-frame>
}

export function Goods({ search }: { search?: string }) {
  const goods = searchGoods(search)

  if (!goods.length) return <Shelf><p className="empty">The shop has no “{search}”.</p></Shelf>

  return (
    <Shelf>
      <div className="shelf">
        {goods.map(good => (
          <a key={good.id} href={`/shop/${good.id}`} className="good">
            <Picture good={good} size={88} />

            {good.name}

            <small>{yen(good.price)}</small>
          </a>
        ))}
      </div>
    </Shelf>
  )
}

export function OneGood({ good }: { good: Good }) {
  return (
    <Shelf>
      <div className="item">
        <Picture good={good} size={210} />

        <div className="item-text">
          <h3>{good.name}</h3>

          <p>{good.text}</p>

          <form method="post" action="/orders">
            <button name="good" value={good.id} className="big buy">Buy for {yen(good.price)}</button>
          </form>

          <a href="/shop" className="back">Back to the shelf</a>
        </div>
      </div>
    </Shelf>
  )
}

export function OneOrder({ order }: { order: Order }) {
  return (
    <Shelf>
      <div className="item">
        <Picture good={order.good} size={210} />

        <div className="item-text">
          <OrderState order={order} />

          <a href="/shop" className="back">Back to the shelf</a>
        </div>
      </div>
    </Shelf>
  )
}

/** The counter replaces this in the page of the person who bought it. */
export function OrderState({ order: { id, isReady } }: { order: Order }) {
  return (
    <div id={`order_${id}`} className="order-state" aria-live="polite">
      <h3>{isReady ? 'It is ready' : `Order ${id}`}</h3>

      <p>
        {isReady
          ? 'The counter pressed the button, and this text changed. Nobody loaded the page again.'
          : 'The counter has it. Press Ready there, and look here.'}
      </p>
    </div>
  )
}

export function Ticket({ order: { id, good } }: { order: Order }) {
  return (
    <li id={`ticket_${id}`} className="ticket">
      <Picture good={good} size={46} />

      <div>
        {good.name}

        <small>Order {id}</small>
      </div>

      <form method="post" action={`/orders/${id}/finish`}>
        <button className="ready" aria-label={`Order ${id} is ready`}>Ready</button>
      </form>
    </li>
  )
}
