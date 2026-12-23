export const SITE = {
  name: 'tsugo',
  url: 'https://tsugo.dev',
  description: 'tsugo is a web framework with pages in React, and actions in TypeScript or Go. It makes a folder of static files, or one executable.',
  repository: 'https://github.com/tsugohq/tsugo',
}

export const LINKS = [
  { title: 'Docs', href: '/docs' },
  { title: 'Routes', href: '/#routes' },
  { title: 'Output', href: '/#output' },
  { title: 'GitHub', href: SITE.repository },
]

export const INSTALL = 'pnpm add @tsugo/core @tsugo/cli react react-dom'
