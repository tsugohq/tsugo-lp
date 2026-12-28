/** What the people on the first page tell each other. The browser and the server use the same types. */

export const COATS = ['sesame', 'sakura', 'cream', 'red'] as const

export type Coat = (typeof COATS)[number]

export const VOICES = ['Drum', 'Wood', 'Bell', 'Bark']
export const STEPS = 8

/** "at" is the place in the page, from 0 to 1. */
export type Person = { id: number; coat: Coat; at: number }

/** Who pressed the pad. The server presses some at the start, and has the id 0. */
export type Pad = { by: number; coat: Coat }

/** The keys are the voice and the step, for example "0-4". */
export type Pads = Record<string, Pad>

export type ToServer = { type: 'at'; at: number } | { type: 'bark' } | { type: 'pad'; key: string }

export type ToBrowser =
  | { type: 'welcome'; you: number; count: number; people: Person[]; pads: Pads; barks: number }
  | { type: 'in'; person: Person; count: number }
  | { type: 'out'; id: number; count: number }
  | { type: 'moves'; moves: Array<[id: number, at: number]> }
  | { type: 'bark'; id: number; barks: number }
  | { type: 'pad'; key: string; pad: Pad | null; id: number; coat: Coat }
