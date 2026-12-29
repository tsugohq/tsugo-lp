import { defineConfig } from '@tsugo/core'
import { docs } from '@tsugo/docs'
import { tailwind } from '@tsugo/tailwind'
import { turbo } from '@tsugo/turbo'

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
      brand: { name: 'tsugo', logo: '/logo.svg', logoDark: '/logo-dark.svg', version: 'v0.20' },
      action: { title: 'GitHub', href: 'https://github.com/tsugohq/tsugo' },
      edit: 'https://github.com/tsugohq/tsugo-lp/edit/main',
      filter: true,
    }),
  ],
})
