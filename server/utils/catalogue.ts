import type { CataloguePage, ProductCard } from '../../app/utils/types'

/** Every Lensharz product, read while the site is being built (for the sitemap and llms.txt). */
export const allProducts = async (api: string): Promise<ProductCard[]> => {
  const items: ProductCard[] = []
  for (const category of ['baby-kids', 'beauty-personal-care']) {
    let cursor: string | undefined
    do {
      const page: CataloguePage = await $fetch<CataloguePage>(`${api || 'https://hodaristores.uk'}/api/v1/catalog/search`, {
        query: { category, limit: 100, ...(cursor ? { cursor } : {}) }
      })
      items.push(...page.items)
      cursor = page.pageInfo.nextCursor ?? undefined
    } while (cursor)
  }
  return items
}

export const siteAddress = (value: unknown) => String(value).replace(/\/$/, '')
