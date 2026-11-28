<script setup lang="ts">
defineProps<{ items: ReadonlyArray<{ question: string; answer: string }> }>()
</script>

<template>
  <div class="divide-y divide-line border-y border-line">
    <details v-for="item in items" :key="item.question" class="group">
      <summary
        class="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-medium text-ink [&::-webkit-details-marker]:hidden"
      >
        <span>{{ item.question }}</span>
        <UIcon
          name="i-lucide-plus"
          class="size-5 shrink-0 text-gold-deep transition-transform group-open:rotate-45"
        />
      </summary>
      <p class="pb-5 pr-9 text-sm leading-7 text-ink-soft">{{ item.answer }}</p>
    </details>
  </div>
</template>
