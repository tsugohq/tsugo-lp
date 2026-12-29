import { Head, Picture } from '@/components/dog'
import { WORD } from '@/components/logo'

const LINES = [
  { title: 'Hooks', text: 'Code before, after or around an area', page: 'server/hooks' },
  { title: 'Sessions', text: 'An encrypted cookie, with no table', page: 'server/security/sessions' },
  { title: 'Dependencies', text: 'One database for all the actions', page: 'server/deps' },
  { title: 'REST API', text: 'One file for a resource', page: 'server/protocols/api' },
  { title: 'Workers', text: 'Jobs, topics and cron', page: 'server/workers' },
  { title: 'Push notifications', text: 'From TypeScript or from Go', page: 'guides/push-notifications' },
  { title: 'Documentation', text: 'A folder of Markdown becomes a site', page: 'guides/documentation' },
  { title: 'PWA', text: 'One icon makes all the others', page: 'guides/pwa' },
  { title: 'Security', text: 'CSRF, content policy, cookies', page: 'server/security' },
  { title: 'Tests', text: 'Each test uses the real app', page: 'guides/testing' },
  { title: 'Hot reload', text: 'The state and the scroll stay', page: 'reference/commands#hot-reload' },
  { title: 'Console', text: 'Your app, in a prompt', page: 'reference/commands' },
]

export function Bill() {
  return (
    <section className="bill">
      <div className="wide duo">
        <div className="stick">
          <h2 className="h2">The rest is in the bag</h2>

          <p className="lead">Each line is a page of the documentation. The total does not change.</p>

          <Bag />
        </div>

        <div data-track="view">
          <div className="printer"><i /></div>

          <div className="slot">
            <div className="paper">
              <h3>tsugo</h3>

              <p>Everything is included</p>

              {LINES.map(({ title, text, page }) => (
                <a key={title} href={`/docs/${page}`}>
                  <b>{title}</b>
                  <span>0</span>
                  <small>{text}</small>
                </a>
              ))}

              <div className="total">
                <span>Total</span>
                <span>0</span>
              </div>

              <p className="license">MIT license</p>

              <div className="bars" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Bag() {
  return (
    <Picture box="0 0 420 400" className="bag">
      <image href="/shop/tea.svg" x="20" y="70" width="150" height="150" transform="rotate(-14 95 145)" />
      <image href="/shop/dango.svg" x="262" y="84" width="150" height="150" transform="rotate(16 337 159)" />

      <g transform="translate(112 34) scale(1.96)"><Head mood="glad" line={3} /></g>

      <path d="M52 186L68 172L92 186L116 172L140 186L164 172L188 186L212 172L236 186L260 172L284 186L308 172L332 186L356 172L372 186L362 384C361 392 356 396 348 396H76C68 396 63 392 62 384Z" fill="#e2b77c" />
      <path d="M330 184L372 186L362 384C361 392 356 396 348 396H322Z" fill="#c99a5c" />

      <path d={WORD} transform="translate(116 318) scale(.62)" fill="#4a2f14" />
    </Picture>
  )
}
