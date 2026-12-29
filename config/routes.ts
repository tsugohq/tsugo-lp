import { routes } from '@tsugo/core'

export default routes(({ post, redirect }) => {
  post('/cookies', 'cookies', { maxBody: '1kb' })
  post('/orders', 'orders/create', { maxBody: '1kb' })
  post('/orders/:id/finish', 'orders/finish', { maxBody: '1kb', constraints: { id: 'number' } })

  // The old addresses of these pages.
  redirect('/docs/server/drizzle', '/docs/server/databases/drizzle')
  redirect('/docs/server/prisma', '/docs/server/databases/prisma')
  redirect('/docs/server/supabase', '/docs/server/databases/supabase')
})
