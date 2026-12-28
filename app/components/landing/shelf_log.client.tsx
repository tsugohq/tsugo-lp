import { useEffect, useState } from 'react'

import { bell } from '@/lib/sound'
import { vibrate } from '@/lib/vibrate'

const LINES = 2

type Answer = { fetchResponse: { response: Response } }

/** The requests that the shop makes, as the browser sees them. */
export default function ShelfLog() {
  const [lines, setLines] = useState<string[]>([])

  useEffect(() => {
    const isOfShop = (target: EventTarget | null) => target instanceof Element && target.closest('.screens')

    const onAnswer = (event: Event) => {
      const { target } = event
      const { response } = (event as CustomEvent<Answer>).detail.fetchResponse

      if (!isOfShop(target)) return

      const { pathname, search } = new URL(response.url)
      const isForm = target instanceof HTMLFormElement && target.method === 'post'
      const what = isForm ? `POST ${new URL(target.action).pathname}` : `GET ${pathname}${search}`
      const result = response.redirected ? `303, then GET ${pathname}` : response.status

      setLines(lines => [...lines, `${what}   ${result}`].slice(-LINES))
    }

    const onSubmit = ({ target }: Event) => {
      if (!isOfShop(target)) return

      // An order rings the bell. "Ready" at the counter is only a tap.
      if (!(target as HTMLFormElement).closest('#shelf')) return vibrate('tap')

      bell()
      vibrate('done')
    }

    document.addEventListener('turbo:before-fetch-response', onAnswer)
    document.addEventListener('turbo:submit-start', onSubmit)

    return () => {
      document.removeEventListener('turbo:before-fetch-response', onAnswer)
      document.removeEventListener('turbo:submit-start', onSubmit)
    }
  }, [])

  return (
    <div className="log" aria-label="Requests" role="log" tabIndex={0}>
      {lines.length ? lines.map((line, i) => <p key={`${i} ${line}`}>{line}</p>) : <p>The requests of the shop are here.</p>}
    </div>
  )
}
