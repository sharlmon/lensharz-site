// Cookie-free visitor counts with GoatCounter: one tiny image request per page, only when a site
// code is configured, and never for visitors who ask not to be tracked.
export default defineNuxtPlugin(nuxtApp => {
  const code = String(useRuntimeConfig().public.goatcounter || '')
  if (!/^[a-z0-9-]{2,50}$/.test(code)) return
  const optedOut =
    navigator.doNotTrack === '1' || (navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl === true
  if (optedOut || location.hostname === 'localhost') return
  const router = useRouter()
  let last = ''
  const count = () => {
    const path = router.currentRoute.value.path
    if (path === last) return
    last = path
    const query = new URLSearchParams({ p: path, t: document.title, r: document.referrer, rnd: Math.random().toString(36).slice(2) })
    new Image().src = `https://${code}.goatcounter.com/count?${query}`
  }
  nuxtApp.hook('page:finish', () => { setTimeout(count, 300) })
  nuxtApp.hook('app:mounted', () => { setTimeout(count, 300) })
})
