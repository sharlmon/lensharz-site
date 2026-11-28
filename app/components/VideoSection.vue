<script setup lang="ts">
// Nothing loads from TikTok until a visitor taps one of its videos. One video plays at a time.
import { TIKTOK_HANDLE, VIDEOS } from '~/data/social'

const playing = ref<string | null>(null)
const time = (s: number) => `0:${String(s).padStart(2, '0')}`
</script>

<template>
  <section v-if="VIDEOS.length" class="mx-auto mt-12 max-w-6xl px-4 sm:px-6" aria-labelledby="videos-title">
    <div class="flex flex-wrap items-baseline justify-between gap-3">
      <h2 id="videos-title" class="text-2xl sm:text-[1.75rem]">Watch Lensharz</h2>
      <a :href="`https://www.tiktok.com/@${TIKTOK_HANDLE}`" target="_blank" rel="noopener" class="text-sm font-semibold text-gold-deep">More on TikTok →</a>
    </div>
    <ul class="-mx-4 mt-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0">
      <li v-for="video in VIDEOS" :key="video.tiktokId" class="w-[68vw] max-w-[270px] shrink-0 snap-start sm:w-auto sm:max-w-none">
        <div class="relative aspect-[9/16] overflow-hidden rounded-2xl bg-ink ring-1 ring-line">
          <template v-if="playing === video.tiktokId">
            <video
              v-if="video.file"
              class="size-full object-contain"
              :src="asset(`videos/${video.file}`)"
              :poster="asset(`videos/${video.cover}`)"
              controls
              autoplay
              playsinline
              preload="metadata"
            />
            <iframe
              v-else
              class="size-full border-0"
              :src="`https://www.tiktok.com/player/v1/${video.tiktokId}?autoplay=1&rel=0&description=0&music_info=0`"
              :title="video.title"
              allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
              allowfullscreen
            />
          </template>
          <button v-else type="button" class="group absolute inset-0" :aria-label="`Play video: ${video.title}`" @click="playing = video.tiktokId">
            <img :src="asset(`videos/${video.cover}`)" alt="" width="540" height="960" loading="lazy" decoding="async" class="size-full object-cover" />
            <span class="absolute inset-0 grid place-items-center">
              <span class="grid size-14 place-items-center rounded-full bg-white/90 text-ink shadow-lg transition group-hover:scale-110">
                <Icon name="play" class="size-6 translate-x-0.5" />
              </span>
            </span>
            <span class="absolute bottom-2 right-2 rounded-full bg-ink/75 px-2 py-0.5 text-[11px] font-semibold text-white">{{ time(video.seconds) }}</span>
          </button>
        </div>
        <p class="mt-2 text-sm font-medium text-ink">{{ video.title }}</p>
      </li>
    </ul>
  </section>
</template>
