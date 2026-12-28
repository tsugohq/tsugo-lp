type VersionProps = {
  version?: string
  className: string
}

/** The version of @tsugo/cli on npm. */
export function Version({ version, className }: VersionProps) {
  if (!version) return null

  return (
    <a href="https://www.npmjs.com/package/@tsugo/cli" className={className} aria-label={`@tsugo/cli ${version}, on npm`}>
      v{version}
    </a>
  )
}
