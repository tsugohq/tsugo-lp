import { useSyncExternalStore } from 'react'

import { sendBark } from '@/lib/party_line'
import { woof } from '@/lib/sound'
import { vibrate } from '@/lib/vibrate'

/** Only for this person: with 50 people, one shared number and sound would never stop. */
let barks = 0

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)

  return () => void listeners.delete(listener)
}

export const useBarks = () => useSyncExternalStore(subscribe, () => barks, () => 0)

/** The sound is here. The others only see it, on the small dog of this person. */
export function bark() {
  barks++
  woof()
  vibrate('bark')
  sendBark()

  for (const listener of listeners) listener()
}
