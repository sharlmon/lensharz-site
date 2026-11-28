<script setup lang="ts">
const contact = computed(() => ({ whatsapp_url: contactLink() }))
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
      >Skip to content</a
    >
    <SiteHeader />
    <main id="main" class="flex-1">
      <slot />
    </main>
    <SiteFooter />
    <a
      v-if="contact?.whatsapp_url"
      :href="contact.whatsapp_url"
      target="_blank"
      rel="noopener"
      class="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#1f7a4d] text-white shadow-lg ring-4 ring-white/70 transition hover:scale-105"
      aria-label="Chat with Lensharz on WhatsApp"
    >
      <UIcon name="i-lucide-message-circle" class="size-7" />
    </a>
  </div>
</template>
