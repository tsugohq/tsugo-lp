/**
 * On a phone, a finger that starts on a block of code must scroll the page, and not the code. So the code is locked, in
 * "code" of app/site.css. A tap opens it: then it scrolls, and a person can select and copy it. A touch outside locks it.
 */
import { vibrate } from '@/lib/vibrate'

const TOUCH = '(pointer: coarse)'

const fileOf = ({ target }: Event) => (target instanceof Element ? target.closest<HTMLElement>('.file') : null)

function lockOthers(file: HTMLElement | null) {
  for (const open of document.querySelectorAll<HTMLElement>('.file[data-open]')) {
    if (open !== file) delete open.dataset.open
  }
}

export function startCodeLock() {
  const stop = new AbortController()
  const { signal } = stop

  document.addEventListener('pointerdown', event => lockOthers(fileOf(event)), { signal })

  // A browser sends a click for a tap, and not for a scroll.
  document.addEventListener('click', event => {
    const file = fileOf(event)

    if (!file || 'open' in file.dataset || !file.querySelector('.src') || !matchMedia(TOUCH).matches) return

    // The names of the files are buttons with their own work.
    if (event.target instanceof Element && event.target.closest('label, a, button')) return

    file.dataset.open = ''
    vibrate('tap')
  }, { signal })

  return () => stop.abort()
}
