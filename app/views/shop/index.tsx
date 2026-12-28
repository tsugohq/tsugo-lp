import type { Load, Page } from '@tsugo/core'

import { Goods } from '@/components/shop'
import { ShopPage } from '@/components/shop_page'
import { visitorOf } from '@/models/visitor'

export const seo = { title: 'The shop | tsugo', index: false }

export function load({ query, session }: Load) {
  // The page listens to the counter of this person, who can come here first.
  visitorOf({ session })

  return { search: query.get('q')?.trim() }
}

export default function ShelfPage({ search }: Page<typeof load>) {
  return <ShopPage><Goods search={search} /></ShopPage>
}
