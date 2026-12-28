import type { Coat } from '@/lib/party'

/** The colors of one dog. */
export type Fur = {
  main: string
  shade: string
  hair: string
  light: string
  cheek: string
  ear: string

  /** The paws on the other side. */
  far: string
}

/** Black and tan: the dog of the logo, and you on the page. */
export const TSUGO: Fur = { main: '#26212e', shade: '#0f0c14', hair: '#5a5168', light: '#fff4ea', cheek: '#eab68c', ear: '#e3a878', far: '#dccfc6' }

export const FURS: Record<Coat, Fur> = {
  sesame: { main: '#6a4732', shade: '#472d1f', hair: '#a87c5b', light: '#fff0d9', cheek: '#e9b984', ear: '#d9a06b', far: '#e6cfae' },
  sakura: { main: '#ff8fb0', shade: '#dd5c85', hair: '#ffc4d5', light: '#fff1f0', cheek: '#fff1f0', ear: '#7a1f43', far: '#f3cbd3' },
  cream: { main: '#f6dcb4', shade: '#d3a873', hair: '#fff3dd', light: '#fffaf0', cheek: '#fffaf0', ear: '#ef9d92', far: '#ead6b8' },
  red: { main: '#d9662f', shade: '#a8461a', hair: '#f0a070', light: '#fff0e2', cheek: '#fff0e2', ear: '#7a3014', far: '#f0d0bb' },
}
