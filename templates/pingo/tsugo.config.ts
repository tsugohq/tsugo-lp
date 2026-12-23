import { defineConfig } from '@tsugo/core'
import { tailwind } from '@tsugo/tailwind'

export default defineConfig({
  name: 'Pingo',
  url: 'https://example.com',
  output: 'static',

  plugins: [tailwind()],
})
