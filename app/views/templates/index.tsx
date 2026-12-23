import { Footer } from '@/components/footer'
import Header from '@/components/header.client'
import { Seo } from '@/components/seo'
import { TemplateList } from '@/components/template_list'
import { SITE } from '@/lib/site'

export default function TemplatesPage() {
  return (
    <>
      <Seo title="Templates | tsugo" description="Landing pages made with tsugo. Open one, copy it with one command, and change it." path="/templates" />

      <Header />

      <main className="wide pt-[calc(8rem+env(safe-area-inset-top))] pb-24 md:pt-[calc(10rem+env(safe-area-inset-top))] md:pb-32">
        <h1 className="max-w-[16ch] text-5xl leading-none font-semibold tracking-[-0.035em] text-balance md:text-7xl">Start from a page that works</h1>

        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-quiet md:text-xl md:leading-relaxed">
          Each template is a complete tsugo app, and the names in it are not real companies. Open one, copy it with its
          command, and put your words in it.
        </p>

        <div className="mt-14 md:mt-20">
          <TemplateList hasCommand />
        </div>

        <p className="mt-16 max-w-[60ch] text-lg leading-relaxed text-quiet">
          Then run <code className="font-mono text-base text-text">pnpm install</code> and{' '}
          <code className="font-mono text-base text-text">pnpm dev</code> in the new folder. All the code is{' '}
          <a href={`${SITE.repository}-lp/tree/main/templates`} className="text-text underline underline-offset-4">on GitHub</a>, with the MIT license.
        </p>
      </main>

      <Footer />
    </>
  )
}
