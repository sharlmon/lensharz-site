<script setup lang="ts">
import { TIKTOK_HANDLE, VIDEOS } from '~/data/social'

useSeoMeta({
  title: 'Videos from our Nairobi baby and beauty shop | Lensharz',
  description: 'Watch Lensharz: orders being packed, nappies in stock and skincare routines from the shop at Revlon Plaza, Nairobi.'
})
const site = useSiteUrl()
const config = useRuntimeConfig()
const origin = new URL(site).origin
useJsonLd('page', () => [
  breadcrumbData(site, [['Videos', '/videos']]),
  ...VIDEOS.map(v => ({
    '@type': 'VideoObject',
    name: `${v.title} | Lensharz`,
    description: `${v.title}: a video from the Lensharz shop at Revlon Plaza, Nairobi.`,
    thumbnailUrl: `${site}/videos/${v.cover}`,
    // A TikTok video's number carries the moment it was posted.
    uploadDate: new Date(Number(BigInt(v.tiktokId) >> 32n) * 1000).toISOString(),
    duration: `PT${v.seconds}S`,
    embedUrl: `https://www.tiktok.com/player/v1/${v.tiktokId}`,
    ...(v.file ? { contentUrl: `${origin}${config.app.baseURL}videos/${v.file}` } : {})
  }))
])
const order = computed(() => shopMessageLink('Hello Lensharz, I saw your video and would like to order.'))
</script>

<template>
  <div>
    <section class="border-b border-line bg-blush/60">
      <div class="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 py-6 sm:px-6 sm:py-8">
        <div>
          <p class="eyebrow text-blush-deep">From the shop</p>
          <h1 class="mt-1.5 text-3xl sm:text-4xl">Watch Lensharz</h1>
          <p class="mt-2 max-w-xl text-[15px] text-ink-soft">Orders being packed, what is in stock and skincare routines. Tap a video to watch it here.</p>
        </div>
        <a
          :href="`https://www.tiktok.com/@${TIKTOK_HANDLE}`"
          target="_blank"
          rel="noopener"
          class="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-cream hover:bg-gold-deep"
        >
          <Icon name="tiktok" class="size-4" /> Follow on TikTok
        </a>
      </div>
    </section>

    <div class="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <VideoList v-if="VIDEOS.length" :videos="VIDEOS" layout="feature" />
      <p v-else class="py-10 text-center text-ink-soft">Videos are coming soon.</p>

      <div v-if="order" class="mt-8 flex flex-wrap items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-line">
        <p class="min-w-[13rem] flex-1 text-sm leading-6 text-ink">Saw something you like? Order it on WhatsApp or call {{ SHOP.phone.display }}.</p>
        <a :href="order" target="_blank" rel="noopener" class="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1f7a4d] px-5 text-sm font-semibold text-white">
          <Icon name="whatsapp" class="size-4" /> Order on WhatsApp
        </a>
      </div>
    </div>
  </div>
</template>
