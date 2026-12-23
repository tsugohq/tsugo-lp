import { GoModule } from '@/components/go_module'

/** The page of go.tsugo.dev/sdk. The host go.tsugo.dev is this same site. */
export default function SdkModule() {
  return (
    <GoModule module="go.tsugo.dev/sdk">
      <p>
        An action of a tsugo app can be a Go file. It imports <code>go.tsugo.dev/sdk</code>.
      </p>

      <p>The npm package has the same module, so an app does not download it from here.</p>
    </GoModule>
  )
}
