// Product photos are resized and converted to WebP by the Hodari image service, so a card
// downloads a sharp, right-sized picture (about a third of the original JPEG) instead of the
// full file shrunk by the browser.
const RESIZE_HOST = 'https://hodaristores.uk'

export const resized = (url: string, width: number): string =>
  url.startsWith(`${RESIZE_HOST}/`) ? `${RESIZE_HOST}/_ipx/w_${width}&f_webp&q_82/${url}` : url

/** 1x and 2x sources, so phones and retina screens get a crisp picture. */
export const srcset = (url: string, width: number): string =>
  `${resized(url, width)} 1x, ${resized(url, width * 2)} 2x`
