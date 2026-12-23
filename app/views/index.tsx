import type { ReactNode } from 'react'

import { Code } from '@/components/code'
import CopyCommand from '@/components/copy.client'
import Counter from '@/components/counter.client'
import FilesDemo from '@/components/files.client'
import { Footer } from '@/components/footer'
import Header from '@/components/header.client'
import Joint from '@/components/joint.client'
import { Seo } from '@/components/seo'
import ShowIslands from '@/components/show_islands.client'
import { INSTALL, SITE } from '@/lib/site'

const PROMISES = [
  { title: 'One set of rules', text: 'The hooks that protect your pages also protect the Go files.' },
  { title: 'Only valid data', text: 'tsugo checks the input before your function runs, in both languages.' },
  { title: 'Go is optional', text: 'An app with no .go files does not need Go on the computer.' },
]

const ISLAND = `// app/components/counter.client.tsx
export default function Counter({ start }) {
  const [count, setCount] = useState(start)

  return (
    <button onClick={() => setCount(count + 1)}>
      {\`Clicks: \${count}\`}
    </button>
  )
}`

const OUTPUTS = [
  {
    code: `output: 'static'`,
    title: 'A folder of files',
    text: 'For Cloudflare, or any server of files. The sitemap, robots.txt and the 404 page are included.',
    files: ['out/index.html', 'out/docs/install.html', 'out/404.html', 'out/sitemap.xml'],
  },
  {
    code: `output: 'server'`,
    title: 'One executable',
    text: 'For a small Docker image with no node_modules. Our example, with Postgres and Go, uses 29 MB of memory.',
    files: ['out/server', 'out/actions', 'out/public/'],
  },
]

const INCLUDED = [
  { title: 'Documentation', text: 'Markdown files become a site with a menu, four themes and a search.', href: '/docs/guides/documentation' },
  { title: 'Hot reload', text: 'Each change shows at once. The state and the scroll stay.', href: '/docs/reference/commands#hot-reload' },
  { title: 'Installed app', text: 'Add one icon, and people can put the site on their phone.', href: '/docs/guides/pwa' },
  { title: 'Styles', text: 'CSS Modules work with no setup. Tailwind is one line in the config.', href: '/docs/guides/styles' },
  { title: 'Sessions', text: 'An encrypted cookie, with no table to keep.', href: '/docs/server/sessions' },
  { title: 'Hooks', text: 'Code before, after or around an area of the app.', href: '/docs/server/hooks' },
  { title: 'Dependencies', text: 'Start a database one time, and use it in all the actions.', href: '/docs/server/deps' },
  { title: 'Console', text: 'A prompt with the parts of your app ready to use.', href: '/docs/reference/commands' },
]

const STEPS = [
  { title: 'Add the packages', code: 'pnpm add @tsugo/core react react-dom\npnpm add -D @tsugo/cli typescript\npnpm add -D @types/react' },
  { title: 'Write a page', code: '// app/views/index.tsx\nexport default function HomePage() {\n  return <h1>Hello</h1>\n}' },
  { title: 'Open it', code: 'pnpm tsugo dev\n\n// http://localhost:3000' },
]

const LINK = 'inline-flex min-h-11 items-center font-bold underline decoration-2 underline-offset-4 hover:decoration-4'

function Title({ children }: { children: ReactNode }) {
  return <h2 className="max-w-[18ch] text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-balance sm:text-5xl md:text-6xl">{children}</h2>
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-quiet md:text-xl md:leading-relaxed">{children}</p>
}

export default function Home() {
  return (
    <>
      <Seo title="tsugo: TypeScript and Go, in one piece" description={SITE.description} path="/" />

      <Header />

      <main>
        <section className="wide pt-[calc(7rem+env(safe-area-inset-top))] pb-20 md:pt-[calc(9rem+env(safe-area-inset-top))] md:pb-28">
          <h1 className="text-[13.2vw] leading-[0.98] font-extrabold tracking-[-0.045em] sm:text-7xl md:text-[min(8.4vw,7rem)]">
            TypeScript and Go, <span className="block">in one piece.</span>
          </h1>

          <div className="mt-7 grid gap-7 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
            <p className="max-w-[52ch] text-lg leading-relaxed text-quiet md:text-xl md:leading-relaxed">
              tsugo is a web framework. Write the pages in React, and each action in TypeScript or in Go. The build
              makes a folder of files, or one executable.
            </p>

            <div className="flex min-w-0 flex-col items-start gap-2">
              <CopyCommand command={INSTALL} />

              <a href="/docs/install" className={LINK}>Read the install guide</a>
            </div>
          </div>

          <div className="mt-10 md:mt-14">
            <Joint />
          </div>

          <dl className="mt-10 grid gap-8 md:grid-cols-3 md:gap-12">
            {PROMISES.map(({ title, text }) => (
              <div key={title}>
                <dt className="text-xl font-extrabold">{title}</dt>

                <dd className="mt-1.5 max-w-[42ch] text-lg leading-relaxed text-quiet">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="routes" className="bg-soft">
          <div className="wide py-20 md:py-28">
            <Title>A file is a route</Title>

            <Lead>There is no list of routes to keep. The place of a file in the folder is its address. Choose a file.</Lead>

            <div className="mt-10 md:mt-12">
              <FilesDemo />
            </div>
          </div>
        </section>

        <section className="wide grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
          <div>
            <Title>JavaScript only where you ask for it</Title>

            <Lead>
              A page is HTML. A component in a <code className="font-mono">.client.tsx</code> file is an island: React
              runs there, and the rest of the page stays as it is.
            </Lead>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              <ShowIslands />

              <a href="/docs/guides/islands" className={LINK}>How islands work</a>
            </div>
          </div>

          <div className="min-w-0 self-center overflow-hidden rounded-xl bg-panel text-white">
            <Code text={ISLAND} className="p-5 md:p-8" />

            <div className="flex flex-wrap items-center gap-4 bg-white/8 p-5 md:px-8">
              <Counter start={3} />

              <p>This is that island. Click it.</p>
            </div>
          </div>
        </section>

        <section id="output" className="bg-soft">
          <div className="wide py-20 md:py-28">
            <Title>One line decides what you ship</Title>

            <div className="mt-10 grid gap-6 md:mt-12 lg:grid-cols-2">
              {OUTPUTS.map(({ code, title, text, files }) => (
                <div key={code} className="flex flex-col rounded-xl bg-page p-6 md:p-10">
                  <p className="font-mono text-xl font-bold sm:text-2xl">{code}</p>

                  <h3 className="mt-6 text-2xl font-extrabold tracking-tight md:text-3xl">{title}</h3>

                  <p className="mt-2 max-w-[46ch] text-lg leading-relaxed text-quiet">{text}</p>

                  <ul className="mt-6 space-y-1.5 font-mono text-[15px]">
                    {files.map(file => <li key={file}>{file}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="wide py-20 md:py-28">
          <Title>The parts that each app needs</Title>

          <ul className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2 md:mt-14 lg:grid-cols-4 lg:gap-y-12">
            {INCLUDED.map(({ title, text, href }) => (
              <li key={title}>
                <a href={href} className="inline-flex min-h-11 items-center text-xl font-extrabold underline decoration-line decoration-2 underline-offset-4 hover:decoration-current">{title}</a>

                <p className="max-w-[36ch] text-[17px] leading-relaxed text-quiet">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-ts text-ink">
          <div className="wide py-20 md:py-28">
            <Title>Your first page, in three steps</Title>

            <ol className="mt-10 grid gap-5 md:mt-12 lg:grid-cols-3">
              {STEPS.map(({ title, code }, i) => (
                <li key={title} className="flex min-w-0 flex-col rounded-xl bg-ink text-white">
                  <h3 className="p-5 pb-0 text-xl font-extrabold md:p-7 md:pb-0">{`${i + 1}. ${title}`}</h3>

                  <Code text={code} className="p-5 md:p-7" />
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-col items-start gap-x-8 gap-y-3 md:flex-row md:items-center">
              <a href="/docs/install" className="button bg-ink text-white hover:bg-white hover:text-ink">Read the install guide</a>

              <p className="text-lg">You need Bun 1.4.5 or later. Names can still change before version 1.0.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
