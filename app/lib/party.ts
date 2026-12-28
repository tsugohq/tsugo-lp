/** What the people on the first page tell each other. The browser and the server use the same types. */

export const COATS = ['sesame', 'sakura', 'cream', 'red'] as const

export type Coat = (typeof COATS)[number]

/** "at" is the place in the page, from 0 to 1. */
export type Person = { id: number; coat: Coat; at: number }

export type ToServer = { type: 'at'; at: number } | { type: 'bark' }

export type ToBrowser =
  | { type: 'welcome'; you: number; count: number; people: Person[] }
  | { type: 'in'; person: Person; count: number }
  | { type: 'out'; id: number; count: number }
  | { type: 'moves'; moves: Array<[id: number, at: number]> }
  | { type: 'barks'; ids: number[] }
