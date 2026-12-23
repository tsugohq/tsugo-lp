/** The files of the demo on the first screen. Each code is a real, short file. */
export type DemoFile = {
  file: string
  kind: 'ts' | 'go' | 'md'

  /** What answers there. An island and a hook have no address of their own. */
  method?: 'GET' | 'POST'
  address: string
  says: string
  code: string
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
  },
  {
    file: 'app/actions/account/report.go',
    kind: 'go',
    method: 'POST',
    address: '/account/report',
    says: 'The same thing in Go. The build compiles it next to the TypeScript.',
    code: `func Report(c *tsugo.Ctx[User], in Month) (Total, error) {
	return sum(c, c.Values.User.ID, in.Month)
}`,
  },
  {
    file: 'app/hooks/account.ts',
    kind: 'ts',
    address: '/account and all below it',
    says: 'A hook. It protects the pages and the actions of an area, also those in Go.',
    code: `import { signedIn } from '@/lib/hooks'

export const before = [signedIn]`,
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
  },
]
