<script setup lang="ts">
import type { ProductCard as Card } from '~/utils/types'

const props = defineProps<{ product: Card }>()
const price = computed(() => {
  const { minimum, maximum } = props.product.price_range
  return minimum.amount === maximum.amount
    ? formatKes(minimum.amount)
    : `From ${formatKes(minimum.amount)}`
})
const tint = computed(() =>
  props.product.category?.handle === 'beauty-personal-care' ? 'bg-blush' : 'bg-sage'
)
</script>

<template>
  <NuxtLink
    :to="`/products/${product.handle}`"
    class="group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-line transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(43,36,32,0.45)]"
  >
    <div :class="['relative aspect-square overflow-hidden p-5', tint]">
      <img
        v-if="product.thumbnail"
        :src="product.thumbnail.url"
        :alt="product.thumbnail.alt ?? product.title"
        width="480"
        height="480"
        loading="lazy"
        class="size-full object-contain mix-blend-multiply transition duration-500 group-hover:scale-[1.04]"
      />
      <span
        v-if="product.availability === 'out_of_stock'"
        class="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink-soft"
        >Sold out</span
      >
    </div>
    <div class="flex flex-1 flex-col gap-2 p-4 sm:p-5">
      <h3 class="line-clamp-2 font-sans text-sm font-medium leading-snug text-ink sm:text-[15px]">
        {{ product.title }}
      </h3>
      <p class="mt-auto font-display text-lg font-semibold text-gold-deep">{{ price }}</p>
    </div>
  </NuxtLink>
</template>
