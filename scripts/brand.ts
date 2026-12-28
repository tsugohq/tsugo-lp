/** Makes the logo files, the dogs, the icons and the share image in public/. Run it after a change of the logo: pnpm brand */
import { createElement } from 'react'

import { HeadPicture } from '@/components/dog'
import { Logo } from '@/components/logo'
import { FURS } from '@/lib/coats'
import { iconOf, openCamera, PALETTES, svgOf } from '@scripts/drawing'
import { SHARE_SIZE, sharePage } from '@scripts/share'

const { bg, ink } = PALETTES.yellow

const logo = svgOf(createElement(Logo))
const mark = iconOf(bg!, 0.8, 24)

await Bun.write('public/logo.svg', logo.replace('currentColor', ink!))
await Bun.write('public/logo-dark.svg', logo.replace('currentColor', '#fff'))
await Bun.write('public/icon.svg', mark)

await Bun.write('public/dogs/tsugo.svg', svgOf(createElement(HeadPicture)))

for (const [name, fur] of Object.entries(FURS)) await Bun.write(`public/dogs/${name}.svg`, svgOf(createElement(HeadPicture, { fur })))

const { picture } = await openCamera()
const square = { width: 512, height: 512 }

await picture('public/og-image.png', sharePage('yellow'), SHARE_SIZE)
await picture('public/icon.png', mark, square)
await picture('public/icon-maskable.png', iconOf(bg!, 0.62, 0), square)

process.exit(0)
