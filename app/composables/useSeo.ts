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

/** A page's title and description, for search results and for link previews. */
export const usePageSeo = (title: string, description: string) =>
  useSeoMeta({ title, description, ogTitle: title, ogDescription: description, twitterCard: 'summary_large_image' })

/** The site's public address without a trailing slash. */
export const useSiteUrl = () => String(useRuntimeConfig().public.siteUrl).replace(/\/$/, '')
