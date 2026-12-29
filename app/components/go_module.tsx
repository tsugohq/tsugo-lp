import { Seo } from '@/components/seo'
import { TextPage } from '@/components/text_page'
import { SITE } from '@/lib/site'

const FOLDER = 'packages/core/go'

type GoModuleProps = {
  /** The path that a Go file imports. */
  module: string

  children: React.ReactNode
}

/** The Go tool reads "go-import" here, to find the code of a module. */
export function GoModule({ module, children }: GoModuleProps) {
  return (
    <TextPage title="The Go module">
      <Seo title="The Go module | tsugo" description="Where the Go tool finds the module go.tsugo.dev/sdk." path="/sdk" />
      <meta name="go-import" content={`${module} git ${SITE.repository} ${FOLDER}`} />

      {children}

      <ul>
        <li><a href={`${SITE.url}/docs/server/languages/go`}>Write an action in Go</a></li>
        <li><a href={`${SITE.repository}/tree/main/${FOLDER}`}>Read the code</a></li>
      </ul>
    </TextPage>
  )
}
