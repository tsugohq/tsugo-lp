/** Makes the logo files, the icons and the share image in public/. Run it after a change of the logo: pnpm brand */
import { WebView } from 'bun'
import { renderToStaticMarkup } from 'react-dom/server'

import { Logo, Mark } from '@/components/logo'

const BROWSER = '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser'
const INK = '#13152c'

/** The colors of the classes that app/components/logo.tsx uses. */
const LIGHT = { 'fill-beam': 'fill="#2c3be0"', 'stroke-ts': 'stroke="#ff6a2b"', text: INK }
const DARK = { ...LIGHT, 'fill-beam': 'fill="#8d99ff"', text: '#fff' }

type Colors = typeof LIGHT

function svgOf(html: string, colors: Colors) {
  return html
    .replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')
    .replace('class="fill-beam"', colors['fill-beam'])
    .replace('class="stroke-ts"', colors['stroke-ts'])
    .replace('currentColor', colors.text)
}

const logo = renderToStaticMarkup(Logo({}))
const mark = renderToStaticMarkup(Mark({}))

/** The mark on a square. "size" is the part of the square that the mark uses. */
const icon = (size: number, radius: number) => {
  const inside = svgOf(mark, DARK).replace('<svg ', `<svg x="${(1 - size) * 256}" y="${(1 - size) * 256}" width="${size * 512}" height="${size * 512}" `)

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="${radius}" fill="${INK}"/>${inside}</svg>`
}

await Bun.write('public/logo.svg', svgOf(logo, LIGHT))
await Bun.write('public/logo-dark.svg', svgOf(logo, DARK))
await Bun.write('public/icon.svg', icon(0.8, 112))

const font = await Bun.file('node_modules/@fontsource-variable/m-plus-1/files/m-plus-1-latin-wght-normal.woff2').bytes()

const share = `<!doctype html>
<style>
  @font-face { font-family: Plus; font-weight: 100 900; src: url(data:font/woff2;base64,${font.toBase64()}) }

  body { width: 1200px; height: 630px; margin: 0; overflow: hidden; background: #fff; color: ${INK}; font-family: Plus }

  h1 { margin: 0; padding: 64px 72px 0; font-size: 122px; font-weight: 800; line-height: 1; letter-spacing: -0.045em }

  .logo svg { position: absolute; bottom: 60px; left: 72px; height: 118px }

  .pieces { position: absolute; right: 0; bottom: 0; width: 640px; height: 250px }
</style>

<h1>TypeScript and Go,<br>in one piece.</h1>

<div class="logo">${svgOf(logo, LIGHT)}</div>

<svg class="pieces" viewBox="0 0 640 250">
  <path fill="#ff6a2b" d="M0 0H250V88L370 66V184L250 162V250H0Z"/>
  <path fill="#2c3be0" d="M258 0H640V250H258V172L378 194V56L258 78Z"/>
</svg>`

await picture('public/og-image.png', share, 1200, 630)
await picture('public/icon.png', icon(0.8, 0), 512, 512)
await picture('public/icon-maskable.png', icon(0.6, 0), 512, 512)

process.exit(0)

async function picture(file: string, html: string, width: number, height: number) {
  const view = new WebView({ width, height, backend: { type: 'chrome', path: BROWSER } })
  const page = html.startsWith('<svg') ? `<!doctype html><style>body{margin:0}svg{display:block}</style>${html}` : html

  await view.navigate(`data:text/html;base64,${Buffer.from(page).toString('base64')}`)
  await view.cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false })
  await view.evaluate('document.fonts.ready.then(() => 1)')

  const { data } = (await view.cdp('Page.captureScreenshot', { format: 'png' })) as { data: string }

  await Bun.write(file, Buffer.from(data, 'base64'))
}
