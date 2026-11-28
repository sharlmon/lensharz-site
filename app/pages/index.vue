<script setup lang="ts">
import type { DeckCard } from '~/components/HeroDeck.vue'

useSeoMeta({
  title: 'Nappies, baby essentials & beauty in Nairobi | Lensharz',
  description:
    'Nappies, wipes and baby essentials, plus skincare and personal care favourites. Prices in KES, order on WhatsApp, visit us at Revlon Plaza, Nairobi.'
})

const [{ data: baby }, { data: beauty }] = await Promise.all([
  useLiveData('home-baby', () => searchCatalogue({ category: 'baby-kids', limit: 10 })),
  useLiveData('home-beauty', () => searchCatalogue({ category: 'beauty-personal-care', limit: 10 }))
])

const babyPick = computed(
  () => baby.value?.items.find(p => p.handle.startsWith('little-angels') && p.handle.includes('size-1') && p.thumbnail) ?? baby.value?.items.find(p => p.thumbnail) ?? null
)
const lowest = (items?: { price_range: { minimum: { amount: number } } }[]) =>
  items?.length ? `From ${formatKes(Math.min(...items.map(p => p.price_range.minimum.amount)))}` : 'Prices in KES'

const deck = computed<DeckCard[]>(() => [
  {
    to: '/baby',
    tone: 'mint',
    badge: 'For little ones',
    title: 'Baby & Kids',
    accent: 'Nappies in every size',
    detail: lowest(baby.value?.items),
    icon: 'shopping-bag',
    button: 'Shop baby',
    image: babyPick.value?.thumbnail?.url ?? asset('videos/rascals-nappies.jpg'),
    fit: babyPick.value?.thumbnail ? 'pack' : 'cover'
  },
  {
    to: '/beauty',
    tone: 'blush',
    badge: 'For you',
    title: 'Beauty & Care',
    accent: 'Cleansers and face washes',
    detail: lowest(beauty.value?.items),
    icon: 'shopping-bag',
    button: 'Shop beauty',
    image: asset('videos/rice-niacinamide.jpg'),
    fit: 'cover',
    position: '50% 30%'
  },
  {
    to: '/videos',
    tone: 'gold',
    badge: 'New stock',
    title: 'See what just arrived',
    accent: 'Watch the shop',
    detail: 'Revlon Plaza, 2nd floor, Shop No. 2',
    icon: 'map-pin',
    button: 'Watch videos',
    image: asset('videos/hero-new-stock.jpg'),
    fit: 'cover',
    position: '50% 20%'
  }
])

const promises = [
  {
    icon: 'badge-check',
    title: 'Genuine products',
    body: 'Brands we know, in their original packs.'
  },
  {
    icon: 'whatsapp',
    title: 'Order on WhatsApp',
    body: 'Our team confirms every order with you.'
  },
  { icon: 'store', title: 'Visit the shop', body: 'Revlon Plaza, 2nd floor, Shop No. 2, Nairobi.' }
]

const nappyPrice = computed(() => {
  const nappies = baby.value?.items.filter(p => /napp/i.test(p.title)) ?? []
  return nappies.length ? formatKes(Math.min(...nappies.map(p => p.price_range.minimum.amount))) : null
})

const faq = computed(() => [
  {
    question: 'What is Lensharz?',
    answer:
      'Lensharz is a baby and beauty shop in Nairobi CBD, part of Hodari Stores. It sells nappies and baby essentials, face washes and personal care products, with prices in Kenyan shillings.'
  },
  ...(nappyPrice.value
    ? [{ question: 'How much are nappies at Lensharz?', answer: `Nappy packs start at ${nappyPrice.value}. The price depends on the brand, size and number in the pack.` }]
    : []),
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
      'Yes, we are at Revlon Plaza, 2nd floor, Shop No. 2, in Nairobi. Message us on WhatsApp to check that what you want is in stock.'
  },
  {
    question: 'Which nappy size do I need?',
    answer:
      "Use our nappy size guide (in the footer and on the Baby page): enter your baby's weight to see the sizes that fit. Still unsure? Send us the weight on WhatsApp."
  }
])

useJsonLd('page', () => [faqData(faq.value)])
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="overflow-hidden border-b border-line">
      <div class="mx-auto grid max-w-6xl items-center gap-7 px-4 py-8 sm:px-6 md:grid-cols-[1.1fr_1fr] md:gap-12 md:py-12">
        <div class="max-w-xl">
          <p class="eyebrow text-gold-deep">Lensharz · Nairobi</p>
          <h1 class="mt-3 text-[2.35rem] sm:text-[3.4rem]">
            Gentle care for little ones, <em class="text-gold-deep">and&nbsp;for&nbsp;you.</em>
          </h1>
          <p class="mt-4 max-w-md text-base leading-7 text-ink-soft">
            Nappies, wipes and baby essentials, with skincare favourites. Prices in shillings, orders confirmed on WhatsApp.
          </p>
          <div class="mt-6 flex flex-wrap gap-2.5">
            <NuxtLink to="/baby" class="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-cream transition hover:bg-gold-deep">
              Shop baby <Icon name="arrow-right" class="size-4" />
            </NuxtLink>
            <NuxtLink to="/beauty" class="inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-ink ring-1 ring-line transition hover:ring-gold">
              Shop beauty
            </NuxtLink>
          </div>
          <HeroReviews />
        </div>

        <HeroDeck :cards="deck" />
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
        <div class="flex shrink-0 items-baseline gap-4">
          <NuxtLink to="/size-guide" class="text-sm font-semibold text-ink underline decoration-gold underline-offset-4">Size guide</NuxtLink>
          <NuxtLink to="/baby" class="text-sm font-semibold text-gold-deep hover:text-ink">See all →</NuxtLink>
        </div>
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

    <VideoSection />
    <ReviewsSection />
    <SocialSection />

    <!-- Visit + questions -->
    <section class="mx-auto mt-12 grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-[1fr_1.4fr] md:gap-10">
      <div class="flex flex-col justify-between gap-5 rounded-2xl bg-ink p-6 text-cream">
        <div>
          <p class="eyebrow text-gold-soft">Visit us</p>
          <h2 class="mt-2 text-2xl">Revlon Plaza, 2nd floor, Shop No. 2</h2>
          <p class="mt-2 text-sm leading-6 text-cream/80">Nairobi CBD. See the whole range in person, or message us on WhatsApp first to check stock.</p>
        </div>
        <ShopMap height="h-48" :zoom="16" still="map-revlon-plaza-z16.webp" :directions="false" />
        <div class="flex flex-wrap gap-2.5">
          <a
            :href="SHOP.phone.href"
            class="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-cream ring-1 ring-cream/30 hover:ring-cream/70"
          >
            <Icon name="phone" class="size-4" /> {{ SHOP.phone.display }}
          </a>
          <a
            :href="SHOP.mapsUrl"
            target="_blank"
            rel="noopener"
            class="inline-flex min-h-11 items-center gap-2 rounded-full bg-cream px-5 text-sm font-semibold text-ink transition hover:bg-gold-soft"
          >
            <Icon name="map-pin" class="size-4" /> Open in Google Maps
          </a>
          <NuxtLink to="/about" class="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold text-cream ring-1 ring-cream/30 hover:ring-cream/70">Visit us</NuxtLink>
        </div>
      </div>
      <div>
        <h2 class="text-2xl text-ink">Questions</h2>
        <div class="mt-3"><FaqAccordion :items="faq" /></div>
      </div>
    </section>
  </div>
</template>
