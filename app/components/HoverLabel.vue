<script setup lang="ts">
// A small label beside a round floating button, shown while the mouse is over it (or it has
// keyboard focus). It opens to the left, or to the right for buttons on the left side.
withDefaults(defineProps<{ text: string; side?: 'left' | 'right' }>(), { side: 'left' })
</script>

<template>
  <span
    aria-hidden="true"
    :class="[
      'pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-ink px-3.5 py-2 text-[13px] font-semibold text-cream opacity-0 shadow-lg transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100',
      side === 'left' ? 'right-full mr-3 translate-x-2' : 'left-full ml-3 -translate-x-2'
    ]"
    >{{ text }}</span
  >
</template>
