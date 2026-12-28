import type { Action } from '@tsugo/core'
import { z } from 'zod'

import { PaintText } from '@/components/landing/paint_section'
import { answer, PAINTS, visitOf } from '@/models/paint'

/** "paint" is the color of the page now. Before the answer there is no cookie, so only the page knows it. */
export const schema = z.object({
  answer: z.enum(['yes', 'no']),
  paint: z.enum(PAINTS),
})

/** The person accepts or rejects the cookie of the color. */
export default function cookies({ input, ...ctx }: Action<typeof schema>) {
  answer(ctx, input.answer, input.paint)

  return (
    <>
      <turbo-stream action="remove" target="consent" />

      <turbo-stream action="replace" target="paint_text">
        <template><PaintText visit={visitOf(ctx)} /></template>
      </turbo-stream>
    </>
  )
}
