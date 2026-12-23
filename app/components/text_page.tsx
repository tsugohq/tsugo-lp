import type { ReactNode } from 'react'

import { Footer } from '@/components/footer'
import Header from '@/components/header.client'

/** A small page with only text, for example the terms. */
export function TextPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <Header />

      <main className="flex min-h-svh flex-col">
        <div className="pt-[calc(4.5rem+env(safe-area-inset-top))]">
          <h1 className="wide pt-14 text-4xl leading-tight font-extrabold tracking-[-0.03em] sm:text-6xl">{title}</h1>
        </div>

        <div className="wide prose grow pt-8 pb-24">{children}</div>
      </main>

      <Footer />
    </>
  )
}
