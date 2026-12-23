/** The word "tsugo" as a drawing of small squares. Each # is one face. */
const LETTERS = [
  {
    tone: 'ts',
    top: 0,
    rows: ['.###...', '.###...', '.###...', '#######', '#######', '.###...', '.###...', '.###...', '.###...', '.######', '.######', '..#####'],
  },
  {
    tone: 'ts',
    top: 3,
    rows: ['.########', '#########', '###......', '########.', '#########', '.########', '......###', '#########', '########.'],
  },
  {
    tone: 'you',
    top: 3,
    rows: ['###...###', '###...###', '###...###', '###...###', '###...###', '###...###', '###...###', '#########', '.########'],
  },
  {
    tone: 'go',
    top: 3,
    rows: ['.########', '#########', '###...###', '###...###', '###...###', '###...###', '###...###', '#########', '.########', '......###', '#########', '########.'],
  },
  {
    tone: 'go',
    top: 3,
    rows: ['.#######.', '#########', '###...###', '###...###', '###...###', '###...###', '###...###', '#########', '.#######.'],
  },
] as const

export type Tile = { x: number; y: number; tone: (typeof LETTERS)[number]['tone'] }

function tilesOf() {
  const tiles: Tile[] = []
  let left = 0

  for (const { tone, top, rows } of LETTERS) {
    rows.forEach((row, y) => {
      for (const [x, cell] of [...row].entries()) {
        if (cell === '#') tiles.push({ x: left + x, y: top + y, tone })
      }
    })

    left += rows[0].length + 1
  }

  return { tiles, width: left - 1, height: 15 }
}

export const CROWD = tilesOf()
