<script setup lang="ts">
// The shop's videos. Nothing loads from TikTok until a visitor taps one of its videos, and only
// one video plays at a time.
import type { ShopVideo } from '~/data/social'

defineProps<{ videos: ShopVideo[]; swipe?: boolean }>()
const playing = ref<string | null>(null)
const time = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
</script>

<template>
  <ul
    :class="
      swipe
        ? '-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0'
        : 'grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 lg:grid-cols-4'
    "
  >
    <li
      v-for="video in videos"
      :key="video.tiktokId"
      :class="swipe ? 'w-[68vw] max-w-[270px] shrink-0 snap-start sm:w-auto sm:max-w-none' : ''"
    >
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
        <button
          v-else
          type="button"
          class="group absolute inset-0"
          :aria-label="`Play video: ${video.title}`"
          @click="playing = video.tiktokId"
        >
          <img
            :src="asset(`videos/${video.cover}`)"
            alt=""
            width="540"
            height="960"
            loading="lazy"
            decoding="async"
            class="size-full object-cover"
          />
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
</template>
