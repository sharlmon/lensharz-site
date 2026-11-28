<script setup lang="ts">
import type { ProductCard as Card } from '~/utils/types'

const props = defineProps<{
  category: 'baby-kids' | 'beauty-personal-care'
  eyebrow: string
  title: string
  intro: string
  tone: 'sage' | 'blush'
}>()

const route = useRoute()
const router = useRouter()
const brand = computed(() =>
  typeof route.query.brand === 'string' ? route.query.brand : undefined
)
const sort = computed(() =>
  ['price_asc', 'price_desc'].includes(String(route.query.sort))
    ? String(route.query.sort)
    : 'newest'
)

const { data: filters } = await useAsyncData(`filters-${props.category}`, () => getFilters(props.category))
const { data: page, status } = await useAsyncData(
  () => `list-${props.category}-${brand.value ?? ''}-${sort.value}`,
  () => searchCatalogue({ category: props.category, brand: brand.value, sort: sort.value, limit: 24 })
)

const extra = ref<Card[]>([])
const cursor = ref<string | null>(null)
watch(
  page,
  value => {
    extra.value = []
    cursor.value = value?.pageInfo.nextCursor ?? null
  },
  { immediate: true }
)
const loadingMore = ref(false)
const loadMore = async () => {
  if (!cursor.value) return
  loadingMore.value = true
  try {
    const next = await searchCatalogue({
      category: props.category,
      brand: brand.value,
      sort: sort.value,
      limit: 24,
      cursor: cursor.value
    })
    extra.value.push(...next.items)
    cursor.value = next.pageInfo.nextCursor ?? null
  } finally {
    loadingMore.value = false
  }
}
const products = computed(() => [...(page.value?.items ?? []), ...extra.value])

const setQuery = (patch: Record<string, string | undefined>) =>
  router.replace({ query: { ...route.query, ...patch } })

const toneClasses = computed(() =>
  props.tone === 'sage' ? 'bg-sage text-sage-deep' : 'bg-blush text-blush-deep'
)
</script>

<template>
  <div>
    <section :class="['border-b border-line', tone === 'sage' ? 'bg-sage/60' : 'bg-blush/60']">
      <div class="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <p
          :class="[
            'text-xs font-semibold uppercase tracking-[0.2em]',
            tone === 'sage' ? 'text-sage-deep' : 'text-blush-deep'
          ]"
        >
          {{ eyebrow }}
        </p>
        <h1 class="mt-3 text-4xl text-ink sm:text-5xl">{{ title }}</h1>
        <p class="mt-4 max-w-xl text-ink-soft">{{ intro }}</p>
      </div>
    </section>

    <div class="mx-auto max-w-6xl px-4 sm:px-6">
      <div class="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
        <div
          class="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
          role="group"
          aria-label="Brand"
        >
          <button
            type="button"
            :class="[
              'shrink-0 rounded-full px-4 py-2 text-sm font-medium ring-1 transition',
              !brand
                ? `${toneClasses} ring-transparent`
                : 'bg-white text-ink-soft ring-line hover:ring-gold'
            ]"
            :aria-pressed="!brand"
            @click="setQuery({ brand: undefined })"
          >
            All
          </button>
          <button
            v-for="item in filters?.brands ?? []"
            :key="item.value"
            type="button"
            :class="[
              'shrink-0 rounded-full px-4 py-2 text-sm font-medium ring-1 transition',
              brand === item.value
                ? `${toneClasses} ring-transparent`
                : 'bg-white text-ink-soft ring-line hover:ring-gold'
            ]"
            :aria-pressed="brand === item.value"
            @click="setQuery({ brand: item.value })"
          >
            {{ item.value }} <span class="text-xs opacity-60">{{ item.count }}</span>
          </button>
        </div>
        <label class="flex items-center gap-2 text-sm text-ink-soft">
          Sort
          <select
            :value="sort"
            class="min-h-11 rounded-full border-0 bg-white px-4 text-sm text-ink ring-1 ring-line"
            @change="
              setQuery({
                sort:
                  ($event.target as HTMLSelectElement).value === 'newest'
                    ? undefined
                    : ($event.target as HTMLSelectElement).value
              })
            "
          >
            <option value="newest">Newest</option>
            <option value="price_asc">Price, low to high</option>
            <option value="price_desc">Price, high to low</option>
          </select>
        </label>
      </div>

      <p v-if="status === 'error'" class="py-16 text-center text-ink-soft">
        We could not load the products. Please try again shortly.
      </p>
      <p
        v-else-if="!products.length && status !== 'pending'"
        class="py-16 text-center text-ink-soft"
      >
        No products here yet.
      </p>
      <div v-else class="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        <ProductCard v-for="product in products" :key="product.id" :product="product" />
      </div>

      <div v-if="cursor" class="mt-10 text-center">
        <button
          type="button"
          class="min-h-12 rounded-full bg-white px-8 text-sm font-semibold text-ink ring-1 ring-line hover:ring-gold disabled:opacity-60"
          :disabled="loadingMore"
          @click="loadMore"
        >
          {{ loadingMore ? 'Loading…' : 'Show more' }}
        </button>
      </div>
    </div>
  </div>
</template>
