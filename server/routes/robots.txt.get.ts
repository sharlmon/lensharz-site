// Search engines and AI assistants are welcome. (Crawlers only read this file at the top of a
// domain, so it takes effect once the site has its own domain.)
export default defineEventHandler(event => {
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return `User-agent: *\nAllow: /\n\nSitemap: ${siteAddress(useRuntimeConfig(event).public.siteUrl)}/sitemap.xml\n`
})
