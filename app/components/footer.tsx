import { Mark } from '@/components/logo'
import { SITE } from '@/lib/site'

const LINKS = [
  { title: 'Docs', href: '/docs' },
  { title: 'Templates', href: '/templates' },
  { title: 'GitHub', href: SITE.repository },
  { title: 'npm', href: 'https://www.npmjs.com/org/tsugo' },
  { title: 'Terms', href: '/terms' },
]

export function Footer() {
  return (
    <footer className="border-t border-line pb-[env(safe-area-inset-bottom)]">
      <div className="wide flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <p className="flex items-center gap-3 text-quiet">
          <Mark className="size-8 shrink-0" />

          tsugo is open source, with the MIT license. This site is made with it.
        </p>

        <nav className="flex flex-wrap gap-x-7" aria-label="Footer">
          {LINKS.map(({ title, href }) => (
            <a key={href} href={href} className="flex min-h-11 items-center font-medium text-quiet hover:text-text">{title}</a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
