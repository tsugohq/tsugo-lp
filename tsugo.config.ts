import { defineConfig } from '@tsugo/core'
import { docs } from '@tsugo/docs'
import { tailwind } from '@tsugo/tailwind'
import { turbo } from '@tsugo/turbo'

export default defineConfig({
  name: 'tsugo',
  url: 'https://tsugo.dev',
  output: 'static',
  csp: true,

  pwa: {
    description: 'The web framework for TypeScript and Go.',
    color: '#000000',
    background: '#000000',
  },

  plugins: [
    turbo(),
    tailwind(),

    docs({
      template: 'sidebar',
      brand: { name: 'tsugo', logo: '/logo.svg', logoDark: '/logo-dark.svg', version: 'v0.11' },
      action: { title: 'GitHub', href: 'https://github.com/tsugohq/tsugo' },
    }),
  ],
})
