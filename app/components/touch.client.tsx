import { useEffect } from 'react'

import { startCodeLock } from '@/lib/code_lock'
import { startTouchScroll } from '@/lib/touch_scroll'

const APP = '(pointer: coarse), (display-mode: standalone)'

/** On a phone and in the installed app, the page behaves as an app. The rest is in "app" of app/site.css. */
export default function Touch() {
  useEffect(() => startTouchScroll(), [])

  useEffect(() => startCodeLock(), [])

  useEffect(() => {
    const stop = new AbortController()
    const options = { passive: false, signal: stop.signal }

    // Safari does not obey the viewport: it sends its own events for a pinch.
    const hold = (event: Event) => {
      if (matchMedia(APP).matches) event.preventDefault()
    }

    // A pinch on a trackpad is a wheel with Ctrl.
    const holdWheel = (event: WheelEvent) => {
      if (event.ctrlKey) hold(event)
    }

    for (const name of ['gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(name, hold, options)

    document.addEventListener('wheel', holdWheel, options)

    return () => stop.abort()
  }, [])

  return null
}
