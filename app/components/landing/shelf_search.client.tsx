import { type FormEvent, useEffect, useRef } from 'react'

/** Milliseconds without a key. */
const PAUSE = 200

/** It is not in the frame, so the text and the cursor stay when the shelf changes. */
export default function ShelfSearch() {
  const input = useRef<HTMLInputElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    // "Back to the shelf" shows all the goods, so the search is over.
    const onLoad = ({ target }: Event) => {
      const { id, src } = target as HTMLElement & { src: string }

      if (id !== 'shelf' || !src || !input.current) return

      const { pathname, searchParams } = new URL(src)

      if (pathname === '/shop' && !searchParams.has('q')) input.current.value = ''
    }

    document.addEventListener('turbo:frame-load', onLoad)

    return () => {
      clearTimeout(timer.current)
      document.removeEventListener('turbo:frame-load', onLoad)
    }
  }, [])

  function search({ currentTarget }: FormEvent<HTMLFormElement>) {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => currentTarget.requestSubmit(), PAUSE)
  }

  return (
    <form className="shelf-search" action="/shop" role="search" data-turbo-frame="shelf" onInput={search}>
      <input ref={input} type="search" name="q" aria-label="Search the shop" placeholder="Search, for example tea" maxLength={40} autoComplete="off" />
    </form>
  )
}
