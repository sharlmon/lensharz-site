// Product photos are resized and converted to WebP by the Hodari image service, so a card
// downloads a sharp, right-sized picture (about a third of the original JPEG) instead of the
// full file shrunk by the browser.
const RESIZE_HOST = 'https://hodaristores.uk'

export const resized = (url: string, width: number): string =>
  url.startsWith(`${RESIZE_HOST}/`) ? `${RESIZE_HOST}/_ipx/w_${width}&f_webp&q_76/${url}` : url

/** 1x and 2x sources, for pictures shown at a fixed size. */
export const srcset = (url: string, width: number): string =>
  `${resized(url, width)} 1x, ${resized(url, width * 2)} 2x`

/** Several widths, so the browser picks the smallest that is sharp on this screen (use with `sizes`). */
export const widthset = (url: string, widths: number[]): string | undefined =>
  url.startsWith(`${RESIZE_HOST}/`) ? widths.map(w => `${resized(url, w)} ${w}w`).join(', ') : undefined

// Pictures in public/videos/ that also have small WebP copies (NAME-360.webp, -480, -720). A new
// picture works without them; add the copies and its name here to make it load faster.
const SMALL_COPIES = new Set(['hero-new-stock', 'new-stock-alert', 'order-going-out', 'pack-this-order', 'rascals-nappies', 'rice-niacinamide'])

/** The srcset of a local cover picture, or nothing when it has no small copies. */
export const coverSet = (path: string): string | undefined => {
  const name = /videos\/([a-z0-9-]+)\.jpg$/.exec(path)?.[1]
  if (!name || !SMALL_COPIES.has(name)) return undefined
  const stem = path.slice(0, -4)
  return [360, 480, 720].map(w => `${stem}-${w}.webp ${w}w`).join(', ')
}
