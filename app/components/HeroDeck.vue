<script setup lang="ts">
// Three cards fanned like a hand: the front one is read, the other two peek out behind. It turns by
// itself every 4.5 seconds, pauses while someone is pointing at it or using it, and can be turned
// with the arrows, by swiping, or by tapping a card at the back.
export interface DeckCard {
  to: string
  badge: string
  title: string
  accent: string
  detail: string
  icon: string
  button: string
  image: string
  /** "cover" fills the card with the picture; "pack" shows a product pack whole on a soft colour. */
  fit: 'cover' | 'pack'
  position?: string
  /** The shop colour of the card's text panel. */
  tone: 'mint' | 'blush' | 'rose'
}

const props = defineProps<{ cards: DeckCard[] }>()

const TONES = {
  mint: { badge: 'bg-mint-deep', panel: 'bg-mint', accent: 'text-mint-deep' },
  blush: { badge: 'bg-blush-deep', panel: 'bg-blush', accent: 'text-blush-deep' },
  rose: { badge: 'bg-ink', panel: 'bg-white', accent: 'text-rose-deep' }
} as const

const front = ref(0)
const count = computed(() => props.cards.length)
const turn = (by: number) => (front.value = (front.value + by + count.value) % count.value)
// 0 = in front, 1 = to the right behind, 2 = to the left behind
const place = (index: number) => (index - front.value + count.value) % count.value

const hovering = ref(false)
const focused = ref(false)
let timer: ReturnType<typeof setInterval> | undefined
const stop = () => clearInterval(timer)
const start = () => {
  stop()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = setInterval(() => {
    if (!hovering.value && !focused.value && !document.hidden) turn(1)
  }, 4500)
}
onMounted(start)
onBeforeUnmount(stop)
const manual = (by: number) => {
  turn(by)
  start() // give a full pause before the next automatic turn
}

let touchX: number | null = null
const touchStart = (e: TouchEvent) => (touchX = e.changedTouches[0]?.clientX ?? null)
const touchEnd = (e: TouchEvent) => {
  if (touchX === null) return
  const moved = (e.changedTouches[0]?.clientX ?? touchX) - touchX
  touchX = null
  if (Math.abs(moved) > 40) manual(moved < 0 ? 1 : -1)
}
const focusOut = (e: FocusEvent) => {
  if (!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node | null)) focused.value = false
}
</script>

<template>
  <div
    class="relative mx-auto w-full max-w-[460px] select-none"
    role="group"
    aria-roledescription="carousel"
    aria-label="Shop highlights"
    @pointerenter="(e: PointerEvent) => e.pointerType === 'mouse' && (hovering = true)"
    @pointerleave="hovering = false"
    @focusin="focused = true"
    @focusout="focusOut"
    @touchstart.passive="touchStart"
    @touchend.passive="touchEnd"
  >
    <div class="relative h-[400px] sm:h-[450px]">
      <article
        v-for="(card, i) in cards"
        :key="card.to"
        :class="['deck-card absolute left-1/2 top-0 flex h-[92%] w-[66%] flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-line', `deck-${place(i)}`]"
        :aria-hidden="place(i) !== 0"
        :aria-label="`${i + 1} of ${count}: ${card.title}`"
      >
        <!-- picture -->
        <div class="relative min-h-0 flex-1 overflow-hidden bg-white">
          <img
            v-if="card.fit === 'pack'"
            :src="resized(card.image, 480)"
            :srcset="widthset(card.image, [320, 480, 640, 960])"
            sizes="(min-width: 640px) 300px, 62vw"
            alt=""
            width="480"
            height="480"
            :fetchpriority="i === 0 ? 'high' : 'auto'"
            class="absolute inset-0 size-full object-contain px-4 pb-3 pt-12"
          />
          <img
            v-else
            :src="card.image"
            :srcset="coverSet(card.image)"
            sizes="(min-width: 640px) 300px, 62vw"
            alt=""
            width="720"
            height="900"
            class="absolute inset-0 size-full object-cover"
            :style="{ objectPosition: card.position }"
          />
          <span :class="['absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-white ring-2 ring-white', TONES[card.tone].badge]">{{ card.badge }}</span>
        </div>

        <!-- solid text panel in the section's colour -->
        <div :class="['border-t border-line px-4 pb-4 pt-3', TONES[card.tone].panel]">
          <p class="font-display text-xl leading-tight text-ink">{{ card.title }}</p>
          <p :class="['mt-0.5 text-[13px] font-semibold', TONES[card.tone].accent]">{{ card.accent }}</p>
          <p class="mt-1 flex items-center gap-1.5 text-xs text-ink-soft"><Icon :name="card.icon" class="size-3.5 shrink-0" />{{ card.detail }}</p>
          <NuxtLink
            :to="card.to"
            :tabindex="place(i) === 0 ? 0 : -1"
            class="mt-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-cream transition hover:bg-rose-deep"
          >
            {{ card.button }} <Icon name="arrow-right" class="size-4" />
          </NuxtLink>
        </div>

        <!-- a card at the back: tapping anywhere on it brings it to the front -->
        <button v-if="place(i) !== 0" type="button" tabindex="-1" class="absolute inset-0 cursor-pointer bg-cream/45" :aria-label="`Show ${card.title}`" @click="manual(place(i) === 1 ? 1 : -1)" />
      </article>
    </div>

    <div class="relative z-30 mx-auto -mt-3 flex w-fit items-center gap-1 rounded-full bg-white p-1 text-ink shadow-md ring-1 ring-line">
      <button type="button" class="grid size-9 place-items-center rounded-full hover:bg-rose-soft" aria-label="Previous card" @click="manual(-1)">
        <Icon name="arrow-right" class="size-4 rotate-180" />
      </button>
      <span class="min-w-12 text-center text-xs font-semibold tabular-nums" aria-live="polite">{{ front + 1 }} / {{ count }}</span>
      <button type="button" class="grid size-9 place-items-center rounded-full hover:bg-rose-soft" aria-label="Next card" @click="manual(1)">
        <Icon name="arrow-right" class="size-4" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.deck-card {
  transform-origin: 50% 100%;
  transition: transform 0.6s cubic-bezier(0.22, 0.8, 0.28, 1), box-shadow 0.6s ease;
}
.deck-0 {
  z-index: 20;
  transform: translateX(-50%);
  box-shadow: 0 24px 44px -24px rgba(18, 60, 62, 0.45);
}
.deck-1 {
  z-index: 10;
  transform: translateX(-31%) translateY(7%) rotate(8deg) scale(0.87);
  box-shadow: 0 14px 26px -20px rgba(18, 60, 62, 0.35);
}
.deck-2 {
  z-index: 9;
  transform: translateX(-69%) translateY(7%) rotate(-8deg) scale(0.87);
  box-shadow: 0 14px 26px -20px rgba(18, 60, 62, 0.35);
}
</style>
