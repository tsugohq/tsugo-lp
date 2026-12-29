import { socket } from '@tsugo/core'

import { refuse } from '@/lib/refuse'
import { isFull, join } from '@/models/party'

/** The people on the first page: where they are, and their barks. */
export default function party() {
  if (isFull()) return refuse(503, 'The page has too many people now')

  return socket(join)
}
