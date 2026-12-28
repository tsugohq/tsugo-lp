import { useSyncExternalStore } from 'react'

type LineProps<State, Message> = {
  path: string

  /** What the page knows before the first message, and after the line closes. */
  empty: State

  /** Gives the new state. */
  hear: (state: State, message: Message) => State
}

/** Milliseconds. */
const FIRST_WAIT = 1000
const LONGEST_WAIT = 30_000

/** One WebSocket for all the islands of a page. It opens again when it closes. */
export function createLine<State, Message>({ path, empty, hear }: LineProps<State, Message>) {
  let state = empty
  let line: WebSocket | undefined
  let misses = 0
  let retry: ReturnType<typeof setTimeout> | undefined

  const listeners = new Set<() => void>()

  function change(next: State) {
    state = next

    for (const listener of listeners) listener()
  }

  function open() {
    if (line) return

    clearTimeout(retry)

    const own = new WebSocket(path)

    line = own

    own.onmessage = ({ data }) => {
      misses = 0

      change(hear(state, JSON.parse(data as string) as Message))
    }

    own.onclose = () => {
      if (line !== own) return

      line = undefined
      change(empty)

      if (listeners.size) retry = setTimeout(open, Math.min(LONGEST_WAIT, FIRST_WAIT * 2 ** misses++) * (0.5 + Math.random()))
    }
  }

  function close() {
    const own = line

    line = undefined
    state = empty

    clearTimeout(retry)
    own?.close()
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

  return {
    useLine: () => useSyncExternalStore(subscribe, () => state, () => empty),

    now: () => state,

    send(message: unknown) {
      if (line?.readyState === WebSocket.OPEN) line.send(JSON.stringify(message))
    },
  }
}
