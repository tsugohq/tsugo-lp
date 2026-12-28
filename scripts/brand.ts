/** Makes the logo files, the dogs, the icons and the share image in public/. Run it after a change of the logo: pnpm brand */
import { WebView } from 'bun'
import { createElement, type ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import { Head, HeadPicture, SittingDog } from '@/components/dog'
import { Logo, Word } from '@/components/logo'
import { FURS } from '@/lib/coats'

const BROWSER = '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser'

const YELLOW = '#ffce3d'
const INK = '#1d1822'

const svgOf = (element: ReactElement) => renderToStaticMarkup(element).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')

/** The head on yellow. "size" is the part of the square that it uses, and "corner" is the radius. */
const icon = (size: number, corner: number) => {
  const move = ((1 - size) * 100) / 2
  const head = renderToStaticMarkup(createElement(Head, { line: 3 }))

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="${corner}" fill="${YELLOW}"/><g transform="translate(${move} ${move + 1}) scale(${size})">${head}</g></svg>`
}

const logo = svgOf(createElement(Logo))
const mark = icon(0.8, 24)

await Bun.write('public/logo.svg', logo.replace('currentColor', INK))
await Bun.write('public/logo-dark.svg', logo.replace('currentColor', '#fff'))
await Bun.write('public/icon.svg', mark)

await Bun.write('public/dogs/tsugo.svg', svgOf(createElement(HeadPicture)))

for (const [name, fur] of Object.entries(FURS)) await Bun.write(`public/dogs/${name}.svg`, svgOf(createElement(HeadPicture, { fur })))

const font = await Bun.file('node_modules/@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2').bytes()

const share = `<!doctype html>
<style>
  @font-face { font-family: Tight; font-weight: 100 900; src: url(data:font/woff2;base64,${font.toBase64()}) }

  body { position: relative; width: 1200px; height: 630px; margin: 0; overflow: hidden; background: ${YELLOW}; color: ${INK}; font-family: Tight }

  .word { position: absolute; left: 72px; top: 64px; width: 214px }
  .dog { position: absolute; right: 20px; bottom: -14px; width: 500px }

  h1 { position: absolute; left: 72px; bottom: 66px; margin: 0; font-size: 78px; font-weight: 700; line-height: .98; letter-spacing: -.05em }
</style>

${svgOf(createElement(Word, { className: 'word' }))}

<svg class="dog" viewBox="-12 -12 440 412">${renderToStaticMarkup(createElement(SittingDog))}</svg>

<h1>The web framework<br>for TypeScript<br>and Go</h1>`

await picture('public/og-image.png', share, 1200, 630)
await picture('public/icon.png', mark, 512, 512)
await picture('public/icon-maskable.png', icon(0.62, 0), 512, 512)

process.exit(0)

async function picture(file: string, html: string, width: number, height: number) {
  const view = new WebView({ width, height, backend: { type: 'chrome', path: BROWSER } })
  const page = html.startsWith('<svg') ? `<!doctype html><style>body{margin:0}svg{display:block;width:100vw}</style>${html}` : html

  await view.navigate(`data:text/html;base64,${Buffer.from(page).toString('base64')}`)
  await view.cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false })
  await view.cdp('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } })
  await view.evaluate('document.fonts.ready.then(() => 1)')

  const { data } = (await view.cdp('Page.captureScreenshot', { format: 'png' })) as { data: string }

  await Bun.write(file, Buffer.from(data, 'base64'))
}
