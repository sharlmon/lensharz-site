<script setup lang="ts">
// The newest five videos on the home page; all of them are on the videos page.
import { VIDEOS } from '~/data/social'
</script>

<template>
  <section v-if="VIDEOS.length" class="mx-auto mt-12 max-w-6xl px-4 sm:px-6" aria-labelledby="videos-title">
    <div class="flex flex-wrap items-baseline justify-between gap-3">
      <h2 id="videos-title" class="text-2xl sm:text-[1.75rem]">Watch Lensharz</h2>
      <NuxtLink to="/videos" class="text-sm font-semibold text-gold-deep hover:text-ink">All videos →</NuxtLink>
    </div>
    <VideoList :videos="VIDEOS.slice(0, 5)" layout="row" class="mt-4" />
  </section>
</template>
