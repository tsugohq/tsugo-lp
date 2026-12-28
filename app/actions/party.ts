import { socket } from '@tsugo/core'

import { isFull, join } from '@/models/party'

/** The people on the first page: where they are, their barks and their beat. */
export default function party() {
  if (isFull()) return new Response('The page has too many people now', { status: 503 })

  return socket(join)
}
