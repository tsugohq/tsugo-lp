/**
 * Publishes the site: pnpm deploy:landing, or pnpm deploy:landing -r <remote>. The other options go to `vd apply`.
 *
 * The first time, it also makes the secret of the cookies, in the config of the server. A container cannot do this: the
 * controller of voodu answers only on its own machine. When the server does not answer, the script stops, because a new
 * secret in place of a good one makes all the cookies useless.
 */
import { $ } from 'bun'

const args = process.argv.slice(2)

/** Both commands must go to the same server: "-r prod", or "-r=prod". */
const remote = args.filter((arg, at) => /^(-r|--remote)(=|$)/.test(arg) || ['-r', '--remote'].includes(args[at - 1] ?? ''))

const remoteName = remote.at(-1)?.replace(/^(-r|--remote)=/, '') ?? 'voodu'

/** The same name as in .voodu/web.voodu: each remote has its own site and its own secret. "voodu" is production. */
const APP = `tsugo-lp/${remoteName === 'voodu' ? 'web' : remoteName}`

const config = await $`vd config ${APP} list -o json ${remote}`.quiet().nothrow()

if (config.exitCode !== 0) {
  console.error(`Cannot read the config of ${APP}, so nothing changed.\n${config.stderr}${config.stdout}`)
  process.exit(1)
}

const { SESSION_SECRET } = config.json() as Record<string, string>

if (!SESSION_SECRET) {
  const secret = crypto.getRandomValues(new Uint8Array(32)).toHex()

  // Quiet: vd prints the value that it writes.
  await $`vd config ${APP} set SESSION_SECRET=${secret} ${remote}`.quiet()

  console.warn(`Made SESSION_SECRET in the config of ${APP}.`)
}

const { exited } = Bun.spawn(['vd', 'apply', '-f', 'web', ...args], { stdio: ['inherit', 'inherit', 'inherit'] })

process.exit(await exited)
