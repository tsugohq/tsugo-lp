import { useEffect, useState } from 'react'

import { Icon } from '@/components/icon'
import { scrollToTop } from '@/lib/touch_scroll'

/** Goes back to the start of the page. It shows after the first screen. */
export default function GoTop() {
  const [isShown, setShown] = useState(false)

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight)

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button type="button" className="go-top" data-shown={isShown} aria-label="Back to the top" onClick={() => scrollToTop(0)}>
      <Icon name="up" />
    </button>
  )
}
