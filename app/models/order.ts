import { findGood, type Good } from '@/lib/goods'

export type Order = { id: number; good: Good; isReady: boolean }

/** The orders of one person. Nobody else sees them. */
type Shop = { last: number; orders: Map<number, Order> }

/** The counter has space for these. A new order makes the oldest one ready. */
const SPACE = 4

/** A page of an old order still opens, but the memory must not grow. */
const KEPT = 20
const MOST_SHOPS = 2000

/** In the memory of the server, because an order of this shop is only a game. The shop that waits the longest is first. */
const shops = new Map<string, Shop>()

const waitingIn = (shop?: Shop) => [...(shop?.orders.values() ?? [])].filter(({ isReady }) => !isReady)

export const listWaiting = (visitor: string) => waitingIn(shops.get(visitor))

export const findOrder = (visitor: string, id: number) => shops.get(visitor)?.orders.get(id)

/** Gives the new order, and the one that had to leave the counter. */
export function createOrder(visitor: string, goodId: string): { order: Order; pushed?: Order } {
  const shop = openShop(visitor)
  const waiting = waitingIn(shop)
  const pushed = waiting.length >= SPACE ? finishOrder(visitor, waiting[0]!.id) : undefined
  const order = { id: ++shop.last, good: findGood(goodId)!, isReady: false }

  shop.orders.set(order.id, order)
  shop.orders.delete(order.id - KEPT)

  return { order, pushed }
}

export function finishOrder(visitor: string, id: number): Order | undefined {
  const order = findOrder(visitor, id)

  if (!order || order.isReady) return undefined

  order.isReady = true

  return order
}

function openShop(visitor: string): Shop {
  const shop = shops.get(visitor) ?? { last: 0, orders: new Map() }

  // Again at the end, because this person used it now.
  shops.delete(visitor)
  shops.set(visitor, shop)

  if (shops.size > MOST_SHOPS) shops.delete(shops.keys().next().value!)

  return shop
}
