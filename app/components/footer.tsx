import { Logo } from '@/components/logo'
import { SITE } from '@/lib/site'

const LINKS = [
  { title: 'Docs', href: '/docs' },
  { title: 'GitHub', href: SITE.repository },
  { title: 'npm', href: 'https://www.npmjs.com/org/tsugo' },
  { title: 'Terms', href: '/terms' },
]

export function Footer() {
  return (
    <footer className="on-ink bg-ink pb-[env(safe-area-inset-bottom)] text-white">
      <div className="wide py-16 md:py-20">
        <Logo className="w-full max-w-sm" />

        <div className="mt-14 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="text-white/80">tsugo is open source, with the MIT license. This site is made with it.</p>

          <nav className="flex flex-wrap gap-x-7" aria-label="Footer">
            {LINKS.map(({ title, href }) => (
              <a key={href} href={href} className="flex min-h-11 items-center font-bold underline-offset-4 hover:underline">{title}</a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
