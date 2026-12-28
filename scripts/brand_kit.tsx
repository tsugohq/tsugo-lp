/** Makes the folder "brand" of the tsugo repository: pnpm brand:kit ../tsugo/brand. Its README.md is written by hand. */
import type { ReactElement } from 'react'

import { HeadPicture, ListeningDog, Paws, PeekingHead, Picture, SittingDog, SleepingDog, WalkingDog } from '@/components/dog'
import { Logo, Word } from '@/components/logo'
import { type Fur, FURS, TSUGO } from '@/lib/coats'
import { PAINTS } from '@/models/paint'
import { GUIDE_SIZE, guidePage } from '@scripts/brand_guide'
import { iconOf, openCamera, PALETTES, svgOf } from '@scripts/drawing'
import { SHARE_SIZE, sharePage } from '@scripts/share'

const folder = process.argv[2]

if (!folder) throw new Error('Give the folder: pnpm brand:kit ../tsugo/brand')

const { picture, pdf } = await openCamera()

/** The same drawing as SVG, and as PNG with this width. */
async function save(name: string, svg: string, width: number) {
  const [, , , w, h] = /viewBox="(\S+) (\S+) (\S+) (\S+)"/.exec(svg) ?? []

  await Bun.write(`${folder}/${name}.svg`, `${svg}\n`)
  await picture(`${folder}/${name}.png`, svg, { width, height: Math.round((width * Number(h)) / Number(w)) })
}

/* logo */
const logos = { logo: svgOf(<Logo />), word: svgOf(<Word />) }

for (const [name, svg] of Object.entries(logos)) {
  await save(`logo/${name}`, svg.replace('currentColor', PALETTES.yellow.ink!), 1520)
  await save(`logo/${name}-light`, svg.replace('currentColor', '#fff'), 1520)
}

/* icon and social: one of each paint */
for (const paint of PAINTS) {
  const color = PALETTES[paint].bg!

  await save(`icon/icon-${paint}`, iconOf(color, 0.8, 24), 1024)

  await picture(`${folder}/social/avatar-${paint}.png`, iconOf(color, 0.7, 0), { width: 1024, height: 1024 })
  await picture(`${folder}/social/share-${paint}.png`, sharePage(paint), SHARE_SIZE)
}

/* dog: each pose in each coat. The boxes have space for the white line. */
const posesOf = (fur: Fur): Record<string, ReactElement> => ({
  head: <HeadPicture fur={fur} />,
  happy: <HeadPicture fur={fur} mood="glad" hasTongue />,
  sad: <HeadPicture fur={fur} mood="sad" />,
  peeking: <Picture box="0 -10 400 260"><PeekingHead fur={fur} /><Paws fur={fur} /></Picture>,
  sitting: <Picture box="-12 -12 440 430"><SittingDog fur={fur} /></Picture>,
  sleeping: <Picture box="-12 0 420 270"><SleepingDog fur={fur} /></Picture>,
  walking: <Picture box="-10 -10 476 340"><WalkingDog fur={fur} /></Picture>,
})

for (const [coat, fur] of Object.entries({ tsugo: TSUGO, ...FURS })) {
  for (const [pose, element] of Object.entries(posesOf(fur))) await save(`dog/${coat}/${pose}`, svgOf(element), 1024)
}

const listening = svgOf(<Picture box="-14 -20 128 120"><ListeningDog /></Picture>)

await save('dog/tsugo/listening', listening.replaceAll('var(--pop)', PALETTES.black.pop!), 1024)

/* colors and guide */
const cssOf = (paint: keyof typeof PALETTES) => {
  const names = { page: 'bg', text: 'ink', button: 'btn', code: 'panel', section: 'one', 'section-2': 'band' }
  const lines = Object.entries(names).map(([name, key]) => `  --tsugo-${paint}-${name}: ${PALETTES[paint][key]};`)

  return lines.join('\n')
}

await Bun.write(`${folder}/colors.css`, `:root {\n${PAINTS.map(cssOf).join('\n\n')}\n}\n`)
await pdf(`${folder}/tsugo-brand.pdf`, guidePage(), GUIDE_SIZE)

process.exit(0)
