<script setup lang="ts">
// The TikTok button: slides in 3 seconds after someone arrives and stays just above the WhatsApp
// button. Nothing is sent to TikTok unless they tap it.
import { TIKTOK_HANDLE } from '~/data/social'

const visible = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  timer = setTimeout(() => (visible.value = true), 3000)
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <Transition name="follow">
    <!-- the WhatsApp button below is 3.25rem tall at 1rem from the bottom -->
    <a
      v-if="visible"
      :href="`https://www.tiktok.com/@${TIKTOK_HANDLE}`"
      target="_blank"
      rel="noopener"
      class="group fixed bottom-[5.25rem] right-4 z-40 grid size-13 place-items-center rounded-full bg-black text-white shadow-lg ring-4 ring-white transition hover:scale-105"
      aria-label="Follow Lensharz on TikTok"
    >
      <HoverLabel text="Follow us" />
      <Icon name="tiktok" class="size-6" />
    </a>
  </Transition>
</template>

<style scoped>
.follow-enter-active {
  transition: transform 0.35s ease, opacity 0.35s ease;
}
.follow-enter-from {
  transform: translateY(60%) scale(0.6);
  opacity: 0;
}
</style>
