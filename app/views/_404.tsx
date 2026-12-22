import { TextPage } from '@/components/text_page'

export default function NotFound() {
  return (
    <TextPage title="No file has this address">
      <title>Page not found | Tsugo</title>
      <meta name="robots" content="noindex" />

      <p>The page moved, or the address has a mistake.</p>

      <p>
        <a href="/">Go to the home page</a> or <a href="/docs">read the docs</a>.
      </p>
    </TextPage>
  )
}
