import type { Layout, Load } from '@tsugo/core'

import '@/site.css'
import '@/styles/landing.css'

import Touch from '@/components/touch.client'
import { visitOf } from '@/models/paint'

export function load(ctx: Load) {
  return { paint: visitOf(ctx).paint }
}

/** The color is on <body>, because Turbo keeps the same <html> for all the pages. */
export default function RootLayout({ paint, children }: Layout<typeof load>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=1, user-scalable=no" />
      </head>

      <body data-paint={paint}>
        {children}

        <Touch />
      </body>
    </html>
  )
}
