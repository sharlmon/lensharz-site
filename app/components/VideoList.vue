<script setup lang="ts">
// The shop's videos as a grid of covers. Tapping one opens a large player over the page, with
// previous and next. Nothing loads from TikTok until a visitor opens one of its videos.
import type { ShopVideo } from '~/data/social'

const props = defineProps<{
  videos: ShopVideo[]
  /** "row": one line on computers, swipe on phones (home page). "feature": the newest one large. */
  layout: 'row' | 'feature'
}>()

const time = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
const current = ref<number | null>(null)
const video = computed(() => (current.value === null ? null : (props.videos[current.value] ?? null)))
const dialog = ref<HTMLDialogElement | null>(null)

const open = async (index: number) => {
  current.value = index
  await nextTick()
  if (!dialog.value?.open) dialog.value?.showModal()
  document.documentElement.style.overflow = 'hidden'
}
const close = () => dialog.value?.close()
const closed = () => {
  current.value = null // removes the player, which stops the sound
  document.documentElement.style.overflow = ''
}
const step = (by: number) => {
  if (current.value === null) return
  current.value = (current.value + by + props.videos.length) % props.videos.length
}
onBeforeUnmount(() => (document.documentElement.style.overflow = ''))

const isBig = (index: number) => props.layout === 'feature' && index === 0
</script>

<template>
  <div>
    <ul
      :class="
        layout === 'row'
          ? '-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-5 sm:overflow-visible sm:px-0'
          : 'grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4'
      "
    >
      <li
        v-for="(item, i) in videos"
        :key="item.tiktokId"
        :class="[
          layout === 'row' ? 'w-[58vw] max-w-[240px] shrink-0 snap-start sm:w-auto sm:max-w-none' : '',
          isBig(i) ? 'col-span-2 sm:row-span-2' : ''
        ]"
      >
        <button
          type="button"
          :class="['group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-ink text-left ring-1 ring-line', isBig(i) ? 'sm:aspect-auto sm:h-full' : '']"
          :aria-label="`Play video: ${item.title}`"
          @click="open(i)"
        >
          <img
            :src="asset(`videos/${item.cover}`)"
            :srcset="coverSet(asset(`videos/${item.cover}`))"
            :sizes="isBig(i) ? '(min-width: 640px) 50vw, 100vw' : '(min-width: 640px) 20vw, 58vw'"
            alt=""
            width="720"
            height="900"
            :loading="isBig(i) ? 'eager' : 'lazy'"
            decoding="async"
            class="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-[1.04]"
          />
          <span class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-3 pb-3 pt-10">
            <span :class="['block font-semibold leading-snug text-white', isBig(i) ? 'text-base sm:text-xl' : 'text-[13px] sm:text-sm']">{{ item.title }}</span>
            <span class="mt-0.5 block text-[11px] font-medium text-white/80">{{ time(item.seconds) }}</span>
          </span>
          <span class="absolute inset-0 grid place-items-center">
            <span :class="['grid place-items-center rounded-full bg-white/90 text-ink shadow-lg transition group-hover:scale-110', isBig(i) ? 'size-16' : 'size-12']">
              <Icon name="play" :class="['translate-x-0.5', isBig(i) ? 'size-7' : 'size-5']" />
            </span>
          </span>
        </button>
      </li>
    </ul>

    <dialog
      ref="dialog"
      class="m-auto max-h-none max-w-none bg-transparent p-0 text-cream backdrop:bg-black/85"
      :aria-label="video ? video.title : 'Video'"
      @close="closed"
      @click.self="close"
      @keydown.left.prevent="step(-1)"
      @keydown.right.prevent="step(1)"
    >
      <div v-if="video" class="flex flex-col items-center gap-3 p-3">
        <div class="flex w-full items-center justify-between gap-3">
          <p class="truncate text-sm font-semibold">{{ video.title }}</p>
          <button type="button" class="grid size-10 shrink-0 place-items-center rounded-full bg-white/15 hover:bg-white/25" aria-label="Close video" @click="close">
            <Icon name="x" class="size-5" />
          </button>
        </div>
        <!-- as tall as the screen allows, in the videos' upright shape -->
        <div class="aspect-[9/16] w-[min(92vw,calc((100dvh-9rem)*9/16))] overflow-hidden rounded-2xl bg-black">
          <video
            v-if="video.file"
            :key="video.tiktokId"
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
            :key="video.tiktokId"
            class="size-full border-0"
            :src="`https://www.tiktok.com/player/v1/${video.tiktokId}?autoplay=1&rel=0&description=0&music_info=0`"
            :title="video.title"
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            allowfullscreen
          />
        </div>
        <div v-if="videos.length > 1" class="flex items-center gap-3">
          <button type="button" class="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white/15 px-4 text-sm font-semibold hover:bg-white/25" @click="step(-1)">
            <Icon name="arrow-right" class="size-4 rotate-180" /> Previous
          </button>
          <span class="text-xs text-cream/70">{{ (current ?? 0) + 1 }} / {{ videos.length }}</span>
          <button type="button" class="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white/15 px-4 text-sm font-semibold hover:bg-white/25" @click="step(1)">
            Next <Icon name="arrow-right" class="size-4" />
          </button>
        </div>
      </div>
    </dialog>
  </div>
</template>
