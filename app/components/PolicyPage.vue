<script setup lang="ts">
defineProps<{ eyebrow: string; title: string; lead: string; updated: string }>()
const contact = computed(() => contactLink())
</script>

<template>
  <div class="mx-auto max-w-3xl px-4 py-7 sm:px-6 sm:py-9">
    <p class="eyebrow text-rose-deep">{{ eyebrow }}</p>
    <h1 class="mt-2 text-3xl text-ink sm:text-4xl">{{ title }}</h1>
    <p class="mt-3 text-[15px] leading-7 text-ink-soft">{{ lead }}</p>
    <p class="mt-2 text-xs text-ink-soft/80">Last updated {{ updated }}</p>
    <div class="policy mt-6 space-y-7">
      <slot />
    </div>
    <div class="mt-8 flex flex-wrap items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-line">
      <p class="text-sm text-ink">
        Questions? WhatsApp us or call
        <a :href="SHOP.phone.href" class="font-semibold underline decoration-rose underline-offset-4">{{ SHOP.phone.display }}</a>.
      </p>
      <a
        v-if="contact"
        :href="contact"
        target="_blank"
        rel="noopener"
        class="ml-auto inline-flex min-h-10 items-center gap-2 rounded-full bg-[#1f7a4d] px-4 text-sm font-semibold text-white"
      >
        <Icon name="whatsapp" class="size-4" /> Message Lensharz
      </a>
    </div>
  </div>
</template>

<style scoped>
.policy :deep(h2) {
  font-size: 1.3rem;
  color: var(--color-ink);
  margin-bottom: 0.5rem;
}
.policy :deep(p),
.policy :deep(li) {
  color: var(--color-ink-soft);
  font-size: 0.95rem;
  line-height: 1.7;
}
.policy :deep(ul) {
  list-style: disc;
  padding-left: 1.2rem;
}
.policy :deep(ol) {
  list-style: decimal;
  padding-left: 1.2rem;
}
.policy :deep(li + li) {
  margin-top: 0.3rem;
}
.policy :deep(strong) {
  color: var(--color-ink);
  font-weight: 600;
}
.policy :deep(table) {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 0 0 1px var(--color-line);
  font-size: 0.9rem;
}
.policy :deep(th),
.policy :deep(td) {
  padding: 0.6rem 0.9rem;
  text-align: left;
  vertical-align: top;
  border-top: 1px solid var(--color-line);
  color: var(--color-ink-soft);
}
.policy :deep(thead th) {
  border-top: 0;
  color: var(--color-ink);
  font-weight: 600;
  background: var(--color-cream-deep);
}
</style>
