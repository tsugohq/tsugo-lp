import Bar from '@/components/bar.client'
import { cliVersion } from '@/models/version'

/** The menu, with what only the server knows. */
export function SiteBar({ isLive }: { isLive?: boolean }) {
  return <Bar isLive={isLive} version={cliVersion()} />
}
