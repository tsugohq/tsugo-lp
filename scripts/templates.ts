/**
 * Builds the apps of templates/, and puts each one in the site at /templates/<name>.
 * With --pictures, it also makes their pictures in public/previews. It uses the Brave browser on a Mac.
 */
import { cp, mkdir } from 'node:fs/promises'

import { $, WebView } from 'bun'

import { TEMPLATES } from '@/lib/templates'

const BROWSER = '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser'

/** A copy of the page for the site. A search engine must not list it, because it is only an example. */
async function preview(id: string) {
  const from = `templates/${id}`

  await $`pnpm --dir ${from} build`.quiet()

  const html = await Bun.file(`${from}/out/index.html`).text()

  await Bun.write(`out/templates/${id}.html`, html.replace('<head>', '<head><meta name="robots" content="noindex">'))

  // The name of each file here has its hash, so the files of two apps cannot collide.
  await cp(`${from}/out/_tsugo`, 'out/_tsugo', { recursive: true, force: false })
}

async function picture(id: string) {
  using server = Bun.serve({ port: 0, fetch: request => fileOf(id, new URL(request.url).pathname) })

  const view = new WebView({ width: 1200, height: 900, backend: { type: 'chrome', path: BROWSER } })

  await view.navigate(server.url.href)
  await view.cdp('Emulation.setDeviceMetricsOverride', { width: 1200, height: 900, deviceScaleFactor: 1, mobile: false })
  await view.evaluate('document.fonts.ready.then(() => 1)')

  const { data } = (await view.cdp('Page.captureScreenshot', { format: 'webp', quality: 86 })) as { data: string }

  await Bun.write(`public/previews/${id}.webp`, Buffer.from(data, 'base64'))
}

function fileOf(id: string, path: string) {
  return new Response(Bun.file(`templates/${id}/out${path === '/' ? '/index.html' : path}`))
}

await mkdir('out/templates', { recursive: true })
await Promise.all(TEMPLATES.map(({ id }) => preview(id)))

if (process.argv.includes('--pictures')) {
  await mkdir('public/previews', { recursive: true })
  await Promise.all(TEMPLATES.map(({ id }) => picture(id)))
}

process.exit(0)
