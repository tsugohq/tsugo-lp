/** The programs that can start the command. */
export const MANAGERS = [
  { name: 'pnpm', start: 'pnpm dlx' },
  { name: 'npm', start: 'npx' },
  { name: 'yarn', start: 'yarn dlx' },
  { name: 'bun', start: 'bunx' },
]

export const commandFor = (start: string) => `${start} @tsugo/cli new my-app`
