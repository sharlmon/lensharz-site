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
}

const props = defineProps<{ cards: DeckCard[] }>()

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
        :class="['deck-card absolute left-1/2 top-0 h-[92%] w-[66%] overflow-hidden rounded-3xl bg-ink ring-1 ring-white/60', `deck-${place(i)}`]"
        :aria-hidden="place(i) !== 0"
        :aria-label="`${i + 1} of ${count}: ${card.title}`"
      >
        <div v-if="card.fit === 'pack'" class="absolute inset-0 bg-gradient-to-b from-sage to-cream">
          <img :src="resized(card.image, 480)" :srcset="srcset(card.image, 480)" alt="" width="480" height="600" :fetchpriority="i === 0 ? 'high' : 'auto'" class="absolute inset-x-5 top-12 h-[46%] w-[calc(100%-2.5rem)] rounded-2xl bg-white object-contain p-3 shadow-sm" />
        </div>
        <img v-else :src="card.image" alt="" width="720" height="900" class="absolute inset-0 size-full object-cover" :style="{ objectPosition: card.position }" />

        <span class="absolute left-3 top-3 rounded-full bg-gold-deep px-3 py-1 text-xs font-semibold text-white shadow ring-1 ring-white/50">{{ card.badge }}</span>

        <div class="absolute inset-x-0 bottom-0 border-t border-white/20 bg-black/60 p-4 text-white backdrop-blur-sm">
          <p class="font-display text-xl leading-tight">{{ card.title }}</p>
          <p class="mt-1 text-[13px] font-semibold text-gold-soft">{{ card.accent }}</p>
          <p class="mt-1 flex items-center gap-1.5 text-xs text-white/80"><Icon :name="card.icon" class="size-3.5 shrink-0" />{{ card.detail }}</p>
          <NuxtLink
            :to="card.to"
            :tabindex="place(i) === 0 ? 0 : -1"
            class="mt-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-cream px-4 text-sm font-semibold text-ink transition hover:bg-gold-soft"
          >
            {{ card.button }} <Icon name="arrow-right" class="size-4" />
          </NuxtLink>
        </div>

        <!-- a card at the back: tapping anywhere on it brings it to the front -->
        <button v-if="place(i) !== 0" type="button" tabindex="-1" class="absolute inset-0 cursor-pointer bg-black/35" :aria-label="`Show ${card.title}`" @click="manual(place(i) === 1 ? 1 : -1)" />
      </article>
    </div>

    <div class="relative z-30 mx-auto -mt-3 flex w-fit items-center gap-1 rounded-full bg-ink/85 p-1 text-cream shadow-lg">
      <button type="button" class="grid size-9 place-items-center rounded-full hover:bg-white/15" aria-label="Previous card" @click="manual(-1)">
        <Icon name="arrow-right" class="size-4 rotate-180" />
      </button>
      <span class="min-w-12 text-center text-xs font-semibold tabular-nums" aria-live="polite">{{ front + 1 }} / {{ count }}</span>
      <button type="button" class="grid size-9 place-items-center rounded-full hover:bg-white/15" aria-label="Next card" @click="manual(1)">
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
  box-shadow: 0 28px 50px -22px rgba(43, 36, 32, 0.6);
}
.deck-1 {
  z-index: 10;
  transform: translateX(-31%) translateY(7%) rotate(8deg) scale(0.87);
  box-shadow: 0 18px 30px -20px rgba(43, 36, 32, 0.5);
}
.deck-2 {
  z-index: 9;
  transform: translateX(-69%) translateY(7%) rotate(-8deg) scale(0.87);
  box-shadow: 0 18px 30px -20px rgba(43, 36, 32, 0.5);
}
</style>
