<script setup lang="ts">
// Customer reviews at a glance, under the hero buttons. Only real reviews are shown as customers;
// until there are some, the circles are plain shop icons inviting the first review.
import type { Avatar } from '~/components/AvatarGroup.vue'
import { REVIEWS } from '~/data/reviews'

const tones = ['mint', 'blush', 'gold'] as const
const initials = (name: string) => name.split(/\s+/).slice(0, 2).map(part => part[0]?.toUpperCase()).join('')

const avatars = computed<Avatar[]>(() =>
  REVIEWS.length
    ? REVIEWS.map((review, i) => ({ label: review.name, initials: initials(review.name), src: review.photo ? asset(review.photo) : undefined, tone: tones[i % 3]! }))
    : [
        { label: 'Nappies and baby care', icon: 'shopping-bag', tone: 'mint' },
        { label: 'Beauty favourites', icon: 'star', tone: 'blush' },
        { label: 'Your review here', icon: 'i-lucide-plus', tone: 'gold' }
      ]
)
const writeLink = computed(() =>
  shopMessageLink('Hello Lensharz, here is my review:\n\n\nMay you show it on your website with my first name? (yes / no)')
)
</script>

<template>
  <div class="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2">
    <AvatarGroup :avatars="avatars" />
    <p class="text-sm leading-5 text-ink-soft">
      <template v-if="REVIEWS.length">
        <span class="block font-semibold text-ink">{{ REVIEWS.length }} customer {{ REVIEWS.length === 1 ? 'review' : 'reviews' }}</span>
        <a href="#reviews" class="font-semibold text-gold-deep underline underline-offset-4">Read what they say</a>
      </template>
      <template v-else>
        <span class="block font-semibold text-ink">Bought from us?</span>
        <a v-if="writeLink" :href="writeLink" target="_blank" rel="noopener" class="font-semibold text-gold-deep underline underline-offset-4">Be the first to review us</a>
        <a v-else href="#reviews" class="font-semibold text-gold-deep underline underline-offset-4">Tell us how it went</a>
      </template>
    </p>
  </div>
</template>
