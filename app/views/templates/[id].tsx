import { type Load, notFound, type Page } from '@tsugo/core'

import CopyCommand from '@/components/copy.client'
import { Mark } from '@/components/logo'
import { Seo } from '@/components/seo'
import { commandOf, TEMPLATES } from '@/lib/templates'

export function paths() {
  return TEMPLATES.map(({ id }) => ({ id }))
}

export function load({ params }: Load) {
  const template = TEMPLATES.find(({ id }) => id === params.id)

  return template ? { template } : notFound()
}

/** The template in a frame. scripts/templates.ts puts its files in public/previews. */
export default function TemplatePage({ template }: Page<typeof load>) {
  const { id, name, text } = template
  const frame = `/previews/${id}/index.html`

  return (
    <div className="flex h-dvh flex-col">
      <Seo title={`${name} | tsugo templates`} description={`${text} A template made with tsugo.`} path={`/templates/${id}`} />

      <header className="border-b border-line pt-[env(safe-area-inset-top)]">
        <div className="flex h-16 items-center gap-4 px-4 md:px-6">
          <a href="/templates" className="flex min-h-11 shrink-0 items-center gap-3 font-medium text-quiet hover:text-text">
            <Mark className="size-8" />

            <span className="max-md:sr-only">All the templates</span>
          </a>

          <h1 className="truncate text-lg font-semibold">{name}</h1>

          <div className="ml-auto flex min-w-0 items-center gap-5">
            <a href={frame} className="link shrink-0 max-md:hidden">Open the full page</a>

            <div className="min-w-0 max-lg:max-w-56 max-sm:max-w-40">
              <CopyCommand command={commandOf(template)} />
            </div>
          </div>
        </div>
      </header>

      <main className="min-h-0 grow">
        <iframe src={frame} title={`The template ${name}`} className="block size-full" />
      </main>
    </div>
  )
}
