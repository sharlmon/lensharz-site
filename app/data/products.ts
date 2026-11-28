// Facts printed on the packs, used by the size guide and the filters.

/** Nappy weight ranges as printed on the packs we sell (kg). Sizes 4 to 6 are the Fred & Flo 4+, 5+ and 6+ packs. */
export const NAPPY_SIZES = [
  { size: 1, min: 2, max: 5, label: '2 to 5 kg' },
  { size: 2, min: 4, max: 8, label: '4 to 8 kg' },
  { size: 3, min: 6, max: 10, label: '6 to 10 kg' },
  { size: 4, min: 7, max: 14, label: '7 to 14 kg' },
  { size: 5, min: 11, max: 17, label: '11 to 17 kg' },
  { size: 6, min: 15, max: Infinity, label: '15 kg and above' }
] as const

/** "Lupilu ... Size 2, 44 pack" -> 2 */
export const nappySize = (title: string): number | null => {
  const match = /\bSize (\d)\b/i.exec(title)
  return match ? Number(match[1]) : null
}

export const BEAUTY_NEEDS = [
  { key: 'blemish', label: 'Blemish-prone' },
  { key: 'sensitive', label: 'Sensitive or all skin' },
  { key: 'brightening', label: 'Brightening' },
  { key: 'soap-free', label: 'Soap free' }
] as const
export type BeautyNeed = (typeof BEAUTY_NEEDS)[number]['key']

/** Only claims printed on each pack. Add a product here when you add it to the shop. */
export const BEAUTY_TAGS: Record<string, BeautyNeed[]> = {
  'face-facts-ceramide-blemish-clarifying-foaming-cleanser': ['blemish'],
  'rice-foam-cleanser': ['brightening'],
  'lacura-face-wash': ['sensitive', 'soap-free'],
  'cien-moisturising-facial-wash': ['soap-free'],
  cien: ['soap-free'],
  'simple-refreshing-facial-wash': ['sensitive', 'soap-free']
}
