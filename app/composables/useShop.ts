export const SHOP = {
  name: 'Lensharz',
  address: 'Revlon Plaza, 2nd floor, Shop No. 2, Nairobi',
  partOf: 'Hodari Stores',
  phone: { display: '0720 870 431', href: 'tel:+254720870431' },
  socials: [
    { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/lensharzbeautyproducts3' },
    { name: 'TikTok', icon: 'tiktok', url: 'https://www.tiktok.com/@lenshazbeautyproducts' }
  ],
  // Revlon Plaza, Tubman Road, Nairobi CBD (OpenStreetMap)
  location: { lat: -1.2822154, lng: 36.8210691 },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Revlon+Plaza%2C+Tubman+Road%2C+Nairobi',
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
    lines.push(`  ${site}/products/${product.handle}/`)
  }
  const link = whatsappLink(
    ['Hello Lensharz, I would like to order:', ...lines, `Total: ${formatKes(total)}`, 'Please confirm delivery and payment.'].join('\n')
  )
  if (!link) throw new Error('no-number')
  return link
}

/** A WhatsApp message to the shop (null while no number is set). */
export const shopMessageLink = (message: string) => whatsappLink(message)

/** The public address of a page on this site, for sharing. */
export const publicUrl = (path: string) =>
  `${String(useRuntimeConfig().public.siteUrl).replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`
