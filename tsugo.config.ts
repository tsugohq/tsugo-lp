import { defineConfig } from '@tsugo/core'
import { docs } from '@tsugo/plugins/docs'
import { openapi } from '@tsugo/plugins/openapi'
import { tailwind } from '@tsugo/plugins/tailwind'
import { turbo } from '@tsugo/plugins/turbo'

export default defineConfig({
  name: 'tsugo',
  url: 'https://tsugo.dev',
  output: 'server',
  csp: true,

  // Cloudflare is in front of the server.
  ipHeader: 'cf-connecting-ip',

  pwa: {
    description: 'The web framework for TypeScript and Go.',
    background: '#ffce3d',
    statusBar: 'black-translucent',
  },

  plugins: [
    turbo(),
    tailwind(),

    docs({
      align: 'left',
      layout: 'app/docs/layout.tsx',
      template: 'sidebar',
      brand: { name: 'tsugo', logo: '/logo.svg', logoDark: '/logo-dark.svg', version: 'v0.31' },
      action: { title: 'GitHub', href: 'https://github.com/tsugohq/tsugo' },
      edit: 'https://github.com/tsugohq/tsugo-lp/edit/main',
      filter: true,
    }),

    openapi({
      path: '/docs/api',
      page: { icon: 'webhook', order: 7, section: 'Look up', badge: 'Example' },
      languages: ['javascript', 'go', 'python', 'ruby', 'rust', 'php'],
    }),
  ],
})
