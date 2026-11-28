<script setup lang="ts">
// TikTok and Instagram content comes from those companies, so it loads only when the visitor asks
// for it: nothing is sent to them just by opening this page.
import { INSTAGRAM_POSTS, TIKTOK_HANDLE } from '~/data/social'

const showTikTok = ref(false)
const showInstagram = ref(false)
const tiktokUrl = `https://www.tiktok.com/@${TIKTOK_HANDLE}`
const instagram = SHOP.socials.find(s => s.name === 'Instagram')!
const posts = INSTAGRAM_POSTS.filter(url => /^https:\/\/www\.instagram\.com\/(p|reel)\/[A-Za-z0-9_-]+\/?$/.test(url))

const loadTikTok = async () => {
  showTikTok.value = true
  await nextTick()
  // the TikTok script turns the block quote below into the latest videos
  const script = document.createElement('script')
  script.src = 'https://www.tiktok.com/embed.js'
  script.async = true
  document.body.appendChild(script)
}
</script>

<template>
  <section class="mx-auto mt-12 max-w-6xl px-4 sm:px-6" aria-labelledby="social-title">
    <h2 id="social-title" class="text-2xl sm:text-[1.75rem]">Follow Lensharz</h2>
    <div class="mt-4 grid items-start gap-3 md:grid-cols-2">
      <div class="rounded-2xl bg-white p-5 ring-1 ring-line">
        <div class="flex items-center gap-3">
          <span class="grid size-11 place-items-center rounded-full bg-ink text-cream"><Icon name="tiktok" class="size-5" /></span>
          <div class="min-w-0">
            <p class="font-semibold text-ink">TikTok</p>
            <a :href="tiktokUrl" target="_blank" rel="noopener" class="truncate text-sm text-ink-soft underline">@{{ TIKTOK_HANDLE }}</a>
          </div>
        </div>
        <button
          v-if="!showTikTok"
          type="button"
          class="mt-4 min-h-11 w-full rounded-full bg-cream text-sm font-semibold text-ink ring-1 ring-line hover:ring-rose"
          @click="loadTikTok"
        >
          Show our latest videos
        </button>
        <div v-else class="mt-3">
          <blockquote class="tiktok-embed" :cite="tiktokUrl" :data-unique-id="TIKTOK_HANDLE" data-embed-type="creator" style="max-width: 100%; min-width: 288px">
            <section><a :href="tiktokUrl" target="_blank" rel="noopener">Open @{{ TIKTOK_HANDLE }} on TikTok</a></section>
          </blockquote>
        </div>
      </div>
      <div class="rounded-2xl bg-white p-5 ring-1 ring-line">
        <div class="flex items-center gap-3">
          <span class="grid size-11 place-items-center rounded-full bg-blush text-blush-deep"><Icon name="instagram" class="size-5" /></span>
          <div class="min-w-0">
            <p class="font-semibold text-ink">Instagram</p>
            <p class="truncate text-sm text-ink-soft">@lensharzbeautyproducts3</p>
          </div>
        </div>
        <template v-if="posts.length">
          <button v-if="!showInstagram" type="button" class="mt-4 min-h-11 w-full rounded-full bg-cream text-sm font-semibold text-ink ring-1 ring-line hover:ring-rose" @click="showInstagram = true">
            Show our posts
          </button>
          <div v-else class="mt-3 grid gap-3">
            <iframe v-for="url in posts" :key="url" :src="`${url.replace(/\/?$/, '/')}embed`" title="Instagram post" loading="lazy" class="h-[520px] w-full rounded-xl border-0" />
          </div>
        </template>
        <a :href="instagram.url" target="_blank" rel="noopener" class="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-cream text-sm font-semibold text-ink ring-1 ring-line hover:ring-rose">
          Follow us on Instagram
        </a>
      </div>
    </div>
  </section>
</template>
