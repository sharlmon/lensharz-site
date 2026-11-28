// Pages arrive with the products of build time; once the page is interactive, fetch today's
// prices and stock from the live catalogue (the visitor keeps seeing the page meanwhile).
export default defineNuxtPlugin(nuxtApp => {
  nuxtApp.hook('app:mounted', () => {
    void refreshNuxtData()
  })
})
