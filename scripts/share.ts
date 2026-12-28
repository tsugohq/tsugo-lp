/** The picture that a chat or a social network shows for a link. */
import { createElement } from 'react'

import { Picture, SittingDog } from '@/components/dog'
import { Word } from '@/components/logo'
import { FONTS, PALETTES, svgOf } from '@scripts/drawing'

export const SHARE_SIZE = { width: 1200, height: 630 }

export function sharePage(paint: keyof typeof PALETTES) {
  const { bg, ink } = PALETTES[paint]
  const word = svgOf(createElement(Word))
  const dog = svgOf(createElement(Picture, { box: '-12 -12 440 412', children: createElement(SittingDog) }))

  return `<!doctype html>
<style>
  ${FONTS}

  body { position: relative; width: 1200px; height: 630px; margin: 0; overflow: hidden; background: ${bg}; color: ${ink}; font-family: Tight }

  .word { position: absolute; left: 72px; top: 64px; width: 214px }
  .dog { position: absolute; right: 20px; bottom: -14px; width: 500px }

  svg { display: block; width: 100% }

  h1 { position: absolute; left: 72px; bottom: 66px; margin: 0; font-size: 78px; font-weight: 700; line-height: .98; letter-spacing: -.05em }
</style>

<div class="word">${word}</div>

<div class="dog">${dog}</div>

<h1>The web framework<br>for TypeScript<br>and Go</h1>`
}
