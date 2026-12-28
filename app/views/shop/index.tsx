import { Goods } from '@/components/shop'
import { ShopPage } from '@/components/shop_page'

export const seo = { title: 'The shop | tsugo', index: false }

export default function ShelfPage() {
  return <ShopPage><Goods /></ShopPage>
}
