import type { ReactNode } from 'react'

import { Code } from '@/components/code'
import CopyCommand from '@/components/copy.client'
import Crowd from '@/components/crowd.client'
import { DocsDrawing, IslandDrawing, PhoneDrawing } from '@/components/drawings'
import FilesDemo from '@/components/files.client'
import { Footer } from '@/components/footer'
import Header from '@/components/header.client'
import { Seo } from '@/components/seo'
import ShowIslands from '@/components/show_islands.client'
import { TemplateList } from '@/components/template_list'
import TypesDemo from '@/components/types.client'
import { INSTALL, SITE } from '@/lib/site'

const PROMISES = [
  { title: 'One set of rules', text: 'The hooks that protect your pages also protect the Go files.' },
  { title: 'Only valid data', text: 'tsugo checks the input before your function runs, in both languages.' },
  { title: 'Go is optional', text: 'An app with no .go files does not need Go on the computer.' },
]

const DRAWN = [
  {
    drawing: <IslandDrawing />,
    title: 'JavaScript only where you ask for it',
    text: 'A page is HTML. A component in a .client.tsx file is an island, and React runs only there. The button above is one.',
    href: '/docs/guides/islands',
    action: <ShowIslands />,
  },
  {
    drawing: <DocsDrawing />,
    title: 'Documentation from Markdown',
    text: 'A folder of files becomes a site with a menu, four themes, a light and a dark mode, and a search.',
    href: '/docs/guides/documentation',
  },
  {
    drawing: <PhoneDrawing />,
    title: 'An app on the phone',
    text: 'Add one icon, and people can install the site. The build makes all the sizes, the manifest and the worker.',
    href: '/docs/guides/pwa',
  },
]

const INCLUDED = [
  { title: 'Hot reload', text: 'Each change shows at once. The state and the scroll stay.', href: '/docs/reference/commands#hot-reload' },
  { title: 'Styles', text: 'CSS Modules work with no setup. Tailwind is one line in the config.', href: '/docs/guides/styles' },
  { title: 'Hooks', text: 'Code before, after or around an area of the app.', href: '/docs/server/hooks' },
  { title: 'Sessions', text: 'An encrypted cookie, with no table to keep.', href: '/docs/server/sessions' },
  { title: 'Dependencies', text: 'Start a database one time, and use it in all the actions.', href: '/docs/server/deps' },
  { title: 'Console', text: 'A prompt with the parts of your app ready to use.', href: '/docs/reference/commands' },
]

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

const STEPS = [
  { title: 'Add the packages', code: 'pnpm add @tsugo/core react react-dom\npnpm add -D @tsugo/cli typescript\npnpm add -D @types/react' },
  { title: 'Write a page', code: '// app/views/index.tsx\nexport default function HomePage() {\n  return <h1>Hello</h1>\n}' },
  { title: 'Open it', code: 'pnpm tsugo dev\n\n// http://localhost:3000' },
]

function Title({ children }: { children: ReactNode }) {
  return <h2 className="max-w-[20ch] text-4xl leading-[1.04] font-semibold tracking-[-0.03em] text-balance sm:text-5xl md:text-6xl">{children}</h2>
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-quiet md:text-xl md:leading-relaxed">{children}</p>
}

function Section({ children }: { children: ReactNode }) {
  return <section className="wide py-14 md:py-20">{children}</section>
}

export default function Home() {
  return (
    <>
      <Seo title="tsugo: the web framework for TypeScript and Go" description={SITE.description} path="/" />

      <Header />

      <main>
        <section className="wide flex flex-col items-center pt-[calc(7.5rem+env(safe-area-inset-top))] pb-16 text-center md:pt-[calc(8rem+env(safe-area-inset-top))] md:pb-24">
          <Crowd className="w-full max-w-5xl" />

          <h1 className="mt-10 max-w-[18ch] text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-6xl md:mt-12 md:text-7xl">
            The web framework for TypeScript and Go
          </h1>

          <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-balance text-quiet md:text-xl md:leading-relaxed">
            Write the pages in React, and each action in the language you want. The build makes a folder of files, or one
            executable.
          </p>

          <div className="mt-8 flex max-w-full min-w-0">
            <CopyCommand command={INSTALL} />
          </div>

          <p className="mt-4 flex flex-wrap justify-center gap-x-7">
            <a href="/docs/install" className="link">Read the install guide</a>
            <a href="/templates" className="link">See the templates</a>
          </p>
        </section>

        <Section>
          <Title>Two languages that know the same types</Title>

          <Lead>Rename the field in the Go file. Go still compiles, but tsugo knows the page that uses it, and shows you the line.</Lead>

          <div className="mt-10 md:mt-14">
            <TypesDemo />
          </div>

          <dl className="mt-8 grid gap-8 md:grid-cols-3 md:gap-12">
            {PROMISES.map(({ title, text }) => (
              <div key={title}>
                <dt className="text-xl font-semibold">{title}</dt>

                <dd className="mt-1.5 max-w-[42ch] text-lg leading-relaxed text-quiet">{text}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section>
          <Title>A file is a route</Title>

          <Lead>There is no list of routes to keep. The place of a file in the folder is its address. Choose a file.</Lead>

          <div className="mt-10 md:mt-14">
            <FilesDemo />
          </div>
        </Section>

        <Section>
          <Title>The parts that each app needs</Title>

          <ul className="mt-10 grid gap-x-6 gap-y-14 md:mt-14 lg:grid-cols-3">
            {DRAWN.map(({ drawing, title, text, href, action }) => (
              <li key={title}>
                <div className="relative h-88 overflow-hidden rounded-lg border border-line bg-panel">{drawing}</div>

                <h3 className="mt-6 text-xl font-semibold">{title}</h3>

                <p className="mt-1.5 max-w-[46ch] text-lg leading-relaxed text-quiet">{text}</p>

                <p className="mt-1 flex flex-wrap gap-x-6">
                  <a href={href} className="link">Read more</a>

                  {action}
                </p>
              </li>
            ))}
          </ul>

          <ul className="mt-14 grid gap-x-6 gap-y-8 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {INCLUDED.map(({ title, text, href }) => (
              <li key={title}>
                <a href={href} className="link text-xl">{title}</a>

                <p className="max-w-[40ch] text-lg leading-relaxed text-quiet">{text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section>
          <Title>One line decides what you ship</Title>

          <div className="mt-10 grid overflow-hidden rounded-xl border border-line bg-panel md:mt-14 lg:grid-cols-2">
            {OUTPUTS.map(({ code, title, text, files }) => (
              <div key={code} className="flex flex-col p-6 not-first:border-t not-first:border-line md:p-10 lg:not-first:border-t-0 lg:not-first:border-l">
                <p className="font-mono text-lg sm:text-xl">{code}</p>

                <h3 className="mt-6 text-2xl font-semibold tracking-tight md:text-3xl">{title}</h3>

                <p className="mt-2 max-w-[46ch] text-lg leading-relaxed text-quiet">{text}</p>

                <ul className="mt-6 space-y-1.5 font-mono text-[15px] text-quiet">
                  {files.map(file => <li key={file}>{file}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section>
          <Title>Start from a page that works</Title>

          <Lead>Each template is a complete tsugo app. Open one, copy it with one command, and put your words in it.</Lead>

          <div className="mt-10 md:mt-14">
            <TemplateList />
          </div>

          <p className="mt-8">
            <a href="/templates" className="link">Copy a template</a>
          </p>
        </Section>

        <section className="mt-10 bg-ts text-ink">
          <div className="wide py-20 md:py-28">
            <Title>Your first page, in three steps</Title>

            <ol className="mt-10 grid gap-5 md:mt-14 lg:grid-cols-3">
              {STEPS.map(({ title, code }, i) => (
                <li key={title} className="flex min-w-0 flex-col rounded-xl bg-page text-text">
                  <h3 className="p-5 pb-0 text-xl font-semibold md:p-7 md:pb-0">{`${i + 1}. ${title}`}</h3>

                  <Code text={code} className="p-5 md:p-7" />
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-col items-start gap-x-8 gap-y-3 md:flex-row md:items-center">
              <a href="/docs/install" className="button bg-page text-text hover:bg-white hover:text-ink">Read the install guide</a>

              <p className="text-lg font-medium">You need Bun 1.4.5 or later. Names can still change before version 1.0.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
