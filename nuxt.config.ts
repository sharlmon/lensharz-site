// Lensharz: the baby and beauty shop's website, built as a static site (GitHub Pages).
// Products, prices and stock load live in the browser from the Hodari catalogue API, which allows
// this site's address to read the public catalogue (read-only, no cookies).
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  ssr: false,
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  ui: { colorMode: false },
  icon: { fallbackToApi: false, clientBundle: { scan: true } },
  fonts: {
    providers: { adobe: false, bunny: false, fontshare: false, fontsource: false, google: false, googleicons: false, npm: false }
  },
  runtimeConfig: {
    public: {
      catalogueApi: process.env.NUXT_PUBLIC_CATALOGUE_API ?? 'https://hodaristores.uk',
      // The shop's public WhatsApp number in +254 form, set at build time (repository variable).
      whatsappNumber: process.env.NUXT_PUBLIC_WHATSAPP_NUMBER ?? '',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL ?? 'https://sharlmon.github.io/lensharz-site'
    }
  },
  app: {
    // '/lensharz-site/' on GitHub Pages; '/' once lensharz.shop points here.
    baseURL: process.env.NUXT_APP_BASE_URL ?? '/',
    head: {
      htmlAttrs: { lang: 'en-KE' },
      title: 'Lensharz: baby essentials and beauty in Nairobi',
      meta: [
        { name: 'description', content: 'Nappies, wipes and baby essentials, plus skincare and personal care favourites in Nairobi. Prices in KES, order on WhatsApp.' },
        { name: 'color-scheme', content: 'light' },
        { name: 'referrer', content: 'strict-origin-when-cross-origin' },
        { name: 'theme-color', content: '#fbf7f0' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ],
      link: [{ rel: 'icon', href: `${process.env.NUXT_APP_BASE_URL ?? '/'}favicon.ico`, sizes: '48x48' }]
    }
  },
  // Local work: the dev server forwards catalogue calls to the live API (no CORS needed).
  $development: {
    runtimeConfig: { public: { catalogueApi: '' } },
    nitro: {
      // @ts-expect-error nitro's dev-only option is missing from Nuxt's merged config type
      devProxy: { '/api/v1/catalog': { target: 'https://hodaristores.uk/api/v1/catalog', changeOrigin: true } }
    }
  },
  typescript: { strict: true }
})
