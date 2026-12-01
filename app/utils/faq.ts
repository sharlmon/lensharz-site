// Short, direct answers for shoppers, search engines and AI assistants. Prices and brands come
// from the live catalogue; everything else repeats what the shop's other pages already say.
import type { ProductCard } from '~/utils/types'
import { NAPPY_SIZES } from '~/data/products'

const NAPPY_BRANDS = ['Lupilu', 'Fred & Flo', 'Little Angels']
const list = (names: string[]) =>
  names.length < 2 ? (names[0] ?? '') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`
const priceRange = (products: ProductCard[]) => {
  const low = Math.min(...products.map(p => p.price_range.minimum.amount))
  const high = Math.max(...products.map(p => p.price_range.maximum.amount))
  return low === high ? formatKes(low) : `${formatKes(low)} to ${formatKes(high)}`
}

const WHERE = {
  question: 'Where can I buy them in Nairobi?',
  answer: 'At Lensharz, Revlon Plaza, 2nd floor, Shop No. 2, Tubman Road, Nairobi CBD. You can also order on WhatsApp; our team confirms the price, delivery and payment.'
}

export const categoryFaq = (category: 'baby-kids' | 'beauty-personal-care', products: ProductCard[]) => {
  if (!products.length) return []
  if (category === 'baby-kids') {
    const nappies = products.filter(p => /napp/i.test(p.title))
    if (!nappies.length) return []
    const brands = NAPPY_BRANDS.filter(b => nappies.some(p => p.title.startsWith(b)))
    return [
      { question: 'How much are nappies in Nairobi at Lensharz?', answer: `Nappy packs cost ${priceRange(nappies)}, depending on the brand, size and number in the pack.` },
      ...(brands.length ? [{ question: 'Which nappy brands do you sell?', answer: `Lensharz sells ${list(brands)} nappies, in their original packs.` }] : []),
      { question: 'Which nappy size fits my baby?', answer: `By weight, as printed on the packs: ${NAPPY_SIZES.map(s => `size ${s.size} for ${s.label}`).join('; ')}. Ranges differ a little between brands, so check the pack.` },
      WHERE
    ]
  }
  return [
    { question: 'How much is a face wash at Lensharz?', answer: `Our beauty and personal care products cost ${priceRange(products)}. Each product page shows the current price.` },
    { question: 'Can I check the ingredients or expiry date first?', answer: 'Yes. Ask us on WhatsApp for ingredients, batch or expiry details before you buy.' },
    { question: 'Can I return a beauty product?', answer: 'Unopened, sealed items can be returned within 7 days, and you pay the return delivery. Opened beauty products cannot be returned unless they are faulty, damaged or not what you ordered.' },
    WHERE
  ]
}
