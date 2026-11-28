import type { AsyncDataOptions } from '#app'

/**
 * useAsyncData that never empties the page: if a live refresh fails (no network, API busy),
 * the products already shown (from build time or the last good fetch) stay on screen.
 */
export const useLiveData = <T>(
  key: string | (() => string),
  fetcher: () => Promise<T>,
  options: AsyncDataOptions<T> = {}
) => {
  const keyOf = () => (typeof key === 'function' ? key() : key)
  return useAsyncData<T>(
    key,
    async () => {
      try {
        return await fetcher()
      } catch (error) {
        const previous = useNuxtData<T>(keyOf()).data.value
        if (previous != null) return previous
        throw error
      }
    },
    options
  )
}
