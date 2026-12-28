import { Seo } from '@/components/seo'
import { TextPage } from '@/components/text_page'
import { SITE } from '@/lib/site'

export default function PrivacyPage() {
  return (
    <TextPage title="Privacy">
      <Seo title="Privacy | tsugo" description="What this site keeps, and what the live page sends to the other people." path="/privacy" />

      <p>This site has no accounts, no ads and no analytics. It does not sell or share data about you.</p>

      <h2>The cookies</h2>

      <p>
        The first page asks you before it writes the cookie <code>paint</code>. It has two values: the color that you got,
        and the number of your visits. It is encrypted, and it stays for 400 days.
      </p>

      <p>
        The cookie <code>__Host-session</code> has a random name for your browser, and nothing about you. The shop and the drum
        machine need it, so that your orders and your beat are only yours. It is encrypted, and it ends after 14 days
        without a visit.
      </p>

      <p>
        Your answer is in the cookie <code>consent</code>, also for 400 days, so that the page does not ask again. It has
        only “yes” or “no”. If you reject, the site does not write the color. To change your answer, delete the cookies of this site
        in your browser, and the page asks again.
      </p>

      <h2>The live page</h2>

      <p>
        While the first page is open, the other people on it can see how far you scrolled, and that your dog barked. They
        do not see who you are, your orders, your beat or what you search in the shop.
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
