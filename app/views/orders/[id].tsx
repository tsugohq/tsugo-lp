import { type Load, notFound, type Page } from '@tsugo/core'

import { OneOrder } from '@/components/shop'
import { ShopPage } from '@/components/shop_page'
import { findOrder } from '@/models/order'

export const seo = { title: 'Your order | tsugo', index: false }

export function load({ params }: Load) {
  const order = findOrder(Number(params.id))

  return order ? { order } : notFound()
}

export default function OrderPage({ order }: Page<typeof load>) {
  return <ShopPage><OneOrder order={order} /></ShopPage>
}
