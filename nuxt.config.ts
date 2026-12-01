import tailwindcss from '@tailwindcss/vite'

// Lensharz: the baby and beauty shop's website, built as a static site (GitHub Pages).
// Pages are rendered at build time with the products of that moment (fast first paint, readable by
// search engines); in the browser the products, prices and stock are then refreshed live from the
// Hodari catalogue API, which allows this site's address to read the public catalogue.
const baseURL = process.env.NUXT_APP_BASE_URL ?? '/'
const siteUrl = (process.env.NUXT_PUBLIC_SITE_URL ?? 'https://sharlmon.github.io/lensharz-site').replace(/\/$/, '')
const catalogueApi = process.env.NUXT_PUBLIC_CATALOGUE_API ?? 'https://hodaristores.uk'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  // Pages are served as folders: link straight to the slash address, with no redirect on the way.
  experimental: { defaults: { nuxtLink: { trailingSlash: 'append' } } },
  vite: { plugins: [tailwindcss()] },
  runtimeConfig: {
    public: {
      catalogueApi,
      // The shop's public WhatsApp number in +254 form, set at build time (repository variable).
      whatsappNumber: process.env.NUXT_PUBLIC_WHATSAPP_NUMBER ?? '',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL ?? 'https://sharlmon.github.io/lensharz-site',
      // Google Search Console's verification code, if the owner uses the "HTML tag" method.
      googleVerification: process.env.NUXT_PUBLIC_GOOGLE_VERIFICATION ?? '',
      // GoatCounter site code for cookie-free visitor counts; empty means nothing is counted.
      goatcounter: process.env.NUXT_PUBLIC_GOATCOUNTER ?? ''
    }
  },
  app: {
    // '/lensharz-site/' on GitHub Pages; '/' once lensharz.shop points here.
    baseURL,
    head: {
      htmlAttrs: { lang: 'en-KE' },
      title: 'Lensharz: baby essentials and beauty in Nairobi',
      meta: [
        { name: 'description', content: 'Nappies, wipes and baby essentials, plus skincare and personal care favourites in Nairobi. Prices in KES, order on WhatsApp.' },
        { name: 'color-scheme', content: 'light' },
        { property: 'og:site_name', content: 'Lensharz' },
        { property: 'og:title', content: 'Lensharz: baby essentials and beauty in Nairobi' },
        { property: 'og:description', content: 'Nappies, baby essentials and beauty favourites. Prices in KES, order on WhatsApp.' },
        { property: 'og:image', content: `${siteUrl}/og-default.jpg` },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'referrer', content: 'strict-origin-when-cross-origin' },
        { name: 'theme-color', content: '#fffafb' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ],
      link: [
        { rel: 'icon', href: `${baseURL}favicon.ico`, sizes: '48x48' },
        { rel: 'icon', href: `${baseURL}favicon-32.png`, type: 'image/png', sizes: '32x32' },
        { rel: 'apple-touch-icon', href: `${baseURL}apple-touch-icon.png` },
        { rel: 'manifest', href: `${baseURL}site.webmanifest` },
        { rel: 'preconnect', href: 'https://hodaristores.uk' },
        { rel: 'dns-prefetch', href: 'https://hodaristores.uk' }
      ]
    }
  },
  nitro: { prerender: { crawlLinks: true, routes: ['/', '/baby', '/beauty', '/about', '/search', '/bag', '/returns', '/privacy', '/size-guide', '/videos', '/sitemap.xml', '/robots.txt', '/llms.txt'], failOnError: false } },
  // Local work: the dev server forwards catalogue calls to the live API (no CORS needed).
  $development: {
    runtimeConfig: { public: { catalogueApi: '' } },
    nitro: {
      devProxy: { '/api/v1/catalog': { target: 'https://hodaristores.uk/api/v1/catalog', changeOrigin: true } }
    }
  },
  typescript: { strict: true }
})
