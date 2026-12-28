import { routes } from '@tsugo/core'

export default routes(({ post }) => {
  post('/cookies', 'cookies', { maxBody: '1kb' })
  post('/orders', 'orders/create', { maxBody: '1kb' })
  post('/orders/:id/finish', 'orders/finish', { maxBody: '1kb', constraints: { id: 'number' } })
})
