<script setup lang="ts">
// The round buttons that stay on screen: Instagram on the left; TikTok above WhatsApp on the right.
// All of them pop in 3 seconds after someone arrives. Nothing is sent to those companies unless a
// button is tapped.
import { TIKTOK_HANDLE } from '~/data/social'

const contact = computed(() => contactLink())
const instagram = SHOP.socials.find(s => s.name === 'Instagram')!

const visible = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
onMounted(() => {
  timer = setTimeout(() => (visible.value = true), 3000)
})
onBeforeUnmount(() => clearTimeout(timer))

const round = 'group fixed z-40 grid size-13 place-items-center rounded-full text-white ring-4 ring-white transition hover:scale-105'
</script>

<template>
  <Transition name="pop">
    <a
      v-if="visible"
      :href="instagram.url"
      target="_blank"
      rel="noopener"
      :class="[round, 'bottom-4 left-4 bg-[linear-gradient(45deg,#f09433_0%,#e6683c_25%,#dc2743_50%,#cc2366_75%,#bc1888_100%)] shadow-lg']"
      aria-label="Follow Lensharz on Instagram"
    >
      <HoverLabel text="Follow us" side="right" />
      <Icon name="instagram" class="size-6" />
    </a>
  </Transition>
  <Transition name="pop">
    <!-- the WhatsApp button below is 3.25rem tall at 1rem from the bottom -->
    <a
      v-if="visible"
      :href="`https://www.tiktok.com/@${TIKTOK_HANDLE}`"
      target="_blank"
      rel="noopener"
      :class="[round, 'bottom-[5.25rem] right-4 bg-black shadow-lg']"
      aria-label="Follow Lensharz on TikTok"
    >
      <HoverLabel text="Follow us" />
      <Icon name="tiktok" class="size-6" />
    </a>
  </Transition>
  <Transition name="pop">
    <a
      v-if="visible && contact"
      :href="contact"
      target="_blank"
      rel="noopener"
      :class="[round, 'bottom-4 right-4 bg-[#25D366] shadow-[0_8px_24px_-6px_rgba(37,211,102,0.6)]']"
      aria-label="Chat with Lensharz on WhatsApp"
    >
      <HoverLabel text="Chat with us" />
      <Icon name="whatsapp" class="size-7" />
    </a>
  </Transition>
</template>

<style scoped>
.pop-enter-active {
  transition: transform 0.35s ease, opacity 0.35s ease;
}
.pop-enter-from {
  transform: translateY(60%) scale(0.6);
  opacity: 0;
}
</style>
