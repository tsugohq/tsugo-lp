import type { ReactNode } from 'react'

import { Footer } from '@/components/footer'
import Header from '@/components/header.client'

/** A small page with only text, for example the terms. */
export function TextPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <Header />

      <main className="flex min-h-svh flex-col">
        <div className="bg-kaki pt-[calc(4rem+env(safe-area-inset-top))] text-ink">
          <h1 className="wide py-12 font-display text-4xl leading-tight sm:text-5xl">{title}</h1>
        </div>

        <div className="wide prose grow py-12">{children}</div>
      </main>

      <Footer />
    </>
  )
}
