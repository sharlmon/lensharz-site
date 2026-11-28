<script setup lang="ts">
const props = defineProps<{ error: { statusCode: number } }>()
useSeoMeta({
  robots: 'noindex',
  title:
    props.error.statusCode === 404 ? 'Page not found | Lensharz' : 'Something went wrong | Lensharz'
})
</script>

<template>
  <NuxtLayout>
    <div class="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 class="text-4xl text-ink">
        {{ error.statusCode === 404 ? 'We could not find that page' : 'Something went wrong' }}
      </h1>
      <p class="mt-4 text-ink-soft">Try the baby or beauty range instead.</p>
      <div class="mt-8 flex justify-center gap-3">
        <button
          type="button"
          class="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream"
          @click="clearError({ redirect: '/baby' })"
        >
          Shop baby
        </button>
        <button
          type="button"
          class="rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink ring-1 ring-line"
          @click="clearError({ redirect: '/beauty' })"
        >
          Shop beauty
        </button>
      </div>
    </div>
  </NuxtLayout>
</template>
