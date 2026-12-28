import type { Connection } from '@tsugo/core'
import { z } from 'zod'

import { COATS, type Pads, type Person, STEPS, type ToBrowser, type ToServer, VOICES } from '@/lib/party'

type Guest = Person & { connection: Connection }

/** Only so many dogs have space on the screen. All the others are in the number. */
const SEEN = 24

/** Milliseconds. The places and the barks go out together, so 50 people who press make one message and not 50. */
const TOGETHER = 250

/** A person who scrolls and plays stays far below this number of messages in one second. */
const MOST_MESSAGES = 30
const TOO_FAST = 4008

/** For a server with 1 GB of memory, this is still a small part of it. */
const MOST_GUESTS = 2000

const PAD = new RegExp(`^[0-${VOICES.length - 1}]-[0-${STEPS - 1}]$`)

const message = z.discriminatedUnion('type', [
  z.object({ type: z.literal('at'), at: z.number().min(0).max(1) }),
  z.object({ type: z.literal('bark') }),
  z.object({ type: z.literal('pad'), key: z.string().regex(PAD) }),
])

const guests = new Map<number, Guest>()
const moved = new Set<Guest>()
const barked = new Set<number>()

/** A first beat, so that the machine is not empty. */
const pads: Pads = Object.fromEntries(['0-0', '0-4', '1-2', '1-6', '2-0', '2-3', '2-6'].map(key => [key, { by: 0, coat: COATS[Number(key[0]) % COATS.length]! }]))

let lastId = 0

export const isFull = () => guests.size >= MOST_GUESTS

export const countGuests = () => guests.size

/** Puts a person in, and gives what their messages and their end do. */
export function join(connection: Connection) {
  const id = ++lastId
  const guest: Guest = { id, coat: COATS[id % COATS.length]!, at: 0, connection }

  let messages = 0

  const second = setInterval(() => {
    messages = 0
  }, 1000)

  send(guest, { type: 'welcome', you: id, count: guests.size + 1, people: [...guests.values()].slice(-SEEN).map(personOf), pads })
  guests.set(id, guest)
  sendAll({ type: 'in', person: personOf(guest), count: guests.size }, guest)

  return {
    message(data: unknown) {
      if (++messages > MOST_MESSAGES) return connection.close(TOO_FAST, 'Too many messages')

      const asked = read(data)

      if (asked) hear(guest, asked)
    },

    close() {
      clearInterval(second)
      guests.delete(id)
      moved.delete(guest)
      sendAll({ type: 'out', id, count: guests.size })
    },
  }
}

function hear(guest: Guest, asked: ToServer) {
  if (asked.type === 'at') return move(guest, asked.at)

  if (asked.type === 'bark') return bark(guest)

  const { key } = asked
  const { id, coat } = guest

  if (pads[key]) delete pads[key]
  else pads[key] = { by: id, coat }

  sendAll({ type: 'pad', key, pad: pads[key] ?? null, id, coat })
}

function bark({ id }: Guest) {
  if (!barked.size) setTimeout(sendBarks, TOGETHER)

  barked.add(id)
}

function sendBarks() {
  const ids = [...barked].slice(0, SEEN)

  barked.clear()
  sendAll({ type: 'barks', ids })
}

function move(guest: Guest, at: number) {
  guest.at = at

  if (!moved.size) setTimeout(sendMoves, TOGETHER)

  moved.add(guest)
}

function sendMoves() {
  const moves = [...moved].slice(0, SEEN).map(({ id, at }): [number, number] => [id, at])

  moved.clear()

  if (moves.length) sendAll({ type: 'moves', moves })
}

function read(data: unknown): ToServer | undefined {
  if (typeof data !== 'string') return undefined

  try {
    return message.safeParse(JSON.parse(data)).data
  } catch {
    return undefined
  }
}

const personOf = ({ id, coat, at }: Guest): Person => ({ id, coat, at })

const send = ({ connection }: Guest, message: ToBrowser) => connection.send(JSON.stringify(message))

function sendAll(message: ToBrowser, except?: Guest) {
  const text = JSON.stringify(message)

  for (const guest of guests.values()) if (guest !== except) guest.connection.send(text)
}
