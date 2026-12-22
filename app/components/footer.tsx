import { SITE } from '@/lib/site'

const LINKS = [
  { title: 'Docs', href: '/docs' },
  { title: 'GitHub', href: SITE.repository },
  { title: 'npm', href: 'https://www.npmjs.com/org/tsugo' },
  { title: 'Terms', href: '/terms' },
]

export function Footer() {
  return (
    <footer className="bg-ink pb-[env(safe-area-inset-bottom)] text-white">
      <div className="wide flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <p>
          Tsugo is open source, with the MIT license. This site is made with it.
        </p>

        <nav className="flex flex-wrap gap-x-6" aria-label="Footer">
          {LINKS.map(({ title, href }) => (
            <a key={href} href={href} className="flex min-h-11 items-center font-bold underline underline-offset-4 hover:text-kaki">{title}</a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
