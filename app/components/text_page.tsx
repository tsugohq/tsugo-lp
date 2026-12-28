import type { ReactNode } from 'react'

import { Footer } from '@/components/footer'
import { SiteBar } from '@/components/site_bar'

type TextPageProps = { title: string; children: ReactNode }

/** A small page with only text, for example the terms. */
export function TextPage({ title, children }: TextPageProps) {
  return (
    <SmallPage>
      <h1 className="h2">{title}</h1>

      <div className="prose">{children}</div>
    </SmallPage>
  )
}

/** The bar and the footer of the first page, around another content. */
export function SmallPage({ children }: { children: ReactNode }) {
  return (
    <div className="lp">
      <SiteBar />

      <div className="cq">
        <main className="small wide">{children}</main>

        <Footer />
      </div>
    </div>
  )
}
