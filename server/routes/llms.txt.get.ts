import { NAPPY_SIZES } from '../../app/data/products'

// A plain summary of the shop for AI assistants (https://llmstxt.org), rebuilt with the site.
export default defineEventHandler(async event => {
  const config = useRuntimeConfig(event).public
  const site = siteAddress(config.siteUrl)
  const products = await allProducts(String(config.catalogueApi))
  const kes = (minor: number) => `KES ${Math.round(minor / 100).toLocaleString('en-KE')}`
  const list = (category: string) =>
    products
      .filter(p => p.category?.handle === category)
      .map(p => {
        const { minimum, maximum } = p.price_range
        const price = minimum.amount === maximum.amount ? kes(minimum.amount) : `${kes(minimum.amount)} to ${kes(maximum.amount)}`
        return `- [${p.title}](${site}/products/${p.handle}/): ${price}, ${p.availability === 'in_stock' ? 'in stock' : 'sold out'}`
      })
      .join('\n')
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return `# Lensharz

> Baby and beauty shop in Nairobi CBD, Kenya, part of Hodari Stores. Prices are in Kenyan shillings.

- Address: Revlon Plaza, 2nd floor, Shop No. 2, Tubman Road, Nairobi
- Phone: 0720 870 431 (+254720870431)
- Ordering: on WhatsApp from any product page; the team confirms price, delivery and payment. Nothing is paid on the website.
- Instagram: https://www.instagram.com/lensharzbeautyproducts3
- TikTok: https://www.tiktok.com/@lenshazbeautyproducts

Prices and stock below are as of ${new Date().toISOString().slice(0, 10)}; each product page shows the current ones.

## Key facts

- Nappy sizes by baby weight (as printed on the packs): ${NAPPY_SIZES.map(s => `size ${s.size}: ${s.label}`).join('; ')}
- Products are sold in their original, sealed packs; baby items are never second-hand.
- Returns: report damaged, expired or wrong items within 48 hours for a replacement or refund. Unopened, sealed items can be returned within 7 days (buyer pays return delivery).

## Baby and kids

${list('baby-kids')}

## Beauty and personal care

${list('beauty-personal-care')}

## Pages

- [Nappy size guide](${site}/size-guide/): sizes by baby weight
- [Visit the shop](${site}/about/)
- [Returns and refunds](${site}/returns/)
- [Privacy](${site}/privacy/)
`
})
