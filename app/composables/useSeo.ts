/** Adds schema.org data to the page (kept up to date when live prices arrive). */
export const useJsonLd = (key: string, nodes: () => object[]) => {
  useHead({
    script: [
      {
        key: `ld-${key}`,
        type: 'application/ld+json',
        // "<" is escaped so text from the catalogue can never close the script tag.
        innerHTML: computed(() => JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes() }).replace(/</g, '\\u003c'))
      }
    ]
  })
}

/** The site's public address without a trailing slash. */
export const useSiteUrl = () => String(useRuntimeConfig().public.siteUrl).replace(/\/$/, '')
