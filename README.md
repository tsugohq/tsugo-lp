# tsugo-lp

The landing page and the docs of [tsugo](https://github.com/tsugohq/tsugo), at https://tsugo.dev. It is
made with tsugo, from the packages on npm.

You need Bun 1.4.5, Node 24 and pnpm.

| Command | Use |
|---|---|
| `pnpm dev` | Work on the site, with hot reload |
| `pnpm check` | Lint, build and types |
| `pnpm brand` | Makes the logo files, the icons and the share image again. It uses the Brave browser on a Mac |
| `pnpm pictures` | Makes the pictures of the templates again. It also uses Brave |
| `pnpm deploy:landing` | Publishes on Cloudflare. The first time, run `pnpm wrangler login` |

- The docs are in `content/docs`. A change in the framework needs a change here too.
- Each folder of `templates/` is a complete app, with no other file of this repository. The site shows it at
  `/templates/<name>`. A new one also needs its line in `app/lib/templates.ts`. To work on one with hot reload, run
  `pnpm --dir templates/<name> dev`.
- `app/views/sdk.tsx` tells the Go tool where the module `go.tsugo.dev/sdk` is, and `app/views/go.tsx` does the same for
  its first name, `tsugo.clowk.dev/go`. Do not remove them.
- A push to `main` publishes the site. GitHub needs the secrets `CLOUDFLARE_API_TOKEN` and
  `CLOUDFLARE_ACCOUNT_ID`.
- Cloudflare makes the DNS records of `tsugo.dev` and `go.tsugo.dev` in the deploy.
