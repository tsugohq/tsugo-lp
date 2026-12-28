import { createLine } from '@/lib/line'
import type { Person, ToBrowser, ToServer } from '@/lib/party'

/** What all the islands of the first page know about the other people. */
type State = {
  isOpen: boolean
  you: number
  count: number
  people: Person[]

  /** Who barked last. Each message has a new list. */
  loud: number[]
}

/** Milliseconds. */
const BETWEEN_PLACES = 300

let place = { sent: 0, now: 0, timer: undefined as ReturnType<typeof setTimeout> | undefined }

function hear(state: State, message: ToBrowser): State {
  const { people } = state

  switch (message.type) {
    case 'welcome':
      return { isOpen: true, you: message.you, people: message.people, count: message.count, loud: [] }

    case 'in':
      return { ...state, people: [...people, message.person], count: message.count }

    case 'out':
      return { ...state, people: people.filter(({ id }) => id !== message.id), count: message.count }

    case 'moves': {
      const places = new Map(message.moves)

      return { ...state, people: people.map(one => ({ ...one, at: places.get(one.id) ?? one.at })) }
    }

    case 'barks':
      return { ...state, loud: message.ids }
  }
}

const line = createLine<State, ToBrowser>({
  path: '/party',
  empty: { isOpen: false, you: 0, count: 0, people: [], loud: [] },
  hear,
})

export const useParty = line.useLine

const send = (message: ToServer) => line.send(message)

export const sendBark = () => send({ type: 'bark' })

/** "at" is from 0 to 1. The others get the last one, a few times in a second. */
export function moveTo(at: number) {
  place.now = Number(at.toFixed(3))

  if (place.timer || !line.now().isOpen || Math.abs(place.now - place.sent) < 0.004) return

  place.timer = setTimeout(() => {
    place = { sent: place.now, now: place.now, timer: undefined }

    send({ type: 'at', at: place.now })
  }, BETWEEN_PLACES)
}
