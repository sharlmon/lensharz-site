// TikTok shows the latest videos by itself. Instagram only allows showing posts you pick:
// paste post addresses here (https://www.instagram.com/p/XXXXXXXX/) to show them on the home page.
export const TIKTOK_HANDLE = 'lenshazbeautyproducts'
export const INSTAGRAM_POSTS: string[] = []

// Videos on the home page, newest first. With `file` (in public/videos/) the video plays in the
// site's own player; otherwise TikTok's player loads when the visitor taps it. `cover` is a 540x960
// picture in public/videos/.
export interface ShopVideo {
  title: string
  tiktokId: string
  cover: string
  file?: string
  seconds: number
}

export const VIDEOS: ShopVideo[] = [
  { title: 'New stock alert', tiktokId: '7709870730032205108', cover: 'new-stock-alert.jpg', seconds: 30 },
  { title: 'Order going out', tiktokId: '7706279187899796756', cover: 'order-going-out.jpg', file: 'order-going-out.mp4', seconds: 50 },
  { title: 'Pack this order with me', tiktokId: '7706574537290288404', cover: 'pack-this-order.jpg', seconds: 55 },
  { title: 'Rascals nappies', tiktokId: '7704065447435570453', cover: 'rascals-nappies.jpg', seconds: 17 },
  { title: 'Rice and niacinamide routine', tiktokId: '7689518852492872967', cover: 'rice-niacinamide.jpg', seconds: 32 }
]
