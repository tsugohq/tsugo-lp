/** Tells the dog with the headphones that the drum machine plays a note. */
const listeners = new Set<() => void>()

export function onDrum(listener: () => void) {
  listeners.add(listener)

  return () => void listeners.delete(listener)
}

export function drum() {
  for (const listener of listeners) listener()
}
