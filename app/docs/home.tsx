import { Icon } from '@tsugo/plugins/docs/icon'
import { PlaceContext } from '@tsugo/plugins/docs/pages'
import { Children, type ComponentProps, isValidElement, type ReactElement, type ReactNode, use } from 'react'

import { HeadPicture } from '@/components/dog'
import CopyText from '@/docs/copy_text.client'
import { SITE } from '@/lib/site'
import { INSTALL } from '@/lib/start'

/** What a person gives to an AI that writes code. */
const PROMPT = `Use tsugo, a web framework for TypeScript and Go.

- Read ${SITE.url}/llms.txt first. It has the list of all the pages of the documentation.
- Each page is also Markdown, at its address with .md, for example ${SITE.url}/docs/install.md.
- "${INSTALL}" installs the command. "tsugo new my-app" makes an app with a server, in TypeScript and Go, and "tsugo new my-app --static" a static site.
- Read the page of each part before you write code for it, and do not guess the names.`

export function Hero({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="home-hero">
      <h1>{title}</h1>

      {children}

      <div className="home-buttons">
        <a className="home-button home-start" href="/docs/install">Get started</a>

        <CopyText text={INSTALL} label={INSTALL} isCode />
        <CopyText text={PROMPT} label="Copy a prompt for your AI" />
      </div>
    </header>
  )
}

type ShowPartProps = { name: string; children: ReactNode }

/** One tab of <Show>: the text first, and the code last. */
export function ShowPart({ children }: ShowPartProps) {
  return children
}

/** Tabs without JavaScript. The dog looks over the edge. */
export function Show({ children }: { children: ReactNode }) {
  const parts = Children.toArray(children).filter((child): child is ReactElement<ShowPartProps> => isValidElement(child) && child.type === ShowPart)

  return (
    <div className="home-show">
      <HeadPicture className="home-dog" />

      <div className="home-panel">
        {parts.map((part, i) => <Tab key={part.props.name} id={`show-${i}`} isFirst={i === 0} part={part} />)}
      </div>
    </div>
  )
}

function Tab({ id, isFirst, part }: { id: string; isFirst: boolean; part: ReactElement<ShowPartProps> }) {
  return (
    <>
      <input type="radio" name="show" id={id} defaultChecked={isFirst} />

      <label htmlFor={id}>{part.props.name}</label>

      <div className="home-part">{part}</div>
    </>
  )
}

/** The path from an empty folder to an app, and the other things that people make. */
export function Goals({ children }: { children: ReactNode }) {
  return <div className="home-goals">{children}</div>
}

type GoalProps = { title: string; href: string; icon: ComponentProps<typeof Icon>['name']; children: ReactNode }

export function Goal({ title, href, icon, children }: GoalProps) {
  return (
    <a className="home-goal" href={href}>
      <Icon name={icon} />

      <strong>{title}</strong>

      <span>{children}</span>
    </a>
  )
}

export function BigGoal({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="home-goal home-big">
      <strong>{title}</strong>

      {children}
    </section>
  )
}

/** A list of names, with a link for each one. */
export function Works({ children }: { children: ReactNode }) {
  return <div className="home-works">{children}</div>
}

const CHANGES = '/docs/reference/changes'

/** The three last versions, from the page of the changes. */
export function News() {
  const place = use(PlaceContext)
  const page = place?.menu.flatMap(({ pages }) => pages).find(({ path }) => path === CHANGES)

  if (!page) throw new Error(`There is no page ${CHANGES}`)

  const versions = page.sections.filter(({ depth, title }) => depth === 2 && /^\d+\.\d+$/.test(title)).slice(0, 3)

  return (
    <div className="home-news">
      {versions.map(({ id, title, text }) => (
        <a key={id} href={`${CHANGES}#${id}`}>
          <strong>{title}</strong>

          <span>{text.replace(/ (?=[:,.;])/g, '')}</span>
        </a>
      ))}
    </div>
  )
}
