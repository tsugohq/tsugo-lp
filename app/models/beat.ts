import type { Connection } from '@tsugo/core'

import { type Pads, type ToBrowser } from '@/lib/party'

/** The drum machine of one person, in all the windows that they have open. */
type Beat = { pads: Pads; windows: Set<Connection> }

/** So that the machine is not empty. */
const FIRST = ['0-0', '0-4', '1-2', '1-6', '2-0', '2-3', '2-6']

const beats = new Map<string, Beat>()

/** A new window of a person gets the pads that they already have. */
export function openBeat(visitor: string, connection: Connection): Pads {
  const beat = beats.get(visitor) ?? { pads: Object.fromEntries(FIRST.map(key => [key, true])), windows: new Set() }

  beats.set(visitor, beat)
  beat.windows.add(connection)

  return beat.pads
}

export function closeBeat(visitor: string, connection: Connection) {
  const windows = beats.get(visitor)?.windows

  windows?.delete(connection)

  if (!windows?.size) beats.delete(visitor)
}

/** Only the windows of this person hear about it. */
export function pressPad(visitor: string, key: string) {
  const beat = beats.get(visitor)

  if (!beat) return

  const isOn = !beat.pads[key]

  if (isOn) beat.pads[key] = true
  else delete beat.pads[key]

  const text = JSON.stringify({ type: 'pad', key, isOn } satisfies ToBrowser)

  for (const window of beat.windows) window.send(text)
}
