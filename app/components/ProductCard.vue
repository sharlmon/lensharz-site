<script setup lang="ts">
import type { ProductCard as Card } from '~/utils/types'

const props = defineProps<{ product: Card; eager?: boolean }>()
const price = computed(() => {
  const { minimum, maximum } = props.product.price_range
  return minimum.amount === maximum.amount ? formatKes(minimum.amount) : `From ${formatKes(minimum.amount)}`
})
const isBeauty = computed(() => props.product.category?.handle === 'beauty-personal-care')
</script>

<template>
  <NuxtLink
    :to="`/products/${product.handle}`"
    class="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-line transition hover:ring-rose/60 hover:shadow-[0_12px_28px_-18px_rgba(18,60,62,0.45)]"
  >
    <div class="relative aspect-square overflow-hidden bg-white">
      <img
        v-if="product.thumbnail"
        :src="resized(product.thumbnail.url, 320)"
        :srcset="widthset(product.thumbnail.url, [240, 360, 480, 640])"
        sizes="(min-width: 1024px) 230px, (min-width: 640px) 31vw, 45vw"
        :alt="product.thumbnail.alt ?? product.title"
        width="320"
        height="320"
        :loading="eager ? 'eager' : 'lazy'"
        decoding="async"
        class="absolute inset-0 size-full object-contain p-3 transition duration-300 group-hover:scale-[1.03]"
      />
      <span
        v-if="product.availability === 'out_of_stock'"
        class="absolute left-2 top-2 z-10 rounded-full bg-ink/80 px-2.5 py-0.5 text-[11px] font-semibold text-white"
        >Sold out</span
      >
    </div>
    <div class="flex flex-1 flex-col gap-1 border-t border-line/70 px-3 pb-3 pt-2.5">
      <p :class="['text-[10px] font-semibold uppercase tracking-[0.14em]', isBeauty ? 'text-blush-deep' : 'text-mint-deep']">
        {{ isBeauty ? 'Beauty' : 'Baby' }}
      </p>
      <h3 class="line-clamp-2 font-sans text-[13px] font-medium leading-snug text-ink sm:text-sm">{{ product.title }}</h3>
      <p class="mt-auto pt-1 text-[15px] font-semibold text-rose-deep">{{ price }}</p>
    </div>
  </NuxtLink>
</template>
