/** Makes the logo files, the icons and the share image in public/. Run it after a change of the logo: pnpm brand */
import { WebView } from 'bun'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import Crowd from '@/components/crowd.client'
import { Face, Logo, Mark } from '@/components/logo'

const BROWSER = '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser'

const svgOf = (html: string) => html.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')

const logo = svgOf(renderToStaticMarkup(Logo({})))
const mark = svgOf(renderToStaticMarkup(Mark({})))

/** The mark on a full square, for the systems that cut the corners. "size" is the part that ツ uses. */
const square = (size: number) => {
  const move = ((1 - size) * 100) / 2

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" stroke="#fff"><rect width="100" height="100" fill="#ff5a36" stroke="none"/><g transform="translate(${move} ${move}) scale(${size})">${renderToStaticMarkup(Face())}</g></svg>`
}

await Bun.write('public/logo.svg', logo.replace('currentColor', '#17171c'))
await Bun.write('public/logo-dark.svg', logo.replace('currentColor', '#fff'))
await Bun.write('public/icon.svg', mark)

const font = await Bun.file('node_modules/@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2').bytes()
const crowd = renderToStaticMarkup(createElement(Crowd))

const share = `<!doctype html>
<style>
  @font-face { font-family: Tight; font-weight: 100 900; src: url(data:font/woff2;base64,${font.toBase64()}) }

  body { width: 1200px; height: 630px; margin: 0; overflow: hidden; background: #000; color: #fff; font-family: Tight; text-align: center }

  .crowd { display: block; width: 930px; margin: 66px auto 0 }

  .crowd-ts { fill: #ff5a36; stroke: #fff }
  .crowd-go { fill: #2f6bff; stroke: #fff }
  .crowd-you { fill: #fff; stroke: #17171c }
  .crowd-tile use:first-child { stroke: #000; stroke-width: .05 }

  h1 { margin: 52px 0 0; font-size: 74px; font-weight: 600; line-height: 1; letter-spacing: -0.035em }
</style>

${crowd}

<h1>The web framework<br>for TypeScript and Go</h1>`

await picture('public/og-image.png', share, 1200, 630)
await picture('public/icon.png', mark, 512, 512)
await picture('public/icon-maskable.png', square(0.8), 512, 512)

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
