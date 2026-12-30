import type { Layout } from '@tsugo/core'
import type { load } from '@tsugo/plugins/docs/parts'
import SidebarLayout from '@tsugo/plugins/docs/templates/sidebar'

import '@/styles/docs_home.css'

export { load } from '@tsugo/plugins/docs/parts'

/** The page writes its own title, so the template must not. */
const TITLE = { id: '', title: '', depth: 1, text: '' }

/** The first page of the docs has its own title and no list of headings. All the others are the template. */
export default function DocsLayout({ children, ...docs }: Layout<typeof load>) {
  const { page, options } = docs

  if (page.path !== options.path) return <SidebarLayout {...docs}>{children}</SidebarLayout>

  const plain = {
    ...docs,
    options: { ...options, breadcrumb: false, markdown: false, edit: undefined },
    page: { ...page, description: '', sections: [TITLE] },
  }

  return <SidebarLayout {...plain}>{children}</SidebarLayout>
}
