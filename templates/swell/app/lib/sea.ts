/** The sea of one day, from 5:00 to 21:00. Put your data here. */
export const FIRST_HOUR = 5
export const LAST_HOUR = 21

export type Moment = { height: number; wind: number; says: string }

/** The waves, in meters. */
export function heightAt(hour: number) {
  return 1.15 + 0.62 * Math.sin((hour - 4.6) * 0.62) + 0.18 * Math.sin(hour * 1.3)
}

export function momentAt(hour: number): Moment {
  const height = heightAt(hour)
  const wind = Math.round(6 + Math.max(0, hour - 9) * 2.1 - Math.max(0, hour - 16) * 3.4)

  if (wind > 16) return { height, wind, says: 'Too much wind. Have lunch.' }

  if (height > 1.4) return { height, wind, says: 'Go now. This is the good hour.' }

  return { height, wind, says: height > 0.9 ? 'Good for a long board.' : 'Flat. Stay in bed.' }
}

export const BEACHES = [
  { name: 'Praia do Farol', size: '1.7 m', best: '6:40' },
  { name: 'Pedra Funda', size: '1.4 m', best: '7:15' },
  { name: 'Lagoinha', size: '0.8 m', best: '6:20' },
  { name: 'Canto Norte', size: '2.1 m', best: '6:05' },
]
