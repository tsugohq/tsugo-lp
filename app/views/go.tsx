import { GoModule } from '@/components/go_module'

/** The page of tsugo.clowk.dev/go, the name of the module until version 0.3.2. */
export default function OldModule() {
  return (
    <GoModule module="tsugo.clowk.dev/go">
      <p>
        The Go module is now <code>go.tsugo.dev/sdk</code>. The name <code>tsugo.clowk.dev/go</code> is for version 0.3.2 only.
      </p>
    </GoModule>
  )
}
