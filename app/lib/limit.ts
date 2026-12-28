/** Lets each name do something only some times in a period. It is in the memory of one server. */
export function createLimit(times: number, period: number) {
  const counts = new Map<string, number>()

  // One timer for all the names, and it does not keep the program open.
  setInterval(() => counts.clear(), period).unref()

  return (name: string) => {
    const count = (counts.get(name) ?? 0) + 1

    counts.set(name, count)

    return count <= times
  }
}
