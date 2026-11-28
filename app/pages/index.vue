<script setup lang="ts">

useSeoMeta({
  title: 'Lensharz: baby essentials and beauty in Nairobi',
  description:
    'Nappies, wipes and baby essentials, plus skincare and personal care favourites. Prices in KES, order on WhatsApp, visit us at Revlon Plaza, Nairobi.'
})

const [{ data: baby }, { data: beauty }] = await Promise.all([
  useLiveData('home-baby', () => searchCatalogue({ category: 'baby-kids', limit: 10 })),
  useLiveData('home-beauty', () => searchCatalogue({ category: 'beauty-personal-care', limit: 10 }))
])

const babyPick = computed(() => baby.value?.items.find(p => p.thumbnail) ?? null)
const beautyPick = computed(() => beauty.value?.items.find(p => p.thumbnail) ?? null)

const promises = [
  {
    icon: 'badge-check',
    title: 'Genuine products',
    body: 'Brands we know, in their original packs.'
  },
  {
    icon: 'message-circle',
    title: 'Order on WhatsApp',
    body: 'Our team confirms every order with you.'
  },
  { icon: 'store', title: 'Visit the shop', body: 'Revlon Plaza, 2nd floor, Nairobi.' }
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
    <section class="border-b border-line">
      <div class="mx-auto grid max-w-6xl items-center gap-6 px-4 py-7 sm:px-6 md:grid-cols-[1fr_1.05fr] md:gap-10 md:py-10">
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-deep">Baby &amp; beauty, Nairobi</p>
          <h1 class="mt-3 text-[2.1rem] font-medium leading-[1.08] text-ink sm:text-5xl">
            Gentle care for little ones, <em class="font-normal text-gold-deep">and for you.</em>
          </h1>
          <p class="mt-3 max-w-md text-[15px] leading-6 text-ink-soft">
            Nappies, wipes and baby essentials, with skincare favourites. Prices in shillings, orders confirmed on WhatsApp.
          </p>
          <div class="mt-5 flex flex-wrap gap-2.5">
            <NuxtLink to="/baby" class="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-cream transition hover:bg-gold-deep">
              Shop baby <Icon name="arrow-right" class="size-4" />
            </NuxtLink>
            <NuxtLink to="/beauty" class="inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-ink ring-1 ring-line transition hover:ring-gold">
              Shop beauty
            </NuxtLink>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <NuxtLink to="/baby" class="group relative flex h-44 flex-col justify-between overflow-hidden rounded-2xl bg-sage p-4 sm:h-60">
            <span class="relative z-10 font-display text-lg text-sage-deep sm:text-xl">Baby &amp; Kids</span>
            <img
              v-if="babyPick?.thumbnail"
              :src="resized(babyPick.thumbnail.url, 360)"
              :srcset="srcset(babyPick.thumbnail.url, 360)"
              alt=""
              width="360"
              height="360"
              fetchpriority="high"
              class="absolute bottom-3 right-3 h-[72%] w-[72%] rounded-xl bg-white object-contain p-2 shadow-sm transition duration-300 group-hover:scale-105"
            />
          </NuxtLink>
          <NuxtLink to="/beauty" class="group relative flex h-44 flex-col justify-between overflow-hidden rounded-2xl bg-blush p-4 sm:h-60">
            <span class="relative z-10 font-display text-lg text-blush-deep sm:text-xl">Beauty</span>
            <img
              v-if="beautyPick?.thumbnail"
              :src="resized(beautyPick.thumbnail.url, 360)"
              :srcset="srcset(beautyPick.thumbnail.url, 360)"
              alt=""
              width="360"
              height="360"
              fetchpriority="high"
              class="absolute bottom-3 right-3 h-[72%] w-[72%] rounded-xl bg-white object-contain p-2 shadow-sm transition duration-300 group-hover:scale-105"
            />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Promises -->
    <section class="border-b border-line bg-white/70">
      <ul class="mx-auto flex max-w-6xl gap-6 overflow-x-auto px-4 py-3.5 text-sm sm:justify-between sm:px-6">
        <li v-for="item in promises" :key="item.title" class="flex shrink-0 items-center gap-2.5">
          <Icon :name="item.icon" class="size-[18px] text-gold-deep" />
          <span class="font-medium text-ink">{{ item.title }}</span>
          <span class="hidden text-ink-soft xl:inline">· {{ item.body }}</span>
        </li>
      </ul>
    </section>

    <!-- Baby -->
    <section v-if="baby?.items.length" class="mx-auto max-w-6xl px-4 pt-9 sm:px-6">
      <div class="flex items-baseline justify-between gap-4">
        <h2 class="text-2xl text-ink sm:text-[1.75rem]">Baby &amp; Kids</h2>
        <NuxtLink to="/baby" class="shrink-0 text-sm font-semibold text-gold-deep hover:text-ink">See all →</NuxtLink>
      </div>
      <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <ProductCard v-for="(product, i) in baby.items" :key="product.id" :product="product" :eager="i < 5" />
      </div>
    </section>

    <!-- Beauty -->
    <section v-if="beauty?.items.length" class="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
      <div class="flex items-baseline justify-between gap-4">
        <h2 class="text-2xl text-ink sm:text-[1.75rem]">Beauty and Personal Care</h2>
        <NuxtLink to="/beauty" class="shrink-0 text-sm font-semibold text-gold-deep hover:text-ink">See all →</NuxtLink>
      </div>
      <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <ProductCard v-for="product in beauty.items" :key="product.id" :product="product" />
      </div>
    </section>

    <!-- Visit + questions -->
    <section class="mx-auto mt-12 grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-[1fr_1.4fr] md:gap-10">
      <div class="flex flex-col justify-between gap-5 rounded-2xl bg-ink p-6 text-cream">
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-soft">Visit us</p>
          <h2 class="mt-2 text-2xl">Revlon Plaza, 2nd floor</h2>
          <p class="mt-2 text-sm leading-6 text-cream/80">See the range in Nairobi, or message us and we deliver.</p>
        </div>
        <NuxtLink to="/about" class="inline-flex min-h-11 w-fit items-center rounded-full bg-cream px-5 text-sm font-semibold text-ink">How to find us</NuxtLink>
      </div>
      <div>
        <h2 class="text-2xl text-ink">Questions</h2>
        <div class="mt-3"><FaqAccordion :items="faq" /></div>
      </div>
    </section>
  </div>
</template>
