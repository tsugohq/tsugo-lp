import { readVersion } from '@/models/version'

const EACH = 10 * 60_000

/** A new release shows on the site without a deploy. If npm does not answer, the last version stays. */
export default function version() {
  const read = () => readVersion().catch(error => console.warn('The version of the CLI:', error))
  const timer = setInterval(read, EACH)

  // The server does not wait for npm to start.
  void read()

  return () => clearInterval(timer)
}
