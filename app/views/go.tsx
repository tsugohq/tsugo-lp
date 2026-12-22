import { Seo } from '@/components/seo'
import { TextPage } from '@/components/text_page'
import { SITE } from '@/lib/site'

const FOLDER = 'packages/core/go'

/** The Go tool reads "go-import" here, to find the code of the import tsugo.clowk.dev/go. */
export default function GoModule() {
  return (
    <TextPage title="The Go module">
      <Seo title="The Go module | Tsugo" description="Where the Go tool finds the module tsugo.clowk.dev/go." path="/go" />
      <meta name="go-import" content={`tsugo.clowk.dev/go git ${SITE.repository} ${FOLDER}`} />

      <p>
        An action of a Tsugo app can be a Go file. It imports <code>tsugo.clowk.dev/go</code>.
      </p>

      <p>The npm package has the same module, so an app does not download it from here.</p>

      <ul>
        <li><a href="/docs/server/go">Write an action in Go</a></li>
        <li><a href={`${SITE.repository}/tree/main/${FOLDER}`}>Read the code</a></li>
      </ul>
    </TextPage>
  )
}
