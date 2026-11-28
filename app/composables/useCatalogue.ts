import type { CataloguePage, CatalogueFilters, ProductDetail } from '~/utils/types'

export const LENSHARZ_CATEGORIES = ['baby-kids', 'beauty-personal-care'] as const
export type LensharzCategory = (typeof LENSHARZ_CATEGORIES)[number]
export const isLensharzCategory = (value: unknown): value is LensharzCategory =>
  typeof value === 'string' && (LENSHARZ_CATEGORIES as readonly string[]).includes(value)

const api = () => useRuntimeConfig().public.catalogueApi as string

type SearchQuery = { category?: LensharzCategory; q?: string; brand?: string; sort?: string; cursor?: string; limit?: number }

/** Lensharz products only: one category, or both merged when none is given. */
export const searchCatalogue = async (query: SearchQuery): Promise<CataloguePage> => {
  const clean = Object.fromEntries(Object.entries(query).filter(([, v]) => v !== undefined && v !== ''))
  if (query.category) return $fetch<CataloguePage>(`${api()}/api/v1/catalog/search`, { query: clean })
  const pages = await Promise.all(
    LENSHARZ_CATEGORIES.map(category =>
      $fetch<CataloguePage>(`${api()}/api/v1/catalog/search`, { query: { ...clean, category, cursor: undefined } })
    )
  )
  return { items: pages.flatMap(p => p.items), pageInfo: { hasMore: false, nextCursor: null } }
}

export const getFilters = (category: LensharzCategory) =>
  $fetch<CatalogueFilters>(`${api()}/api/v1/catalog/filters`, { query: { category } })

/** A product, or null when it does not exist or is not a Lensharz product. */
export const getProduct = async (handle: string): Promise<ProductDetail | null> => {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(handle)) return null
  try {
    const product = await $fetch<ProductDetail>(`${api()}/api/v1/catalog/products/${handle}`)
    return isLensharzCategory(product.category?.handle) ? product : null
  } catch {
    return null
  }
}
