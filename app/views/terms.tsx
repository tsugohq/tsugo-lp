import { Seo } from '@/components/seo'
import { TextPage } from '@/components/text_page'
import { SITE } from '@/lib/site'

export default function TermsPage() {
  return (
    <TextPage title="Terms">
      <Seo title="Terms | tsugo" description="The license of tsugo, and the rules of this site." path="/terms" />

      <h2>The software</h2>

      <p>
        tsugo has the MIT license. You can use it, change it and sell what you make with it. It comes with no
        warranty. The <a href={`${SITE.repository}/blob/main/LICENSE`}>complete text</a> is in the repository.
      </p>

      <h2>This site</h2>

      <p>
        The shop on the first page is an example. It takes no money and sends nothing. An order stays in the memory of the
        server for a short time.
      </p>

      <p>Other people use the live page too, so do not send requests to it with a program. The server closes a connection that sends too much.</p>

      <p>What the site keeps about you is on <a href="/privacy">the page about privacy</a>.</p>

      <h2>Contact</h2>

      <p>
        Write an issue in <a href={`${SITE.repository}/issues`}>the repository</a>.
      </p>
    </TextPage>
  )
}
