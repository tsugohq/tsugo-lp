import type { Load, Page } from '@tsugo/core'

import { Consent } from '@/components/consent'
import { Footer } from '@/components/footer'
import Install from '@/components/install.client'
import { Beat } from '@/components/landing/beat'
import { Bill } from '@/components/landing/bill'
import { End } from '@/components/landing/end'
import GoTop from '@/components/landing/go_top.client'
import { Hero } from '@/components/landing/hero'
import { PaintSection } from '@/components/landing/paint_section'
import Rail from '@/components/landing/rail.client'
import Scroll from '@/components/landing/scroll.client'
import { Ship } from '@/components/landing/ship'
import { ShopSection } from '@/components/landing/shop_section'
import { Types } from '@/components/landing/types'
import { Seo } from '@/components/seo'
import { SiteBar } from '@/components/site_bar'
import { SITE } from '@/lib/site'
import { listWaiting } from '@/models/order'
import { visitOf } from '@/models/paint'
import { visitorOf } from '@/models/visitor'

export function load(ctx: Load) {
  return { visit: visitOf(ctx), orders: listWaiting(visitorOf(ctx)) }
}

export default function HomePage({ visit, orders }: Page<typeof load>) {
  return (
    <div className="lp">
      <Seo title="tsugo, the web framework for TypeScript and Go" description={SITE.description} path="/" />

      <SiteBar isLive />

      <div className="cq">
        <main>
          <Hero />
          <Types />
          <ShopSection orders={orders} />
          <Beat />
          <PaintSection visit={visit} />
          <Ship />
          <Bill />
          <End />
        </main>

        <Footer />
      </div>

      <Rail />
      <GoTop />

      {!visit.answer && <Consent paint={visit.paint} />}

      <Install />
      <Scroll />
    </div>
  )
}
