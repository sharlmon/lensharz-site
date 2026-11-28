<script setup lang="ts">
// A small label to the left of a round floating button, shown while the mouse is over it (or it has
// keyboard focus). The button needs the classes "group relative" or "group" with its own position.
defineProps<{ text: string }>()
</script>

<template>
  <span
    aria-hidden="true"
    class="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 translate-x-2 whitespace-nowrap rounded-full bg-ink px-3.5 py-2 text-[13px] font-semibold text-cream opacity-0 shadow-lg transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
    >{{ text }}</span
  >
</template>
