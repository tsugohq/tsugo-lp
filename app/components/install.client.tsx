import { useEffect, useState, useSyncExternalStore } from 'react'

import { canAsk, hasOffer, install, onOffer, rest, STEPS, wayFor, type Way } from '@/lib/install'

/** The person sees the page first. */
const WAIT = 1800

/** Asks to put the site on the device. */
export default function Install() {
  const [way, setWay] = useState<Way>()
  const isReady = useSyncExternalStore(onOffer, hasOffer, () => false)

  useEffect(() => {
    if (!canAsk()) return

    const timer = setTimeout(() => setWay(wayFor(navigator)), WAIT)
    const close = () => setWay(undefined)

    window.addEventListener('appinstalled', close)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('appinstalled', close)
    }
  }, [])

  if (!way) return null

  const close = () => {
    rest()
    setWay(undefined)
  }

  const accept = () => {
    close()
    void install()
  }

  return (
    <section className="install" role="dialog" aria-labelledby="install-title" aria-describedby="install-text">
      <img src="/icon.svg" alt="" width="56" height="56" />

      <div className="install-text">
        <h2 id="install-title">Install tsugo</h2>

        <p id="install-text">{isReady ? 'The docs get their own window, one press away.' : STEPS[way]}</p>
      </div>

      <div className="install-end">
        {isReady && <button type="button" className="install-yes" onClick={accept}>Install</button>}

        <button type="button" onClick={close}>{isReady ? 'Not now' : 'Close'}</button>
      </div>
    </section>
  )
}
