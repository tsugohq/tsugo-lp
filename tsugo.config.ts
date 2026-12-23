import { defineConfig } from '@tsugo/core'
import { docs } from '@tsugo/docs'
import { tailwind } from '@tsugo/tailwind'

export default defineConfig({
  name: 'tsugo',
  url: 'https://tsugo.dev',
  output: 'static',

  pwa: {
    description: 'TypeScript and Go, in one piece.',
    color: { light: '#ffffff', dark: '#0e1022' },
    background: '#13152c',
  },

  plugins: [
    tailwind(),

    docs({
      brand: { name: 'tsugo', logo: '/logo.svg', logoDark: '/logo-dark.svg', version: 'v0.3' },
      action: { title: 'GitHub', href: 'https://github.com/tsugohq/tsugo' },
    }),
  ],
})
