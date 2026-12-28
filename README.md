# tsugo-lp

The landing page and the docs of [tsugo](https://github.com/tsugohq/tsugo), at https://tsugo.dev. It is
made with tsugo, from the packages on npm.

You need Bun 1.4.5, Node 24 and pnpm.

| Command | Use |
|---|---|
| `pnpm dev` | Work on the site, with hot reload |
| `pnpm check` | Lint, build and types |
| `pnpm brand` | Makes the logo files, the dogs, the icons and the share image again. It uses the Brave browser on a Mac |
| `pnpm deploy:landing` | Publishes on Cloudflare. It needs Docker and `pnpm wrangler login`. The first deploy also needs `--secrets-file`, with `SESSION_SECRET` |

- The docs are in `content/docs`. A change in the framework needs a change here too.
- Each folder of `templates/` is a complete app, with no other file of this repository. The site does not show them now.
- The first page is live. `app/actions/party.ts` is the WebSocket of its people, and the shop is `app/actions/orders`.
  Both keep their data only in memory, so there must be only one server.
- `app/models/paint.ts` chooses the color of a visit, green or yellow, and keeps it in an encrypted cookie.
- `app/views/sdk.tsx` tells the Go tool where the module `go.tsugo.dev/sdk` is, and `app/views/go.tsx` does the same for
  its first name, `tsugo.clowk.dev/go`. Do not remove them.
- The site runs in a Cloudflare Container, which needs the Workers Paid plan. Its Worker is in `cloudflare/`.
- A push to `main` publishes the site. GitHub needs the secrets `CLOUDFLARE_API_TOKEN`,
  `CLOUDFLARE_ACCOUNT_ID` and `SESSION_SECRET` (`openssl rand -hex 32`).
- Cloudflare makes the DNS records of `tsugo.dev` and `go.tsugo.dev` in the deploy.
