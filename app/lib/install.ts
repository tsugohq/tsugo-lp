/** How a person puts this site on their device. Each browser has its own way, and Firefox on a computer has none. */

/** Chrome, Edge and Brave send this event. TypeScript does not have it. */
type InstallEvent = Event & { prompt: () => Promise<{ outcome: 'accepted' | 'dismissed' }> }

export type Way = keyof typeof STEPS

/** What to press when the page cannot open the window of the browser. */
export const STEPS = {
  iphone: 'Press the Share button of your browser, and then “Add to Home Screen”.',
  mac: 'Press the Share button of Safari, and then “Add to Dock”.',
  android: 'Open the menu of your browser, and press “Install app” or “Add to Home screen”.',
  computer: 'Press the install button at the end of the address bar.',
}

const KEY = 'install'
const DAY = 24 * 60 * 60 * 1000

/** After "Not now", the site does not ask again for this time. */
const REST = 30 * DAY

let offer: InstallEvent | undefined

const listeners = new Set<() => void>()

export const hasOffer = () => offer !== undefined

export function onOffer(listener: () => void) {
  listeners.add(listener)

  return () => void listeners.delete(listener)
}

function setOffer(event?: InstallEvent) {
  offer = event

  for (const listener of listeners) listener()
}

// Here, and not in the component, because the event can come before React starts.
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault()
    setOffer(event as InstallEvent)
  })

  window.addEventListener('appinstalled', () => {
    rest(Infinity)
    setOffer()
  })
}

/** Opens the window of the browser. An offer works only one time. */
export async function install() {
  const event = offer

  setOffer()
  await event?.prompt()
}

type Device = Pick<Navigator, 'userAgent' | 'maxTouchPoints'>

/** An iPad says that it is a Mac, but a Mac has no touch screen. */
export function wayFor({ userAgent, maxTouchPoints }: Device): Way | undefined {
  if (/iPhone|iPad|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1)) return 'iphone'

  if (/Android/.test(userAgent)) return 'android'

  if (/Chrome\//.test(userAgent)) return 'computer'

  if (/Macintosh.*Safari\//.test(userAgent)) return 'mac'

  return undefined
}

/** The person already opened it from the home screen or from the Dock. */
const isInstalled = () => matchMedia('(display-mode: standalone)').matches || 'standalone' in navigator && navigator.standalone === true

/** A browser that blocks the storage gives an error here. It then asks on each visit. */
function isResting() {
  try {
    return Date.now() < Number(localStorage.getItem(KEY))
  } catch {
    return false
  }
}

export function rest(time = REST) {
  try {
    localStorage.setItem(KEY, String(Date.now() + time))
  } catch (error) {
    console.warn('The browser cannot save the answer', error)
  }
}

export const canAsk = () => !isInstalled() && !isResting()
