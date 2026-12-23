import { defineConfig } from '@tsugo/core'
import { docs } from '@tsugo/docs'
import { tailwind } from '@tsugo/tailwind'

export default defineConfig({
  name: 'tsugo',
  url: 'https://tsugo.dev',
  output: 'static',

  pwa: {
    description: 'A web framework where a file is a route.',
    color: '#f08a5d',
    background: '#f08a5d',
    statusBar: 'black-translucent',
  },

  plugins: [
    tailwind(),

    docs({
      brand: { name: 'Tsugo', version: 'v0.3' },
      action: { title: 'GitHub', href: 'https://github.com/tsugohq/tsugo' },
    }),
  ],
})
