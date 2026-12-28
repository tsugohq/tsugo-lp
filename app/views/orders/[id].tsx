import { type Load, notFound, type Page } from '@tsugo/core'

import { OneOrder } from '@/components/shop'
import { ShopPage } from '@/components/shop_page'
import { findOrder } from '@/models/order'
import { visitorOf } from '@/models/visitor'

export const seo = { title: 'Your order | tsugo', index: false }

export function load({ params, session }: Load) {
  const order = findOrder(visitorOf({ session }), Number(params.id))

  return order ? { order } : notFound()
}

export default function OrderPage({ order }: Page<typeof load>) {
  return <ShopPage><OneOrder order={order} /></ShopPage>
}
