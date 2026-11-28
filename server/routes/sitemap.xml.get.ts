const PAGES = ['/', '/baby/', '/beauty/', '/videos/', '/size-guide/', '/about/', '/returns/', '/privacy/']
const xml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export default defineEventHandler(async event => {
  const config = useRuntimeConfig(event).public
  const site = siteAddress(config.siteUrl)
  const products = await allProducts(String(config.catalogueApi))
  const urls = [
    ...PAGES.map(path => `<url><loc>${xml(site + path)}</loc></url>`),
    ...products.map(p => {
      const image = p.thumbnail ? `<image:image><image:loc>${xml(p.thumbnail.url)}</image:loc></image:image>` : ''
      return `<url><loc>${xml(`${site}/products/${p.handle}/`)}</loc>${image}</url>`
    })
  ]
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`
})
