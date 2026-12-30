import { HeadPicture } from '@/components/dog'
import { Word } from '@/components/logo'
import { Version } from '@/components/version'
import { SITE } from '@/lib/site'
import { cliVersion } from '@/models/version'

const COLUMNS = [
  {
    title: 'Features',
    links: [
      { title: 'Actions in Go', href: '/docs/server/languages/go' },
      { title: 'WebSockets', href: '/docs/server/protocols/websockets' },
      { title: 'Live updates', href: '/docs/turbo/live' },
      { title: 'Encrypted cookies', href: '/docs/server/security/cookies' },
      { title: 'REST API', href: '/docs/server/protocols/api' },
      { title: 'Islands', href: '/docs/guides/islands' },
      { title: 'Tests', href: '/docs/guides/testing' },
    ],
  },
  {
    title: 'Plugins',
    links: [
      { title: 'Turbo', href: '/docs/turbo' },
      { title: 'Documentation sites', href: '/docs/documentation' },
      { title: 'Push notifications', href: '/docs/guides/push-notifications' },
      { title: 'Translations', href: '/docs/guides/translations' },
      { title: 'Jobs and cron', href: '/docs/server/workers/anway' },
      { title: 'Tailwind CSS', href: '/docs/guides/styles#tailwind' },
      { title: 'All the plugins', href: '/docs/guides/plugins' },
    ],
  },
  {
    title: 'Project',
    links: [
      { title: 'Documentation', href: '/docs' },
      { title: 'Install', href: '/docs/install' },
      { title: 'Changes', href: '/docs/reference/changes' },
      { title: 'GitHub', href: SITE.repository },
      { title: 'npm', href: 'https://www.npmjs.com/org/tsugo' },
      { title: 'The code of this site', href: `${SITE.repository}-lp` },
    ],
  },
]

export function Footer() {
  return (
    <footer className="foot">
      <div className="wide">
        <div className="foot-top">
          <div className="foot-brand">
            <a href="/" className="foot-word" aria-label="tsugo, the first page">
              <HeadPicture />

              <Word />
            </a>

            <p>A web framework with pages in React, and actions in TypeScript or Go. It is open source, and this site is made with it.</p>
          </div>

          {COLUMNS.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2>{title}</h2>

              <ul>
                {links.map(({ title, href }) => <li key={href}><a href={href}>{title}</a></li>)}
              </ul>
            </nav>
          ))}
        </div>

        <div className="foot-end">
          <p>
            © 2026 tsugo. <a href={`${SITE.repository}/blob/main/LICENSE`}>MIT license</a>

            <Version version={cliVersion()} className="foot-version" />
          </p>

          <nav aria-label="Legal">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
