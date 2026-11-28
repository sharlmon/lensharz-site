<script setup lang="ts">
import { NAPPY_SIZES, nappySize } from '~/data/products'

useSeoMeta({
  title: 'Nappy size guide by baby weight | Lensharz',
  description: "Enter your baby's weight and see which nappy sizes fit, using the weight ranges printed on the Lupilu, Fred & Flo and Little Angels packs."
})

const answers = NAPPY_SIZES.map(s => ({
  question: `What weight is size ${s.size} nappy for?`,
  answer: `Size ${s.size} nappies fit babies of ${s.label}, based on the ranges printed on the packs Lensharz sells. Ranges differ a little between brands, so check the pack.`
}))
const site = useSiteUrl()
useJsonLd('page', () => [faqData(answers), breadcrumbData(site, [['Nappy size guide', '/size-guide']])])

const weight = ref<number | ''>('')
const { data } = await useLiveData('size-guide', () => searchCatalogue({ category: 'baby-kids', limit: 100 }))
const nappies = computed(() => (data.value?.items ?? []).filter(p => nappySize(p.title) !== null))
const kg = computed(() => (typeof weight.value === 'number' && weight.value >= 1 && weight.value <= 40 ? weight.value : null))
const matches = computed(() => (kg.value === null ? [] : NAPPY_SIZES.filter(s => kg.value! >= s.min && kg.value! <= s.max)))
// "size 2", "size 2 or 3", "size 2, 3 or 4"
const sizeText = computed(() => {
  const n = matches.value.map(s => s.size)
  return n.length < 2 ? `size ${n[0]}` : `size ${n.slice(0, -1).join(', ')} or ${n.at(-1)}`
})
const matching = computed(() => nappies.value.filter(p => matches.value.some(s => s.size === nappySize(p.title))))
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 py-7 sm:px-6 sm:py-9">
    <p class="eyebrow text-sage-deep">Baby &amp; Kids</p>
    <h1 class="mt-2 text-3xl sm:text-4xl">Nappy size guide</h1>
    <p class="mt-3 max-w-xl leading-7 text-ink-soft">
      Enter your baby's weight. We use the weight ranges printed on the packs we sell.
    </p>

    <div class="mt-5 rounded-2xl bg-white p-5 ring-1 ring-line">
      <label for="weight" class="text-sm font-semibold text-ink">Baby's weight in kilograms</label>
      <div class="mt-2 flex items-center gap-2">
        <input
          id="weight"
          v-model.number="weight"
          type="number"
          inputmode="decimal"
          min="1"
          max="40"
          step="0.1"
          placeholder="e.g. 6.5"
          class="min-h-12 w-40 rounded-full border-0 bg-cream px-5 text-lg ring-1 ring-line focus:ring-2 focus:ring-gold"
        />
        <span class="text-ink-soft">kg</span>
      </div>
      <div class="mt-4" aria-live="polite">
        <p v-if="kg === null" class="text-sm text-ink-soft">Type a weight to see the sizes that fit.</p>
        <template v-else-if="matches.length">
          <p class="text-ink">
            At <strong>{{ kg }} kg</strong>, the fit is
            <strong>{{ sizeText }}</strong>.
          </p>
          <p v-if="matches.length > 1" class="mt-1 text-sm text-ink-soft">
            Your baby is where sizes overlap. Start with the smaller one; if it feels tight or leaks, move up.
          </p>
        </template>
        <p v-else class="text-ink">We are not sure for this weight. Message us on WhatsApp and we will help.</p>
      </div>
    </div>

    <div v-if="matching.length" class="mt-6">
      <h2 class="text-2xl">Nappies in your size</h2>
      <div class="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <ProductCard v-for="product in matching" :key="product.id" :product="product" />
      </div>
    </div>

    <h2 class="mt-8 text-2xl">All sizes</h2>
    <table class="mt-3 w-full overflow-hidden rounded-2xl bg-white text-sm ring-1 ring-line">
      <thead class="bg-cream-deep text-left">
        <tr>
          <th class="px-4 py-2.5 font-semibold">Size</th>
          <th class="px-4 py-2.5 font-semibold">Baby's weight</th>
          <th class="px-4 py-2.5"><span class="sr-only">Shop</span></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="s in NAPPY_SIZES" :key="s.size" class="border-t border-line">
          <td class="px-4 py-2.5 font-medium">Size {{ s.size }}</td>
          <td class="px-4 py-2.5 text-ink-soft">{{ s.label }}</td>
          <td class="px-4 py-2.5 text-right">
            <NuxtLink
              v-if="nappies.some(p => nappySize(p.title) === s.size)"
              :to="{ path: '/baby', query: { size: s.size } }"
              class="font-semibold text-gold-deep underline underline-offset-4"
              >Shop</NuxtLink
            >
            <span v-else class="text-ink-soft">Not in stock</span>
          </td>
        </tr>
      </tbody>
    </table>
    <p class="mt-3 text-xs leading-5 text-ink-soft">
      Sizes 4, 5 and 6 use the Fred &amp; Flo 4+, 5+ and 6+ ranges. Weight ranges differ a little between brands, so check the pack. A guide only, not medical advice.
    </p>

    <h2 class="mt-8 text-2xl">Common questions</h2>
    <div class="mt-3"><FaqAccordion :items="answers" /></div>
  </div>
</template>
