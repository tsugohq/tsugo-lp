import { routes } from '@tsugo/core'

const MOVED = {
  authentication: ['clowk'],
  databases: ['drizzle', 'prisma', 'supabase'],
  languages: ['go'],
  operations: ['errors'],
  protocols: ['http', 'api', 'websockets'],
  security: ['sessions', 'cookies'],
  workers: ['bullmq'],
}

export default routes(({ post, redirect }) => {
  post('/cookies', 'cookies', { maxBody: '1kb' })
  post('/orders', 'orders/create', { maxBody: '1kb' })
  post('/orders/:id/finish', 'orders/finish', { maxBody: '1kb', constraints: { id: 'number' } })

  // The old addresses of the documentation.
  for (const [folder, pages] of Object.entries(MOVED)) {
    for (const page of pages) redirect(`/docs/server/${page}`, `/docs/server/${folder}/${page}`)
  }

  redirect('/docs/server/authentication/auth0', '/docs/server/openid-connect/auth0')
  redirect('/docs/server/operations/deploy', '/docs/server/deploy')
  redirect('/docs/guides/documentation', '/docs/documentation')
})
