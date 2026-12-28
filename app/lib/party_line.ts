import { useSyncExternalStore } from 'react'

import type { Coat, Pads, Person, ToBrowser, ToServer } from '@/lib/party'
import { hit, woof } from '@/lib/sound'

/** What all the islands of the first page know about the other people. */
type State = {
  isOpen: boolean
  you: number
  count: number
  people: Person[]
  pads: Pads
  barks: number

  /** Who barked last. The number of barks says if it is a new one. */
  barker: number
  last?: { id: number; coat: Coat; isOn: boolean }
}

const EMPTY: State = { isOpen: false, you: 0, count: 0, people: [], pads: {}, barks: 0, barker: 0 }

/** Milliseconds. */
const FIRST_WAIT = 1000
const LONGEST_WAIT = 30_000
const BETWEEN_PLACES = 300

let state = EMPTY
let line: WebSocket | undefined
let misses = 0
let retry: ReturnType<typeof setTimeout> | undefined
let place = { sent: 0, now: 0, timer: undefined as ReturnType<typeof setTimeout> | undefined }

const listeners = new Set<() => void>()

function change(values: Partial<State>) {
  state = { ...state, ...values }

  for (const listener of listeners) listener()
}

/** The first island that listens opens the line, and the last one closes it. */
function subscribe(listener: () => void) {
  if (!listeners.size) open()

  listeners.add(listener)

  return () => {
    listeners.delete(listener)

    // Turbo can put the next page in at this moment.
    setTimeout(() => !listeners.size && close())
  }
}

export const useParty = () => useSyncExternalStore(subscribe, () => state, () => EMPTY)

function open() {
  if (line) return

  clearTimeout(retry)

  const own = new WebSocket('/party')

  line = own

  own.onmessage = ({ data }) => {
    misses = 0

    hear(JSON.parse(data as string) as ToBrowser)
  }

  own.onclose = () => {
    if (line !== own) return

    line = undefined
    change(EMPTY)

    if (listeners.size) retry = setTimeout(open, Math.min(LONGEST_WAIT, FIRST_WAIT * 2 ** misses++) * (0.5 + Math.random()))
  }
}

function close() {
  const own = line

  line = undefined
  state = EMPTY

  clearTimeout(retry)
  own?.close()
}

function hear(message: ToBrowser) {
  const { people, you } = state

  if (message.type === 'welcome') {
    const { count, pads, barks } = message

    change({ isOpen: true, you: message.you, people: message.people, count, pads, barks, barker: 0, last: undefined })
  }

  if (message.type === 'in') change({ people: [...people, message.person], count: message.count })

  if (message.type === 'out') change({ people: people.filter(({ id }) => id !== message.id), count: message.count })

  if (message.type === 'moves') {
    const places = new Map(message.moves)

    change({ people: people.map(one => ({ ...one, at: places.get(one.id) ?? one.at })) })
  }

  if (message.type === 'bark') {
    change({ barks: message.barks, barker: message.id })

    if (message.id !== you) woof()
  }

  if (message.type === 'pad') {
    const { key, pad, id, coat } = message
    const pads = { ...state.pads }

    if (pad) pads[key] = pad
    else delete pads[key]

    change({ pads, last: { id, coat, isOn: Boolean(pad) } })
  }
}

function send(message: ToServer) {
  if (line?.readyState === WebSocket.OPEN) line.send(JSON.stringify(message))
}

export function bark() {
  woof()
  send({ type: 'bark' })
}

/** The answer of the server changes the pad, for this person too. */
export function press(voice: number, step: number) {
  const key = `${voice}-${step}`

  if (!state.pads[key]) hit(voice, step)

  send({ type: 'pad', key })
}

/** "at" is from 0 to 1. The others get the last one, a few times in a second. */
export function moveTo(at: number) {
  place.now = Number(at.toFixed(3))

  if (place.timer || !state.isOpen || Math.abs(place.now - place.sent) < 0.004) return

  place.timer = setTimeout(() => {
    place = { sent: place.now, now: place.now, timer: undefined }

    send({ type: 'at', at: place.now })
  }, BETWEEN_PLACES)
}

/** For the drum machine, which reads it between two steps. */
export const padsNow = () => state.pads
