/** Makes public/og-image.png, the image of a shared link. Run it after a change of the title: pnpm og */
import { WebView } from 'bun'

const BROWSER = '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser'

const font = await Bun.file('node_modules/@fontsource/dela-gothic-one/files/dela-gothic-one-latin-400-normal.woff2').bytes()

const page = `<!doctype html>
<style>
  @font-face { font-family: Dela; src: url(data:font/woff2;base64,${font.toBase64()}) }

  body { width: 1200px; height: 630px; margin: 0; background: #f08a5d; color: #1c1917; font-family: Dela }

  h1 { margin: 0; padding: 72px 72px 0; font-size: 148px; font-weight: 400; line-height: 0.98; letter-spacing: -0.03em }

  p { position: absolute; bottom: 64px; left: 72px; margin: 0; font-size: 52px }

  svg { position: absolute; right: 72px; bottom: 64px; width: 210px }
</style>

<h1>A file<br>is a route.</h1>
<p>Tsugo</p>

<svg viewBox="112 112 288 288">
  <path fill="#1c1917" d="M112 112h288v88h-88v72h-112v-72h-88z"/>
  <path fill="#fff" d="M112 224h64v72h160v-72h64v176H112z"/>
</svg>`

const view = new WebView({ width: 1200, height: 630, backend: { type: 'chrome', path: BROWSER } })

await view.navigate(`data:text/html;base64,${Buffer.from(page).toString('base64')}`)
await view.cdp('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false })
await view.evaluate('document.fonts.ready.then(() => 1)')

const { data } = (await view.cdp('Page.captureScreenshot', { format: 'png' })) as { data: string }

await Bun.write('public/og-image.png', Buffer.from(data, 'base64'))

process.exit(0)
