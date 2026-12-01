// Structured data (schema.org) so search engines and AI assistants can read the shop's facts.
// Everything here repeats what visitors can see; no ratings or reviews are invented.
import type { ProductCard, ProductDetail } from '~/utils/types'

export const SITE_NAME = 'Lensharz'
const BRANDS = ['Lupilu', 'Fred & Flo', 'Little Angels', 'Face Facts', 'Bonnyhill', 'Lacura', 'Cien', 'Simple']

/** "Title | Lensharz", dropping the shop name when it would be cut off in search results. */
export const pageTitle = (title: string) => (title.length <= 49 ? `${title} | ${SITE_NAME}` : title)

/** "<product> price in Kenya", or the product's own name when that would be cut off. */
export const productTitle = (title: string) => {
  const long = `${title} price in Kenya`
  return long.length <= 60 ? pageTitle(long) : pageTitle(title)
}

/** What a shopper wants first (price, shop, how to order), then the catalogue's own words. */
export const productDescription = (title: string, price: string, about?: string | null) => {
  const text = `${title}: ${price} at Lensharz, Nairobi. Order on WhatsApp. ${(about ?? '').split('\n')[0]}`.trim()
  return text.length <= 160 ? text : `${text.slice(0, 157).replace(/\s+\S*$/, '')}…`
}

/** Pages are served as folders, so their one true address ends with a slash. */
export const withSlash = (path: string) => (path.endsWith('/') ? path : `${path}/`)

export const storeData = (site: string, shop: { phone: string; lat: number; lng: number; map: string; socials: string[] }) => ({
  '@type': 'Store',
  '@id': `${site}/#store`,
  name: SITE_NAME,
  description: 'Baby and beauty shop in Nairobi CBD selling nappies, baby essentials, face washes and personal care products.',
  url: `${site}/`,
  telephone: shop.phone,
  image: `${site}/og-default.jpg`,
  logo: `${site}/brands/lensharz-logo-v1-640.png`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Revlon Plaza, 2nd floor, Shop No. 2, Tubman Road',
    addressLocality: 'Nairobi',
    addressCountry: 'KE'
  },
  geo: { '@type': 'GeoCoordinates', latitude: shop.lat, longitude: shop.lng },
  hasMap: shop.map,
  areaServed: 'Nairobi',
  currenciesAccepted: 'KES',
  sameAs: shop.socials,
  parentOrganization: { '@type': 'Organization', name: 'Hodari Stores', url: 'https://hodaristores.uk/' }
})

export const websiteData = (site: string) => ({
  '@type': 'WebSite',
  '@id': `${site}/#website`,
  name: SITE_NAME,
  url: `${site}/`,
  inLanguage: 'en-KE',
  publisher: { '@id': `${site}/#store` },
  potentialAction: {
    '@type': 'SearchAction',
    target: `${site}/search/?q={search_term_string}`,
    'query-input': 'required name=search_term_string'
  }
})

export const faqData = (items: ReadonlyArray<{ question: string; answer: string }>) => ({
  '@type': 'FAQPage',
  mainEntity: items.map(item => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer }
  }))
})

/** Pass [name, path] pairs after the home page. */
export const breadcrumbData = (site: string, trail: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'] as [string, string], ...trail].map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: `${site}${withSlash(path)}`
  }))
})

export const itemListData = (site: string, products: ProductCard[]) => ({
  '@type': 'ItemList',
  itemListElement: products.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: p.title,
    url: `${site}/products/${p.handle}/`
  }))
})

export const productData = (site: string, p: ProductDetail) => {
  const url = `${site}/products/${p.handle}/`
  const brand = BRANDS.find(name => p.title.startsWith(name))
  const offers = p.variants.map(v => ({
    '@type': 'Offer',
    ...(p.variants.length > 1 ? { name: v.title } : {}),
    url,
    price: String(v.price.amount / 100),
    priceCurrency: 'KES',
    availability: `https://schema.org/${v.available ? 'InStock' : 'OutOfStock'}`,
    ...(p.condition === 'new' ? { itemCondition: 'https://schema.org/NewCondition' } : {}),
    seller: { '@id': `${site}/#store` },
    // Unopened, sealed items: 7 days, the buyer pays the return delivery (see /returns/).
    hasMerchantReturnPolicy: {
      '@type': 'MerchantReturnPolicy',
      applicableCountry: 'KE',
      returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
      merchantReturnDays: 7,
      returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility',
      merchantReturnLink: `${site}/returns/`
    }
  }))
  return {
    '@type': 'Product',
    '@id': `${url}#product`,
    name: p.title,
    description: p.description ?? undefined,
    url,
    image: p.images.map(i => i.url),
    category: p.category?.name,
    ...(brand ? { brand: { '@type': 'Brand', name: brand } } : {}),
    offers: offers.length === 1 ? offers[0] : offers
  }
}
