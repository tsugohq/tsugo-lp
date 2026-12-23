import type { Layout } from '@tsugo/core'

import '@/site.css'

export default function RootLayout({ children }: Layout) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </head>

      <body className="bg-page font-sans tracking-[0.005em] text-text">{children}</body>
    </html>
  )
}
