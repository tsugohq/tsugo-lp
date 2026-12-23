export type Template = {
  /** The folder in templates/, and the address of the preview: /templates/swell. */
  id: string
  name: string
  text: string
  uses: string
}

export const TEMPLATES: Template[] = [
  {
    id: 'swell',
    name: 'Swell',
    text: 'The page of a phone app. An island moves the hour along the curve of the sea.',
    uses: 'CSS and one island',
  },
  {
    id: 'pingo',
    name: 'Pingo',
    text: 'The page of a product for teams, with prices and questions.',
    uses: 'Tailwind and one island',
  },
  {
    id: 'night-market',
    name: 'Night Market',
    text: 'The poster of an event, with a program and the way to get there.',
    uses: 'CSS, and no JavaScript',
  },
]

/** Copies one folder of the repository. */
export function commandOf({ id }: Template) {
  return `pnpm dlx giget gh:tsugohq/tsugo-lp/templates/${id} my-site`
}
