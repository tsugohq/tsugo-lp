/** The sounds of the first page. The browser makes them, so there are no files. */

const NOTES = [523, 587, 659, 784, 880, 784, 1046, 659]

let audio: AudioContext | undefined
let isOn = true

const listeners = new Set<() => void>()

export const isSoundOn = () => isOn

export function toggleSound() {
  isOn = !isOn

  for (const listener of listeners) listener()
}

export function onSoundChange(listener: () => void) {
  listeners.add(listener)

  return () => void listeners.delete(listener)
}

/** A browser permits a sound only after the person pressed something. */
function ear(): AudioContext | undefined {
  if (!isOn || !navigator.userActivation?.hasBeenActive) return undefined

  audio ??= new AudioContext()

  if (audio.state === 'suspended') void audio.resume()

  return audio
}

type Tone = { type: OscillatorType; from: number; to: number; length: number; volume: number; late?: number }

function tone({ type, from, to, length, volume, late = 0 }: Tone) {
  const audio = ear()

  if (!audio) return

  const start = audio.currentTime + late
  const wave = audio.createOscillator()
  const gain = audio.createGain()

  wave.type = type
  wave.frequency.setValueAtTime(from, start)
  wave.frequency.exponentialRampToValueAtTime(to, start + length)

  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length)

  wave.connect(gain).connect(audio.destination)
  wave.start(start)
  wave.stop(start + length + 0.02)
}

export function woof() {
  const audio = ear()

  if (!audio) return

  const start = audio.currentTime
  const wave = audio.createOscillator()
  const mouth = audio.createBiquadFilter()
  const gain = audio.createGain()

  wave.type = 'sawtooth'
  wave.frequency.setValueAtTime(300, start)
  wave.frequency.linearRampToValueAtTime(560, start + 0.04)
  wave.frequency.exponentialRampToValueAtTime(170, start + 0.17)

  mouth.type = 'bandpass'
  mouth.Q.value = 1.6
  mouth.frequency.setValueAtTime(700, start)
  mouth.frequency.linearRampToValueAtTime(1500, start + 0.05)
  mouth.frequency.linearRampToValueAtTime(520, start + 0.17)

  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(0.55, start + 0.02)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.2)

  wave.connect(mouth).connect(gain).connect(audio.destination)
  wave.start(start)
  wave.stop(start + 0.22)
}

/** The door of the shop. */
export function bell() {
  tone({ type: 'sine', from: 1318, to: 1316, length: 0.5, volume: 0.16 })
  tone({ type: 'sine', from: 1046, to: 1044, length: 0.7, volume: 0.16, late: 0.16 })
}

/** One voice of the drum machine. */
export function hit(voice: number, step: number) {
  const note = NOTES[step]!

  if (voice === 0) tone({ type: 'sine', from: 165, to: 44, length: 0.26, volume: 0.6 })

  if (voice === 1) tone({ type: 'square', from: 1250, to: 820, length: 0.05, volume: 0.09 })

  if (voice === 2) tone({ type: 'triangle', from: note, to: note - 1, length: 0.34, volume: 0.22 })

  if (voice === 3) woof()
}
