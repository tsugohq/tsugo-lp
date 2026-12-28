/** The files that a person can explore on the first page. Each code is a real, short file. */
export type DemoFile = {
  file: string
  kind: 'ts' | 'go' | 'md'

  /** What answers there. An island and a hook have no address of their own. */
  method?: 'GET' | 'POST'
  address: string
  says: string
  code: string

  /** The page of the docs. */
  more: string
}

export const FILES: DemoFile[] = [
  {
    file: 'app/views/index.tsx',
    kind: 'ts',
    method: 'GET',
    address: '/',
    says: 'A page. The browser receives HTML, and no JavaScript.',
    code: `export default function Home() {
  return <h1>Hello</h1>
}`,
    more: '/docs/guides/pages',
  },
  {
    file: 'app/views/blog/[slug].tsx',
    kind: 'ts',
    method: 'GET',
    address: '/blog/hello',
    says: 'One page for each post. load gets the data on the server or in the build.',
    code: `export function load({ params }: Load) {
  return { post: findPost(params.slug) }
}

export default function Post({ post }: Page<typeof load>) {
  return <h1>{post.title}</h1>
}`,
    more: '/docs/guides/data',
  },
  {
    file: 'app/components/counter.client.tsx',
    kind: 'ts',
    address: 'The pages that import it',
    says: 'An island. React runs here, and the rest of the page is only HTML.',
    code: `export default function Counter({ start }: { start: number }) {
  const [count, setCount] = useState(start)

  return (
    <button onClick={() => setCount(count + 1)}>
      {\`Clicks: \${count}\`}
    </button>
  )
}`,
    more: '/docs/guides/islands',
  },
  {
    file: 'app/actions/contact.ts',
    kind: 'ts',
    method: 'POST',
    address: '/contact',
    says: 'An action. It runs only if the data is valid.',
    code: `export const schema = z.object({
  email: z.email(),
})

export default function contact({ input }: Action<typeof schema>) {
  return saveContact(input.email)
}`,
    more: '/docs/server/actions',
  },
  {
    file: 'app/actions/account/report.go',
    kind: 'go',
    method: 'GET',
    address: '/account/report',
    says: 'The same thing in Go. The build compiles it next to the TypeScript.',
    code: `func Report(c *tsugo.Ctx[User], in Month) (Total, error) {
	return sum(c, c.Values.User.ID, in.Month)
}`,
    more: '/docs/server/go',
  },
  {
    file: 'app/hooks/account.ts',
    kind: 'ts',
    address: '/account and all below it',
    says: 'A hook. It protects the pages and the actions of an area, also those in Go.',
    code: `import { signedIn } from '@/lib/hooks'

export const before = [{ action: signedIn }]`,
    more: '/docs/server/hooks',
  },
  {
    file: 'app/deps/db.ts',
    kind: 'ts',
    address: 'The value db, in each action',
    says: 'A connection. It starts before the first request, and stops after the last one.',
    code: `export default dep({
  start: ({ settings }) => drizzle({ connection: settings.databaseUrl }),
  stop: db => db.$client.close(),
})`,
    more: '/docs/server/deps',
  },
  {
    file: 'content/docs/install.mdx',
    kind: 'md',
    method: 'GET',
    address: '/docs/install',
    says: 'Documentation, with a menu and a search. The docs of this site are made like this.',
    code: `---
title: Install
order: 1
---

You need Bun 1.4.5 or later.`,
    more: '/docs/guides/documentation',
  },
]
