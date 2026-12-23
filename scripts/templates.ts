/**
 * Builds the apps of templates/, and puts each one in public/previews/<name>, for the page /templates/<name>.
 * With --pictures, it also makes their pictures. It uses the Brave browser on a Mac.
 */
import { rm } from 'node:fs/promises'

import { $, Glob, WebView } from 'bun'

import { TEMPLATES } from '@/lib/templates'

const BROWSER = '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser'
const TEXT = /\.(html|css|js)$/

/** An app is made for the start of a domain. Here it is in a folder, so its addresses change. */
async function preview(id: string) {
  const from = `templates/${id}`
  const to = `public/previews/${id}`

  await $`pnpm --dir ${from} build`.quiet()
  await rm(to, { recursive: true, force: true })

  for (const name of ['index.html', ...new Glob('_tsugo/**').scanSync(`${from}/out`)]) {
    const file = Bun.file(`${from}/out/${name}`)

    await Bun.write(`${to}/${name}`, TEXT.test(name) ? inFolder(id, await file.text()) : file)
  }
}

/** A search engine must not list the page, because it is only an example. */
function inFolder(id: string, text: string) {
  return text.replaceAll('/_tsugo/', `/previews/${id}/_tsugo/`).replace('<head>', '<head><meta name="robots" content="noindex">')
}

async function picture(id: string) {
  using server = Bun.serve({ port: 0, fetch: request => new Response(Bun.file(`public${new URL(request.url).pathname}`)) })

  const view = new WebView({ width: 1200, height: 900, backend: { type: 'chrome', path: BROWSER } })

  await view.navigate(`${server.url.href}previews/${id}/index.html`)
  await view.cdp('Emulation.setDeviceMetricsOverride', { width: 1200, height: 900, deviceScaleFactor: 1, mobile: false })
  await view.evaluate('document.fonts.ready.then(() => 1)')

  const { data } = (await view.cdp('Page.captureScreenshot', { format: 'webp', quality: 86 })) as { data: string }

  await Bun.write(`public/previews/${id}.webp`, Buffer.from(data, 'base64'))
}

await Promise.all(TEMPLATES.map(({ id }) => preview(id)))

if (process.argv.includes('--pictures')) await Promise.all(TEMPLATES.map(({ id }) => picture(id)))

process.exit(0)
