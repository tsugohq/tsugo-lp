import type { Paint } from '@/models/paint'

/** Asks before the server writes the cookie of the color. The answer takes it away: app/actions/cookies.tsx. */
export function Consent({ paint }: { paint: Paint }) {
  return (
    <form id="consent" className="consent" method="post" action="/cookies" aria-label="Cookies" data-turbo-permanent>
      <p>
        We use a cookie to remember your color and count your visits. Read the <a href="/terms">terms</a> and
        the <a href="/privacy">privacy</a> page.
      </p>

      <input type="hidden" name="paint" value={paint} />

      <div className="consent-end">
        <button name="answer" value="no">Reject</button>

        <button name="answer" value="yes">Accept</button>
      </div>
    </form>
  )
}
