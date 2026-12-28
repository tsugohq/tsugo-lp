import { createLine } from '@/lib/line'
import { hit } from '@/lib/sound'
import { vibrate } from '@/lib/vibrate'

export const VOICES = ['Drum', 'Wood', 'Bell', 'Bark']
export const STEPS = 8

/** Each voice has a list of its steps: the type Pads in app/models/beat.go. */
type Pads = boolean[][]

type State = {
  pads?: Pads

  /** How long the server took for the last pad, in milliseconds. */
  took?: number
}

let pressedAt: number | undefined

/** The other side is app/actions/beat/index.go. */
const line = createLine<State, Pads>({
  path: '/beat',
  empty: {},

  hear({ took }, pads) {
    if (pressedAt !== undefined) took = Math.max(1, Math.round(performance.now() - pressedAt))

    pressedAt = undefined

    return { pads, took }
  },
})

export const useBeat = line.useLine

/** For the drum machine, which reads it between two steps. */
export const isOnNow = (voice: number, step: number) => line.now().pads?.[voice]?.[step] ?? false

/** The answer of the server changes the pad, in all the windows of this person. */
export function press(voice: number, step: number) {
  if (!isOnNow(voice, step)) hit(voice, step)

  vibrate('tap')

  pressedAt = performance.now()
  line.send([voice, step])
}
