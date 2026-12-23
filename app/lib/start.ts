/** The programs that can start the command, and how each one runs a script. */
export const MANAGERS = [
  { name: 'pnpm', start: 'pnpm dlx', dev: 'pnpm dev' },
  { name: 'npm', start: 'npx', dev: 'npm run dev' },
  { name: 'yarn', start: 'yarn dlx', dev: 'yarn dev' },
  { name: 'bun', start: 'bunx', dev: 'bun run dev' },
]

export const PARTS = [
  { flag: 'server', title: 'Server' },
  { flag: 'go', title: 'Go' },
  { flag: 'tailwind', title: 'Tailwind' },
  { flag: 'docs', title: 'Docs' },
]

export const commandFor = (start: string, flags: string[] = []) => [start, '@tsugo/cli new my-app', ...flags.map(flag => `--${flag}`)].join(' ')
