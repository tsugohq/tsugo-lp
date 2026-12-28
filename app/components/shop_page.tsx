import type { ReactNode } from 'react'

import { SmallPage } from '@/components/text_page'

/** The shop as a complete page: for a person with no JavaScript, or who opened a link in a new tab. */
export function ShopPage({ children }: { children: ReactNode }) {
  return (
    <SmallPage>
      <h1 className="h2">Corner shop</h1>

      <p className="lead">On <a href="/#shop">the first page</a>, only the box below changes. Here it is a complete page.</p>

      <div className="win shop-alone">{children}</div>

      <turbo-channel name="counter" />
    </SmallPage>
  )
}
