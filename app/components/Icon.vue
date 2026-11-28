<script setup lang="ts">
import { ICONS } from '~/utils/icons'

const props = defineProps<{ name: string }>()
const body = computed(() => ICONS[props.name.replace(/^i-lucide-/, '')] ?? '')
</script>

<template>
  <!-- eslint-disable-next-line vue/no-v-html -- trusted, bundled icon markup -->
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" v-html="body" />
</template>
