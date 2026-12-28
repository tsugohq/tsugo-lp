import { findGood, type Good } from '@/lib/goods'

export type Order = { id: number; good: Good; isReady: boolean }

/** The counter has space for these. A new order makes the oldest one ready. */
const SPACE = 4

/** A page of an old order still opens, but the memory must not grow. */
const KEPT = 200

/** In the memory of the server, because an order of this shop is only a game. */
const orders = new Map<number, Order>()
let last = 0

const waiting = () => [...orders.values()].filter(({ isReady }) => !isReady)

export const listWaiting = waiting

export const findOrder = (id: number) => orders.get(id)

/** Gives the new order, and the one that had to leave the counter. */
export function createOrder(goodId: string): { order: Order; pushed?: Order } {
  const pushed = waiting().length >= SPACE ? finishOrder(waiting()[0]!.id) : undefined
  const order = { id: ++last, good: findGood(goodId)!, isReady: false }

  orders.set(order.id, order)
  orders.delete(order.id - KEPT)

  return { order, pushed }
}

export function finishOrder(id: number): Order | undefined {
  const order = orders.get(id)

  if (!order || order.isReady) return undefined

  order.isReady = true

  return order
}
