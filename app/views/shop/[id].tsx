import { type Load, notFound, type Page } from '@tsugo/core'

import { OneGood } from '@/components/shop'
import { ShopPage } from '@/components/shop_page'
import { findGood } from '@/lib/goods'
import { visitorOf } from '@/models/visitor'

export const seo = { title: 'The shop | tsugo', index: false }

export function load({ params, session }: Load) {
  // The page listens to the counter of this person, who can come here first.
  visitorOf({ session })

  const good = findGood(params.id!)

  return good ? { good } : notFound()
}

export default function GoodPage({ good }: Page<typeof load>) {
  return <ShopPage><OneGood good={good} /></ShopPage>
}
