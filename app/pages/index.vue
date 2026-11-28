<script setup lang="ts">

useSeoMeta({
  title: 'Lensharz: baby essentials and beauty in Nairobi',
  description:
    'Nappies, wipes and baby essentials, plus skincare and personal care favourites. Prices in KES, order on WhatsApp, visit us at Revlon Plaza, Nairobi.'
})

const [{ data: baby }, { data: beauty }] = await Promise.all([
  useAsyncData('home-baby', () => searchCatalogue({ category: 'baby-kids', limit: 8 })),
  useAsyncData('home-beauty', () => searchCatalogue({ category: 'beauty-personal-care', limit: 8 }))
])

const babyPick = computed(() => baby.value?.items.find(p => p.thumbnail) ?? null)
const beautyPick = computed(() => beauty.value?.items.find(p => p.thumbnail) ?? null)

const promises = [
  {
    icon: 'i-lucide-badge-check',
    title: 'Genuine products',
    body: 'Brands we know, in their original packs.'
  },
  {
    icon: 'i-lucide-message-circle',
    title: 'Order on WhatsApp',
    body: 'Our team confirms every order with you.'
  },
  { icon: 'i-lucide-store', title: 'Visit the shop', body: 'Revlon Plaza, 2nd floor, Nairobi.' }
]

const faq = [
  {
    question: 'How do I order?',
    answer:
      'Add what you need to your bag and send the order on WhatsApp, or tap "Order on WhatsApp" on any product. Our team replies to confirm the price, delivery and payment.'
  },
  {
    question: 'Are the products genuine?',
    answer:
      'Yes. We sell brand products in their original, sealed packs, and baby items are never second-hand.'
  },
  {
    question: 'Can I visit the shop?',
    answer:
      'Yes, we are at Revlon Plaza, 2nd floor, in Nairobi. Message us on WhatsApp to check that what you want is in stock.'
  },
  {
    question: 'Which nappy size do I need?',
    answer:
      "Each product shows the weight range printed on its pack. If you are unsure, send us your baby's weight on WhatsApp and we will suggest a size."
  }
]
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden">
      <div
        class="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 md:grid-cols-[1.05fr_1fr] md:pb-24 md:pt-16"
      >
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
            Lensharz, Nairobi
          </p>
          <h1 class="mt-5 text-[2.6rem] leading-[1.05] font-medium text-ink sm:text-6xl">
            Gentle care for little ones, <em class="font-normal text-gold-deep">and for you.</em>
          </h1>
          <p class="mt-6 max-w-md text-base leading-7 text-ink-soft sm:text-lg">
            Nappies, wipes and baby essentials, with skincare and personal care favourites. Prices
            in shillings, orders confirmed on WhatsApp.
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            <NuxtLink
              to="/baby"
              class="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-cream transition hover:bg-gold-deep"
            >
              Shop baby <UIcon name="i-lucide-arrow-right" class="size-4" />
            </NuxtLink>
            <NuxtLink
              to="/beauty"
              class="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-ink ring-1 ring-line transition hover:ring-gold"
            >
              Shop beauty
            </NuxtLink>
          </div>
        </div>
        <div class="relative mx-auto grid w-full max-w-md grid-cols-2 gap-4">
          <NuxtLink
            to="/baby"
            class="group col-span-1 row-span-2 flex flex-col overflow-hidden rounded-[2rem] bg-sage p-5 pt-8"
          >
            <div class="grid flex-1 place-items-center">
              <img
                v-if="babyPick?.thumbnail"
                :src="babyPick.thumbnail.url"
                alt=""
                width="400"
                height="400"
                class="aspect-square w-full object-contain mix-blend-multiply transition duration-500 group-hover:scale-105"
              />
            </div>
            <p class="mt-4 font-display text-xl text-sage-deep">Baby &amp; Kids</p>
          </NuxtLink>
          <NuxtLink
            to="/beauty"
            class="group flex flex-col justify-end overflow-hidden rounded-[2rem] bg-blush p-5"
          >
            <img
              v-if="beautyPick?.thumbnail"
              :src="beautyPick.thumbnail.url"
              alt=""
              width="300"
              height="300"
              class="mx-auto aspect-square w-full object-contain mix-blend-multiply transition duration-500 group-hover:scale-105"
            />
            <p class="mt-3 font-display text-xl text-blush-deep">Beauty</p>
          </NuxtLink>
          <div class="flex flex-col justify-between rounded-[2rem] bg-gold-soft p-5">
            <img
              :src="asset('brands/lensharz-logo-v1-160.webp')"
              alt=""
              width="56"
              height="56"
              class="size-14 rounded-full"
            />
            <p class="text-sm leading-5 text-gold-deep">
              Chosen with care, delivered to your door.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Promises -->
    <section class="border-y border-line bg-white/60">
      <ul class="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6">
        <li v-for="item in promises" :key="item.title" class="flex items-start gap-4">
          <span
            class="grid size-11 shrink-0 place-items-center rounded-full bg-gold-soft text-gold-deep"
          >
            <UIcon :name="item.icon" class="size-5" />
          </span>
          <div>
            <p class="font-semibold text-ink">{{ item.title }}</p>
            <p class="mt-1 text-sm text-ink-soft">{{ item.body }}</p>
          </div>
        </li>
      </ul>
    </section>

    <!-- Baby -->
    <section v-if="baby?.items.length" class="mx-auto max-w-6xl px-4 pt-20 sm:px-6">
      <div class="flex items-end justify-between gap-4">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-sage-deep">
            For little ones
          </p>
          <h2 class="mt-2 text-3xl text-ink sm:text-4xl">Baby &amp; Kids</h2>
        </div>
        <NuxtLink
          to="/baby"
          class="shrink-0 text-sm font-semibold text-ink underline decoration-gold underline-offset-4"
          >See all</NuxtLink
        >
      </div>
      <div class="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        <ProductCard
          v-for="product in baby.items.slice(0, 8)"
          :key="product.id"
          :product="product"
        />
      </div>
    </section>

    <!-- Beauty -->
    <section v-if="beauty?.items.length" class="mx-auto max-w-6xl px-4 pt-20 sm:px-6">
      <div class="flex items-end justify-between gap-4">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-blush-deep">For you</p>
          <h2 class="mt-2 text-3xl text-ink sm:text-4xl">Beauty and Personal Care</h2>
        </div>
        <NuxtLink
          to="/beauty"
          class="shrink-0 text-sm font-semibold text-ink underline decoration-gold underline-offset-4"
          >See all</NuxtLink
        >
      </div>
      <div class="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        <ProductCard
          v-for="product in beauty.items.slice(0, 8)"
          :key="product.id"
          :product="product"
        />
      </div>
    </section>

    <!-- Visit + questions -->
    <section class="mx-auto mt-24 grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-[1fr_1.2fr]">
      <div class="rounded-[2rem] bg-ink p-8 text-cream sm:p-10">
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-gold-soft">Visit us</p>
        <h2 class="mt-3 text-3xl">Revlon Plaza, 2nd floor</h2>
        <p class="mt-4 text-sm leading-6 text-cream/80">
          Come and see the range in Nairobi, or message us and we will deliver.
        </p>
        <NuxtLink
          to="/about"
          class="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-cream px-6 text-sm font-semibold text-ink"
          >How to find us</NuxtLink
        >
      </div>
      <div>
        <h2 class="text-3xl text-ink">Questions</h2>
        <div class="mt-6"><FaqAccordion :items="faq" /></div>
      </div>
    </section>
  </div>
</template>
