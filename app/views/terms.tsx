import { Seo } from '@/components/seo'
import { TextPage } from '@/components/text_page'
import { SITE } from '@/lib/site'

export default function TermsPage() {
  return (
    <TextPage title="Terms">
      <Seo title="Terms | Tsugo" description="The license of Tsugo, and what this site does with your data." path="/terms" />

      <h2>The software</h2>

      <p>
        Tsugo has the MIT license. You can use it, change it and sell what you make with it. It comes with no
        warranty. The <a href={`${SITE.repository}/blob/main/LICENSE`}>complete text</a> is in the repository.
      </p>

      <h2>This site</h2>

      <p>
        This site has no accounts, no ads and no analytics. The browser keeps two things on your device: the
        light or dark mode that you choose in the docs, and files that make the site open faster.
      </p>

      <p>Cloudflare serves the pages. It can process your IP address to do that and to stop attacks.</p>

      <h2>Contact</h2>

      <p>
        Write an issue in <a href={`${SITE.repository}/issues`}>the repository</a>.
      </p>
    </TextPage>
  )
}
