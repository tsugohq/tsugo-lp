import type { ReactNode } from 'react'

import { Code } from '@/components/code'
import CopyCommand from '@/components/copy.client'
import FilesDemo from '@/components/files.client'
import { Footer } from '@/components/footer'
import Header from '@/components/header.client'
import { Seo } from '@/components/seo'
import { INSTALL, SITE } from '@/lib/site'

const ISLAND = `// app/components/counter.client.tsx
export default function Counter() {
  const [count, setCount] = useState(0)

  return <button onClick={() => setCount(count + 1)}>{count}</button>
}`

const GO = `// app/actions/account/report.go
type ReportInput struct {
	Month string \`json:"month" validate:"len=7"\`
}

type ReportOutput struct {
	Total int \`json:"total"\`
}

func Report(c *tsugo.Ctx[User], in ReportInput) (ReportOutput, error) {
	total, err := sum(c, c.Values.User.ID, in.Month)

	return ReportOutput{Total: total}, err
}`

const CALL = `// app/components/report.client.tsx
import { call } from '@tsugo/core/call'

const report = await call('/account/report', { month })

if (report.ok) setTotal(report.data.total)`

const OUTPUTS = [
  {
    code: `output: 'static'`,
    title: 'Files for any host',
    text: 'HTML, CSS and images in one folder, with the sitemap, robots.txt and the 404 page. Put it on Cloudflare, or on any server of files.',
  },
  {
    code: `output: 'server'`,
    title: 'One executable',
    text: 'The app and its runtime in one file, for a Docker image with no node_modules. Our example, with a database and Go, uses 29 MB of memory.',
  },
]

const INCLUDED = [
  { title: 'Documentation', text: 'Two templates, four themes and a search with ⌘K, from Markdown files.', href: '/docs/guides/documentation' },
  { title: 'Tailwind or PostCSS', text: 'One line in the config. CSS Modules work without a plugin.', href: '/docs/guides/styles' },
  { title: 'Installed app', text: 'Add one icon, and people can install the site on their phone.', href: '/docs/guides/pwa' },
  { title: 'Sessions', text: 'An encrypted cookie, with no table to keep.', href: '/docs/server/sessions' },
  { title: 'Hooks', text: 'Code before, after or around an area of the app.', href: '/docs/server/hooks' },
  { title: 'Database', text: 'Start any library once, and use it in all the actions.', href: '/docs/server/deps' },
]

type SectionProps = { id?: string; title: string; className?: string; children: ReactNode }

function Section({ id, title, className = '', children }: SectionProps) {
  return (
    <section id={id} className={className}>
      <div className="wide py-16 md:py-24">
        <h2 className="max-w-[20ch] font-display text-3xl leading-tight sm:text-4xl md:text-5xl">{title}</h2>

        {children}
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <div className="landing">
      <Seo title="Tsugo: a file is a route" description={SITE.description} path="/" />

      <Header />

      <main>
        <section className="bg-kaki pt-[calc(4rem+env(safe-area-inset-top))] text-ink">
          <div className="wide pt-10 pb-10 md:pt-16 md:pb-12">
            <h1 className="font-display text-[17vw] leading-[0.95] md:text-[min(9.6vw,7.8rem)] md:whitespace-nowrap tracking-[-0.03em]">A file is a route.</h1>

            <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-2 md:items-end">
              <p className="max-w-[46ch] text-lg leading-relaxed md:text-xl">
                Tsugo is a web framework for TypeScript, with Go where you want it. The same folders make a static
                site, or an app with a server.
              </p>

              <div className="flex min-w-0 flex-col items-start gap-4 md:items-end">
                <CopyCommand command={INSTALL} />

                <a href="/docs/install" className="flex min-h-11 items-center font-bold underline decoration-2 underline-offset-4 hover:decoration-4">Read the install guide</a>
              </div>
            </div>
          </div>
        </section>

        <div className="bg-page px-4 md:px-8">
          <div className="mx-auto -mt-px max-w-5xl bg-kaki p-3 sm:p-5 md:p-8 md:pt-0">
            <FilesDemo />
          </div>
        </div>

        <Section title="JavaScript only where you ask for it">
          <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-12">
            <div className="max-w-[55ch] space-y-4 text-lg leading-relaxed">
              <p>
                A page is HTML. A component in a file with the name <code className="font-mono text-[0.9em]">.client.tsx</code> is an
                island: React runs in that part, and the rest stays as it is.
              </p>

              <p>This page has three islands: the menu, the copy button and the list of files above.</p>

              <a href="/docs/guides/islands" className="inline-flex min-h-11 items-center font-bold text-link underline underline-offset-4">How islands work</a>
            </div>

            <div className="min-w-0 self-start bg-ink"><Code text={ISLAND} /></div>
          </div>
        </Section>

        <Section id="go" title="Go, in the next file" className="bg-indigo text-white">
          <p className="mt-6 max-w-[60ch] text-lg leading-relaxed">
            Write one heavy action in Go, and leave the others in TypeScript. The build reads the types from Go, so
            your editor knows what <code className="font-mono text-[0.9em]">report.data.total</code> is. If a type is wrong, the build stops.
          </p>

          <div className="mt-10 grid items-start gap-4 lg:grid-cols-[7fr_6fr]">
            <div className="min-w-0 bg-ink"><Code text={GO} /></div>
            <div className="min-w-0 bg-ink"><Code text={CALL} /></div>
          </div>

          <a href="/docs/server/go" className="mt-8 inline-flex min-h-11 items-center font-bold underline underline-offset-4">Write an action in Go</a>
        </Section>

        <Section id="output" title="One line decides what the build makes">
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-12">
            {OUTPUTS.map(({ code, title, text }) => (
              <div key={code}>
                <p className="bg-ink px-4 py-5 font-mono text-lg text-white sm:text-2xl">{code}</p>

                <h3 className="mt-5 text-2xl font-bold">{title}</h3>

                <p className="mt-2 max-w-[50ch] text-lg leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          <h3 className="mt-20 font-display text-2xl md:text-3xl">Pieces that are ready</h3>

          <ul className="mt-6 grid gap-x-12 md:grid-cols-2">
            {INCLUDED.map(({ title, text, href }) => (
              <li key={href} className="border-t-2 border-text py-5">
                <a href={href} className="inline-flex min-h-11 items-center text-xl font-bold text-link underline underline-offset-4">{title}</a>

                <p className="max-w-[50ch] text-lg leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Make the first page" className="bg-kaki text-ink">
          <p className="mt-6 max-w-[60ch] text-lg leading-relaxed">
            You need Bun 1.4.5 or later. Tsugo is at version 0.3: it works, and names can still change before 1.0.
          </p>

          <div className="mt-8 flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-8">
            <CopyCommand command={INSTALL} />

            <a href="/docs/install" className="flex min-h-11 items-center font-bold underline decoration-2 underline-offset-4 hover:decoration-4">Read the install guide</a>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  )
}
