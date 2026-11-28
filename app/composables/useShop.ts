export const SHOP = {
  name: 'Lensharz',
  address: 'Revlon Plaza, 2nd floor, Nairobi',
  partOf: 'Hodari Stores',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Revlon+Plaza%2C+Nairobi+CBD',
  mapsEmbed: 'https://maps.google.com/maps?q=Revlon%20Plaza%2C%20Nairobi%20CBD&z=17&output=embed'
} as const

/** A file in /public, with the site's base path (GitHub Pages serves the site under /lensharz-site/). */
export const asset = (path: string) => `${useRuntimeConfig().app.baseURL}${path.replace(/^\//, '')}`

const whatsappLink = (message: string): string | null => {
  const number = String(useRuntimeConfig().public.whatsappNumber || '')
  if (!/^\+254[1-9]\d{8}$/.test(number)) return null
  const url = new URL('https://wa.me')
  url.pathname = number.slice(1)
  url.searchParams.set('text', message)
  return url.toString()
}

export const contactLink = () => whatsappLink('Hello Lensharz, I have a question about a product.')

/**
 * The order message, with titles and prices read fresh from the catalogue (never from what is
 * saved in the bag), so the shop sees today's price.
 */
export const orderLink = async (items: { handle: string; variantId: string; quantity: number }[]) => {
  const site = String(useRuntimeConfig().public.siteUrl).replace(/\/$/, '')
  const lines: string[] = []
  let total = 0
  for (const item of items) {
    const product = await getProduct(item.handle)
    const variant = product?.variants.find(v => v.id === item.variantId)
    if (!product || !variant) throw new Error('unavailable')
    total += variant.price.amount * item.quantity
    const size = variant.title !== 'Default' ? ` (${variant.title})` : ''
    lines.push(`- ${item.quantity} x ${product.title}${size}: ${formatKes(variant.price.amount * item.quantity)}`)
    lines.push(`  ${site}/products/${product.handle}`)
  }
  const link = whatsappLink(
    ['Hello Lensharz, I would like to order:', ...lines, `Total: ${formatKes(total)}`, 'Please confirm delivery and payment.'].join('\n')
  )
  if (!link) throw new Error('no-number')
  return link
}
