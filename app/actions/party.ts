import { type Action, socket } from '@tsugo/core'

import { isFull, join } from '@/models/party'
import { visitorOf } from '@/models/visitor'

/** The people on the first page: where they are and their barks, for all. The beat is only for the person who makes it. */
export default function party({ session }: Action) {
  if (isFull()) return new Response('The page has too many people now', { status: 503 })

  const visitor = visitorOf({ session })

  return socket(connection => join(connection, visitor))
}
