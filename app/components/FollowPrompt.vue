<script setup lang="ts">
// "Follow us on TikTok": slides in 3 seconds after someone arrives, once per visit. It stays until
// they follow or close it. Nothing is sent to TikTok unless they tap it.
import { TIKTOK_HANDLE } from '~/data/social'

const SEEN_NAME = 'lensharz-follow-seen'
const visible = ref(false)
const route = useRoute()
let timer: ReturnType<typeof setTimeout> | undefined

const seen = () => {
  try {
    return sessionStorage.getItem(SEEN_NAME) === '1'
  } catch {
    return false
  }
}
const close = () => {
  visible.value = false
  try {
    sessionStorage.setItem(SEEN_NAME, '1')
  } catch {
    // private browsing: it may show again on the next visit
  }
}

onMounted(() => {
  if (seen()) return
  timer = setTimeout(() => (visible.value = true), 3000)
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <Transition name="follow">
    <!-- hidden on the bag page so it never sits over an order -->
    <div
      v-if="visible && route.path !== '/bag'"
      class="fixed bottom-4 left-4 z-40 flex max-w-[calc(100vw-6rem)] items-center gap-1 rounded-full bg-ink p-1.5 pr-1 text-cream shadow-[0_12px_30px_-8px_rgba(43,36,32,0.55)] ring-1 ring-white/20"
    >
      <a
        :href="`https://www.tiktok.com/@${TIKTOK_HANDLE}`"
        target="_blank"
        rel="noopener"
        class="flex min-h-10 min-w-0 items-center gap-2.5 rounded-full pr-1 text-sm font-semibold"
        @click="close"
      >
        <span class="grid size-10 shrink-0 place-items-center rounded-full bg-cream text-ink">
          <Icon name="tiktok" class="size-5" />
        </span>
        <span class="truncate">Follow us on TikTok</span>
      </a>
      <button type="button" class="grid size-9 shrink-0 place-items-center rounded-full text-cream/70 hover:bg-white/10 hover:text-cream" aria-label="Close" @click="close">
        <Icon name="x" class="size-4" />
      </button>
    </div>
  </Transition>
</template>

<style scoped>
.follow-enter-active,
.follow-leave-active {
  transition: transform 0.35s ease, opacity 0.35s ease;
}
.follow-enter-from,
.follow-leave-to {
  transform: translateY(140%);
  opacity: 0;
}
</style>
