// Real customer reviews only, published with the customer's permission. The reviews section shows
// an invitation to write one until this list has entries.
export interface Review {
  /** First name, or how the customer asked to be shown. */
  name: string
  text: string
  /** Optional: the customer's own photo, used with permission (a file in public/, e.g. "reviews/amina.webp"). */
  photo?: string
  /** YYYY-MM */
  month: string
  /** Optional: the product it is about (its address on the site, e.g. "cien"). */
  product?: string
}

export const REVIEWS: Review[] = []
