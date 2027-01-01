# tsugo-lp

The landing page and the docs of [tsugo](https://github.com/tsugohq/tsugo), at https://tsugo.dev. It is
made with tsugo, from the packages on npm.

You need Bun 1.4.5, Node 24 and pnpm.

| Command | Use |
|---|---|
| `pnpm dev` | Work on the site, with hot reload |
| `pnpm check` | Lint, build and types |
| `pnpm brand` | Makes the logo files, the dogs, the icons and the share image again. It uses the Brave browser on a Mac |
| `pnpm brand:kit ../tsugo/brand` | Makes the folder `brand` of the tsugo repository: the logo, the dog in each pose and coat, and the guide in PDF |
| `pnpm deploy:landing` | Publishes on the server, with voodu. The first time, it makes `SESSION_SECRET` there. `-r <remote>` chooses the server |

- The docs are in `content/docs`. A change in the framework needs a change here too.
- The first page is live. `app/actions/party.ts` is the WebSocket of its people, and the shop is `app/actions/orders`.
  The drum machine is in Go: `app/actions/beat` and `app/models/*.go`. So the build needs Go 1.27.
  Each person has their own orders and beat: `app/models/visitor.ts`. The data is only in memory, so this site has only
  one server. That is a choice for a demo, and not a limit of tsugo:
  https://tsugo.dev/docs/server/deploy/scale has the parts for many.
- `openapi.yml` describes the API of the site, and `@tsugo/plugins/openapi` makes the pages at `/docs/api`. Change it with the actions.
- `app/models/paint.ts` chooses the color of a visit (green, yellow or black), and keeps it in an encrypted cookie.
- `app/views/sdk.tsx` tells the Go tool where the module `go.tsugo.dev/sdk` is, and `app/views/go.tsx` does the same for
  its first name, `tsugo.clowk.dev/go`. Do not remove them.
- A tag `v*` publishes the site: voodu-webui reads `.voodu/web.yml`, and applies `.voodu/web.voodu`. To make one, push a
  commit to `main` with a subject like `tag(patch): what changed` (or `minor`, `major`, `0.3.0`). When the check is green,
  `.github/workflows/tag.yml` makes the tag and the release. A push without this subject only checks the site.
