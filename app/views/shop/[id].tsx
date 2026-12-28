import { type Load, notFound, type Page } from '@tsugo/core'

import { OneGood } from '@/components/shop'
import { ShopPage } from '@/components/shop_page'
import { findGood } from '@/lib/goods'

export const seo = { title: 'The shop | tsugo', index: false }

export function load({ params }: Load) {
  const good = findGood(params.id!)

  return good ? { good } : notFound()
}

export default function GoodPage({ good }: Page<typeof load>) {
  return <ShopPage><OneGood good={good} /></ShopPage>
}
