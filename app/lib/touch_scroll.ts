/** The scroll of the first page and of the small pages under a finger: it follows the finger, and then slows down softly. */
import type Lenis from 'lenis'

const TOUCH = '(pointer: coarse)'
const STILL = '(prefers-reduced-motion: reduce)'

/** These keep their own touch. */
const OWN_TOUCH = 'dialog, input, textarea, select'

let lenis: Lenis | undefined

/** Is it in a box that scrolls to the side, such as a block of code? */
function isSideways(node: HTMLElement) {
  for (let box: HTMLElement | null = node; box && box !== document.body; box = box.parentElement) {
    if (box.scrollWidth > box.clientWidth && /auto|scroll/.test(getComputedStyle(box).overflowX)) return true
  }

  return false
}

/** With a mouse, and in the docs, the scroll stays the one of the browser. */
export function startTouchScroll() {
  let isStopped = false

  if (!matchMedia(TOUCH).matches || matchMedia(STILL).matches || !document.querySelector('.lp')) return () => {}

  void import('lenis').then(({ default: Lenis }) => {
    if (isStopped) return

    lenis = new Lenis({
      autoRaf: true,
      smoothWheel: false,

      lerp: 0.1,
      syncTouch: true,
      syncTouchLerp: 0.085,
      touchInertiaExponent: 1.7,

      anchors: true,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      prevent: node => Boolean(node.closest(OWN_TOUCH)) || isSideways(node),
    })
  })

  return () => {
    isStopped = true
    lenis?.destroy()
    lenis = undefined
  }
}

/** Goes to a place of the page. Two scrolls at the same time would pull it apart. */
export function scrollToTop(top: number) {
  if (lenis) lenis.scrollTo(top, { duration: 0.9 })
  else window.scrollTo({ top })
}
