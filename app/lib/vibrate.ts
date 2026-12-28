/** Milliseconds: on, off, on. */
const FEELS = {
  tap: 10,
  done: [14, 50, 22],
  bark: [28, 45, 16],
}

/** A small answer in the hand, on a device that can do it. Safari on the iPhone does not have it. */
export function vibrate(feel: keyof typeof FEELS) {
  // Before the first press, the browser refuses it and writes a warning.
  if (!('vibrate' in navigator) || !navigator.userActivation?.hasBeenActive) return

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

  navigator.vibrate(FEELS[feel])
}
