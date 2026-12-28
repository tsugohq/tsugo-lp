import { Seo } from '@/components/seo'
import { TextPage } from '@/components/text_page'
import { SITE } from '@/lib/site'

export default function PrivacyPage() {
  return (
    <TextPage title="Privacy">
      <Seo title="Privacy | tsugo" description="What this site keeps, and what the live page sends to the other people." path="/privacy" />

      <p>This site has no accounts, no ads and no analytics. It does not sell or share data about you.</p>

      <h2>The cookie</h2>

      <p>
        The first page writes one cookie, with the name <code>paint</code>. It has two values: the color that you got, and
        the number of your visits. It is encrypted, and it stays for 400 days. You can delete it in your browser, and the
        site then chooses a color again.
      </p>

      <h2>The live page</h2>

      <p>
        While the first page is open, the other people on it can see how far you scrolled, the pads that you press, and
        that the dog barked. In the shop, all the people see the orders. They do not see who you are. The note that you
        write in the shop stays in your browser.
      </p>

      <p>The server keeps all this only in its memory, and loses it when it starts again.</p>

      <h2>Your IP address</h2>

      <p>
        Cloudflare receives each request with your IP address, to answer it and to stop attacks. For one minute, the server
        also counts the orders from each address, to stop a program that sends too many. Its log does not have the address.
      </p>

      <h2>On your device</h2>

      <p>
        The browser keeps the light or dark mode that you choose in the docs, the day when the site can ask again to be
        installed, and files that make the site open faster.
      </p>

      <h2>Contact</h2>

      <p>For a question, write an issue in <a href={`${SITE.repository}/issues`}>the repository</a>.</p>
    </TextPage>
  )
}
