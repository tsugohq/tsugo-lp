/** What the corner shop sells. The pictures are public/shop/<id>.svg. */
export const GOODS = [
  { id: 'onigiri', name: 'Onigiri', price: 160, text: 'Rice, salmon and a sheet of nori.' },
  { id: 'ramen', name: 'Cup ramen', price: 230, text: 'Hot water, three minutes.' },
  { id: 'tea', name: 'Green tea', price: 140, text: 'Cold, with no sugar.' },
  { id: 'melonpan', name: 'Melon bread', price: 180, text: 'No melon in it. It only looks like one.' },
  { id: 'dango', name: 'Dango', price: 150, text: 'Three on a stick, in three colors.' },
  { id: 'umbrella', name: 'Umbrella', price: 650, text: 'For the rain that nobody expected.' },
]

export type Good = (typeof GOODS)[number]

/** The goods with this text in the name. Without a text, all of them. */
export const searchGoods = (text = '') => GOODS.filter(({ name }) => name.toLowerCase().includes(text.toLowerCase()))

export const findGood = (id: string) => GOODS.find(good => good.id === id)
