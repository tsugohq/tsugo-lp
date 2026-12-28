/** npm answers with the version that "pnpm dlx @tsugo/cli" installs now. */
const LATEST = 'https://registry.npmjs.org/@tsugo%2fcli/latest'

let version: string | undefined

/** Without a value until npm answers. The page then shows no version, and not an old one. */
export const cliVersion = () => version

export async function readVersion() {
  const answer = await fetch(LATEST, { signal: AbortSignal.timeout(10_000) })

  if (!answer.ok) throw new Error(`npm answered ${answer.status}`)

  const latest = ((await answer.json()) as { version?: unknown }).version

  if (typeof latest === 'string' && /^\d+\.\d+\.\d+$/.test(latest)) version = latest
}
