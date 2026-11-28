/** Prices from the catalogue are in cents of a shilling; shown as whole shillings. */
export const formatKes = (minor: number): string =>
  `KES ${Math.round(minor / 100).toLocaleString('en-KE')}`

export const categoryPath = (handle: string | null | undefined): string =>
  handle === 'beauty-personal-care' ? '/beauty' : '/baby'
