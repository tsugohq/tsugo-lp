import type { Load, Page } from '@tsugo/core'

import { Goods } from '@/components/shop'
import { ShopPage } from '@/components/shop_page'

export const seo = { title: 'The shop | tsugo', index: false }

export function load({ query }: Load) {
  return { search: query.get('q')?.trim() }
}

export default function ShelfPage({ search }: Page<typeof load>) {
  return <ShopPage><Goods search={search} /></ShopPage>
}
