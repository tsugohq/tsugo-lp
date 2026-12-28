import { useEffect, useState } from 'react'

import { SITE } from '@/lib/site'

type FrameElement = HTMLElement & { src: string; reload: () => Promise<void> }

/** The address of the page that the frame shows now. */
export default function ShelfAddress() {
  const [path, setPath] = useState('/shop')

  useEffect(() => {
    const onLoad = ({ target }: Event) => {
      const { id, src } = target as FrameElement

      if (id !== 'shelf' || !src) return

      const { pathname, search } = new URL(src)

      setPath(pathname + search)
    }

    // A refresh of Turbo would show the shelf again. The person continues with the same thing, in its newest version.
    const onMorph = (event: Event) => {
      const frame = event.target as FrameElement

      if (frame.id !== 'shelf' || !frame.src) return

      event.preventDefault()

      void frame.reload()
    }

    document.addEventListener('turbo:frame-load', onLoad)
    document.addEventListener('turbo:before-morph-element', onMorph)

    return () => {
      document.removeEventListener('turbo:frame-load', onLoad)
      document.removeEventListener('turbo:before-morph-element', onMorph)
    }
  }, [])

  return <span className="addr">{new URL(SITE.url).host + path}</span>
}
