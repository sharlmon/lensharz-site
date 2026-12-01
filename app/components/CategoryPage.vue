<script setup lang="ts">
import type { ProductCard as Card } from '~/utils/types'
import { BEAUTY_NEEDS, BEAUTY_TAGS, NAPPY_SIZES, nappySize } from '~/data/products'

const props = defineProps<{
  category: 'baby-kids' | 'beauty-personal-care'
  eyebrow: string
  title: string
  intro: string
  tone: 'mint' | 'blush'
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

const { data: filters } = await useLiveData(`filters-${props.category}`, () => getFilters(props.category))
const { data: page, status } = await useLiveData(
  () => `list-${props.category}-${brand.value ?? ''}-${sort.value}`,
  () => searchCatalogue({ category: props.category, brand: brand.value, sort: sort.value, limit: 100 })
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
      limit: 100,
      cursor: cursor.value
    })
    extra.value.push(...next.items)
    cursor.value = next.pageInfo.nextCursor ?? null
  } finally {
    loadingMore.value = false
  }
}
const loaded = computed(() => [...(page.value?.items ?? []), ...extra.value])

// Extra filters: nappies by size, beauty by what the pack says it is for.
const size = computed(() => Number(route.query.size) || undefined)
const need = computed(() => BEAUTY_NEEDS.find(n => n.key === route.query.need)?.key)
const sizeOptions = computed(() =>
  props.category === 'baby-kids'
    ? NAPPY_SIZES.map(s => s.size).filter(n => loaded.value.some(p => nappySize(p.title) === n))
    : []
)
const needOptions = computed(() =>
  props.category === 'beauty-personal-care'
    ? BEAUTY_NEEDS.filter(n => loaded.value.some(p => BEAUTY_TAGS[p.handle]?.includes(n.key)))
    : []
)
const products = computed(() =>
  loaded.value.filter(
    p =>
      (props.category !== 'baby-kids' || !size.value || nappySize(p.title) === size.value) &&
      (props.category !== 'beauty-personal-care' || !need.value || BEAUTY_TAGS[p.handle]?.includes(need.value))
  )
)
const site = useSiteUrl()
const path = props.category === 'baby-kids' ? '/baby' : '/beauty'
const faq = computed(() => categoryFaq(props.category, loaded.value))
useJsonLd('page', () => [
  breadcrumbData(site, [[props.title, path]]),
  itemListData(site, loaded.value),
  ...(faq.value.length ? [faqData(faq.value)] : [])
])

const chip = (active: boolean) => [
  'shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium ring-1 transition',
  active ? `${toneClasses.value} ring-transparent` : 'bg-white text-ink-soft ring-line hover:ring-rose'
]

const setQuery = (patch: Record<string, string | undefined>) =>
  router.replace({ query: { ...route.query, ...patch } })

const toneClasses = computed(() =>
  props.tone === 'mint' ? 'bg-mint text-mint-deep' : 'bg-blush text-blush-deep'
)
</script>

<template>
  <div>
    <section :class="['border-b border-line', tone === 'mint' ? 'bg-mint/60' : 'bg-blush/60']">
      <div class="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <p
          :class="[
            'eyebrow',
            tone === 'mint' ? 'text-mint-deep' : 'text-blush-deep'
          ]"
        >
          {{ eyebrow }}
        </p>
        <h1 class="mt-1.5 text-3xl text-ink sm:text-4xl">{{ title }}</h1>
        <p class="mt-2 max-w-xl text-[15px] text-ink-soft">{{ intro }}</p>
      </div>
    </section>

    <div class="mx-auto max-w-6xl px-4 sm:px-6">
      <div class="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          class="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
          role="group"
          aria-label="Brand"
        >
          <button
            type="button"
            :class="[
              'shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium ring-1 transition',
              !brand
                ? `${toneClasses} ring-transparent`
                : 'bg-white text-ink-soft ring-line hover:ring-rose'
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
              'shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium ring-1 transition',
              brand === item.value
                ? `${toneClasses} ring-transparent`
                : 'bg-white text-ink-soft ring-line hover:ring-rose'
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
            class="min-h-10 rounded-full border-0 bg-white px-4 text-sm text-ink ring-1 ring-line"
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

      <div
        v-if="sizeOptions.length || needOptions.length"
        class="-mx-4 mb-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
        role="group"
        :aria-label="sizeOptions.length ? 'Nappy size' : 'Skin need'"
      >
        <span class="eyebrow shrink-0 text-ink-soft">{{ sizeOptions.length ? 'Size' : 'For' }}</span>
        <button type="button" :class="chip(sizeOptions.length ? !size : !need)" @click="setQuery({ size: undefined, need: undefined })">
          Any
        </button>
        <button v-for="n in sizeOptions" :key="`s${n}`" type="button" :class="chip(size === n)" :aria-pressed="size === n" @click="setQuery({ size: String(n) })">
          {{ n }}
        </button>
        <button v-for="n in needOptions" :key="n.key" type="button" :class="chip(need === n.key)" :aria-pressed="need === n.key" @click="setQuery({ need: n.key })">
          {{ n.label }}
        </button>
        <NuxtLink
          v-if="sizeOptions.length"
          to="/size-guide"
          class="ml-auto shrink-0 text-sm font-semibold text-rose-deep underline underline-offset-4"
          >Which size?</NuxtLink
        >
      </div>

      <p v-if="status === 'error'" class="py-10 text-center text-ink-soft">
        We could not load the products. Please try again shortly.
      </p>
      <p
        v-else-if="!products.length && status !== 'pending'"
        class="py-10 text-center text-ink-soft"
      >
        {{ size || need ? 'Nothing matches this filter yet. Try "Any".' : 'No products here yet.' }}
      </p>
      <div v-else class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <ProductCard v-for="product in products" :key="product.id" :product="product" />
      </div>

      <div v-if="cursor" class="mt-6 text-center">
        <button
          type="button"
          class="min-h-12 rounded-full bg-white px-8 text-sm font-semibold text-ink ring-1 ring-line hover:ring-rose disabled:opacity-60"
          :disabled="loadingMore"
          @click="loadMore"
        >
          {{ loadingMore ? 'Loading…' : 'Show more' }}
        </button>
      </div>

      <section v-if="faq.length" class="mx-auto mt-12 max-w-3xl">
        <h2 class="text-2xl text-ink">Questions</h2>
        <div class="mt-3"><FaqAccordion :items="faq" /></div>
      </section>
    </div>
  </div>
</template>
