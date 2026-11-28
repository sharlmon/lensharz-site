<script setup lang="ts">
import { REVIEWS } from '~/data/reviews'

const writeLink = computed(() =>
  shopMessageLink(
    'Hello Lensharz, here is my review:\n\n\nProduct (if any):\nMay you show it on your website with my first name? (yes / no)'
  )
)
</script>

<template>
  <section id="reviews" class="mx-auto mt-12 max-w-6xl scroll-mt-20 px-4 sm:px-6" aria-labelledby="reviews-title">
    <div class="flex flex-wrap items-baseline justify-between gap-3">
      <h2 id="reviews-title" class="text-2xl sm:text-[1.75rem]">What our customers say</h2>
      <a
        v-if="writeLink && REVIEWS.length"
        :href="writeLink"
        target="_blank"
        rel="noopener"
        class="text-sm font-semibold text-rose-deep"
        >Write a review →</a
      >
    </div>
    <div v-if="REVIEWS.length" class="mt-4 grid gap-3 sm:grid-cols-3">
      <figure v-for="(review, i) in REVIEWS" :key="i" class="rounded-2xl bg-white p-5 ring-1 ring-line">
        <blockquote class="text-sm leading-6 text-ink">“{{ review.text }}”</blockquote>
        <figcaption class="mt-3 text-xs text-ink-soft">
          {{ review.name }}
          <NuxtLink v-if="review.product" :to="`/products/${review.product}`" class="ml-1 underline">· see product</NuxtLink>
        </figcaption>
      </figure>
    </div>
    <div v-else class="mt-4 flex flex-wrap items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-line">
      <span class="grid size-11 place-items-center rounded-full bg-rose-soft text-rose-deep"><Icon name="star" class="size-5" /></span>
      <p class="min-w-[13rem] flex-1 text-sm leading-6 text-ink-soft">
        Bought from us? Tell us how it went. With your permission, we show it here.
      </p>
      <a
        v-if="writeLink"
        :href="writeLink"
        target="_blank"
        rel="noopener"
        class="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1f7a4d] px-5 text-sm font-semibold text-white"
      >
        <Icon name="whatsapp" class="size-4" /> Send a review
      </a>
    </div>
  </section>
</template>
