// The parts of the Hodari public catalogue API this site uses (amounts are cents of a shilling).
export interface Money { amount: number; currency: string }
export interface Media { url: string; alt?: string | null }
export interface Variant { id: string; title: string; options: { name: string; value: string }[]; price: Money; available: boolean; image_url?: string }
export interface ProductCard {
  id: string
  handle: string
  title: string
  description?: string | null
  category?: { handle: string; name: string } | null
  thumbnail?: Media | null
  price_range: { minimum: Money; maximum: Money }
  availability: 'in_stock' | 'out_of_stock'
  condition?: string | null
  variants: Variant[]
}
export interface ProductDetail extends ProductCard {
  images: Media[]
  facts?: {
    specs: { label: string; value: string }[]
    lists: { title: string; items: string[] }[]
    notes: { title: string; body: string }[]
  } | null
}
export interface CataloguePage { items: ProductCard[]; pageInfo: { hasMore: boolean; nextCursor?: string | null } }
export interface CatalogueFilters { brands: { value: string; count: number }[] }
