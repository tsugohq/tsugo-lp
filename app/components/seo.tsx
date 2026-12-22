import { SITE } from '@/lib/site'

type SeoProps = {
  title: string
  description: string

  /** The address of the page, for example '/terms'. */
  path: string
}

/** The tags for a search engine, and for a link that somebody shares. React moves them to the <head>. */
export function Seo({ title, description, path }: SeoProps) {
  const url = SITE.url + (path === '/' ? '' : path)
  const image = `${SITE.url}/og-image.png`

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta name="robots" content="index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1" />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </>
  )
}
