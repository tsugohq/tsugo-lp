import { DurableObject } from 'cloudflare:workers'

type Env = { SITE: DurableObjectNamespace<Site>; SESSION_SECRET: string }

const PORT = 3000
const KEEP_MS = 60 * 60 * 1000
const TRIES = 100
const WAIT_MS = 200

/** The tsugo server, from the Dockerfile. */
export class Site extends DurableObject<Env> {
  private ready?: Promise<void>

  async fetch(request: Request) {
    this.ready ??= this.start()

    try {
      await this.ready
    } catch (error) {
      this.ready = undefined

      throw error
    }

    // The host stays the real one: the server compares it with the origin of a form or a WebSocket.
    const { host, pathname, search } = new URL(request.url)

    // The answer goes back as it is, because a WebSocket can be in it.
    return this.port().fetch(`http://${host}${pathname}${search}`, request)
  }

  private port() {
    return this.ctx.container!.getTcpPort(PORT)
  }

  private async start() {
    const container = this.ctx.container!
    const image = container.images.base

    // After a deploy, the container can still have the server of the old version.
    if (container.running && (await this.ctx.storage.get('image')) !== image) await container.destroy()

    if (!container.running) {
      await this.ctx.storage.put('image', image)

      container.start({
        image,

        // 256 MB of memory, and 1/16 of a CPU.
        instance: 'lite',
        enableInternet: false,
        env: { SESSION_SECRET: this.env.SESSION_SECRET },
      })
    }

    const forget = () => (this.ready = undefined)

    this.ctx.waitUntil(container.monitor().then(forget, forget))

    // With no request for this time it stops, and the next person waits for its start.
    await container.setInactivityTimeout(KEEP_MS)

    for (let i = 0; i < TRIES; i++) {
      const isReady = await this.port()
        .fetch('http://container/up')
        .then(response => response.ok)
        .catch(() => false)

      if (isReady) return

      await scheduler.wait(WAIT_MS)
    }

    throw new Error('The server did not start')
  }
}

export default {
  /**
   * Cloudflare already answered the files of out/public. All the rest goes to one container, because the people on the
   * page and the orders are in its memory.
   */
  fetch: (request: Request, env: Env) => env.SITE.getByName('site').fetch(request),
}
