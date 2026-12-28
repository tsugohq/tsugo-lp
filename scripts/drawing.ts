/** What the two brand scripts use: the drawings as SVG, and a browser that makes pictures of them. */
import { WebView } from 'bun'
import { createElement, type ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import { Head } from '@/components/dog'
import { type Paint, PAINTS } from '@/models/paint'

const BROWSER = '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser'

type Palette = Record<string, string>

/** The colors of the site, from its CSS. So there is only one list. */
export const PALETTES = await readPalettes()

async function readPalettes() {
  const css = await Bun.file('app/styles/landing.css').text()

  const paletteOf = (paint: Paint): Palette => {
    const [, rules] = new RegExp(`\\[data-paint='${paint}'\\] \\{([^}]*)\\}`).exec(css) ?? []

    if (!rules) throw new Error(`landing.css has no colors for ${paint}`)

    return Object.fromEntries([...rules.matchAll(/--([\w-]+): (#\w+);/g)].map(([, name, color]) => [name!, color!]))
  }

  return Object.fromEntries(PAINTS.map(paint => [paint, paletteOf(paint)])) as Record<Paint, Palette>
}

/** A file has no script and no CSS of the site, so the names for the movements go away. */
export const svgOf = (element: ReactElement) =>
  renderToStaticMarkup(element)
    .replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')
    .replace(/ (class|style)="[^"]*"/g, '')

/** The head on a color. "size" is the part of the square that it uses, and "corner" is the radius. */
export function iconOf(color: string, size: number, corner: number) {
  const move = ((1 - size) * 100) / 2
  const head = renderToStaticMarkup(createElement(Head, { line: 3 })).replace(/ class="[^"]*"/g, '')

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="${corner}" fill="${color}"/><g transform="translate(${move} ${move + 1}) scale(${size})">${head}</g></svg>`
}

const fontOf = async (family: string, file: string) => {
  const font = await Bun.file(`node_modules/@fontsource-variable/${file}-latin-wght-normal.woff2`).bytes()

  return `@font-face { font-family: ${family}; font-weight: 100 900; src: url(data:font/woff2;base64,${font.toBase64()}) }`
}

/** The two fonts of the site, as "Tight" and "Mono". */
export const FONTS = [
  await fontOf('Tight', 'inter-tight/files/inter-tight'),
  await fontOf('Mono', 'jetbrains-mono/files/jetbrains-mono'),
].join('\n')

type Size = { width: number; height: number }

/** Opens the browser one time for all the files. */
export async function openCamera() {
  const view = new WebView({ width: 1200, height: 800, backend: { type: 'chrome', path: BROWSER } })

  await view.navigate('about:blank')

  async function show(html: string, { width, height }: Size) {
    const page = html.startsWith('<svg') ? `<!doctype html><style>body{margin:0}svg{display:block;width:100vw}</style>${html}` : html

    await view.cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false })
    await view.navigate(`data:text/html;charset=utf-8;base64,${Buffer.from(page).toString('base64')}`)
    await view.evaluate('document.fonts.ready.then(() => 1)')
  }

  async function picture(file: string, html: string, size: Size) {
    await show(html, size)
    await view.cdp('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } })

    const { data } = (await view.cdp('Page.captureScreenshot', { format: 'png' })) as { data: string }

    await Bun.write(file, Buffer.from(data, 'base64'))
  }

  /** Each page of the file has this size. */
  async function pdf(file: string, html: string, size: Size) {
    await show(html, size)

    const { data } = (await view.cdp('Page.printToPDF', {
      printBackground: true,
      preferCSSPageSize: true,
      marginTop: 0,
      marginBottom: 0,
      marginLeft: 0,
      marginRight: 0,
    })) as { data: string }

    await Bun.write(file, Buffer.from(data, 'base64'))
  }

  return { picture, pdf }
}
