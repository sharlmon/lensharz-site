<script setup lang="ts">

useSeoMeta({ title: 'Search | Lensharz', robots: 'noindex, follow' })
const route = useRoute()
const router = useRouter()
const term = ref(typeof route.query.q === 'string' ? route.query.q : '')
const q = computed(() => (typeof route.query.q === 'string' ? route.query.q.trim() : ''))
const { data, status } = await useLiveData(
  () => `search-${q.value}`,
  () => (q.value ? searchCatalogue({ q: q.value, limit: 24 }) : Promise.resolve(null))
)
const submit = () => router.replace({ query: term.value.trim() ? { q: term.value.trim() } : {} })
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-7 sm:px-6">
    <h1 class="text-3xl text-ink">Search</h1>
    <form class="mt-6 flex max-w-xl gap-2" role="search" @submit.prevent="submit">
      <label for="q" class="sr-only">Search Lensharz</label>
      <input
        id="q"
        v-model="term"
        type="search"
        maxlength="120"
        placeholder="Nappies, wipes, face wash…"
        class="min-h-12 flex-1 rounded-full border-0 bg-white px-5 text-ink ring-1 ring-line placeholder:text-ink-soft/70 focus:ring-2 focus:ring-rose"
      />
      <button
        type="submit"
        class="min-h-12 rounded-full bg-ink px-6 text-sm font-semibold text-cream"
      >
        Search
      </button>
    </form>
    <p v-if="q && status !== 'pending'" class="mt-8 text-sm text-ink-soft">
      {{ data?.items.length ?? 0 }} result{{ data?.items.length === 1 ? '' : 's' }} for "{{ q }}"
    </p>
    <div v-if="data?.items.length" class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      <ProductCard v-for="product in data.items" :key="product.id" :product="product" />
    </div>
    <p v-else-if="q && status !== 'pending'" class="mt-6 text-ink-soft">
      Nothing matched. Try a brand or a product type.
    </p>
  </div>
</template>
