<script setup lang="ts">
useSeoMeta({ title: 'Your bag | Lensharz', robots: 'noindex, nofollow' })
const { lines, setQuantity, total, clear } = useBag()
const sending = ref(false)
const error = ref('')
const send = async () => {
  sending.value = true
  error.value = ''
  try {
    const link = await orderLink(lines.value.map(l => ({
          handle: l.handle,
          variantId: l.variantId,
          quantity: l.quantity
        })))
    window.open(link, '_blank', 'noopener')
  } catch (e: unknown) {
    error.value =
      e instanceof Error && e.message === 'unavailable'
        ? 'One of the products is no longer available. Please remove it and try again.'
        : 'WhatsApp ordering is not available right now. Please visit or call the shop.'
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <div class="mx-auto max-w-3xl px-4 py-12 sm:px-6">
    <h1 class="text-4xl text-ink">Your bag</h1>
    <ClientOnly>
      <div
        v-if="!lines.length"
        class="mt-10 rounded-[2rem] bg-white p-10 text-center ring-1 ring-line"
      >
        <p class="text-ink-soft">Your bag is empty.</p>
        <div class="mt-6 flex justify-center gap-3">
          <NuxtLink
            to="/baby"
            class="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream"
            >Shop baby</NuxtLink
          >
          <NuxtLink
            to="/beauty"
            class="rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink ring-1 ring-line"
            >Shop beauty</NuxtLink
          >
        </div>
      </div>
      <div v-else class="mt-8">
        <ul class="divide-y divide-line rounded-[2rem] bg-white px-5 ring-1 ring-line">
          <li v-for="line in lines" :key="line.variantId" class="flex gap-4 py-5">
            <NuxtLink
              :to="`/products/${line.handle}`"
              class="size-20 shrink-0 overflow-hidden rounded-2xl bg-cream p-2"
            >
              <img
                v-if="line.image"
                :src="line.image"
                alt=""
                width="160"
                height="160"
                class="size-full object-contain mix-blend-multiply"
              />
            </NuxtLink>
            <div class="flex min-w-0 flex-1 flex-col">
              <NuxtLink
                :to="`/products/${line.handle}`"
                class="line-clamp-2 text-sm font-medium text-ink"
                >{{ line.title }}</NuxtLink
              >
              <p class="mt-1 font-display font-semibold text-gold-deep">
                {{ formatKes(line.price) }}
              </p>
              <div class="mt-auto flex items-center gap-2 pt-2">
                <button
                  type="button"
                  class="grid size-9 place-items-center rounded-full ring-1 ring-line"
                  :aria-label="`One fewer ${line.title}`"
                  @click="setQuantity(line.variantId, line.quantity - 1)"
                >
                  <UIcon name="i-lucide-minus" class="size-4" />
                </button>
                <span class="w-6 text-center text-sm" aria-live="polite">{{ line.quantity }}</span>
                <button
                  type="button"
                  class="grid size-9 place-items-center rounded-full ring-1 ring-line"
                  :aria-label="`One more ${line.title}`"
                  @click="setQuantity(line.variantId, line.quantity + 1)"
                >
                  <UIcon name="i-lucide-plus" class="size-4" />
                </button>
                <button
                  type="button"
                  class="ml-auto text-xs text-ink-soft underline"
                  @click="setQuantity(line.variantId, 0)"
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        </ul>
        <div class="mt-6 flex items-center justify-between px-2">
          <span class="text-ink-soft">Total</span>
          <span class="font-display text-2xl font-semibold text-ink">{{ formatKes(total) }}</span>
        </div>
        <button
          type="button"
          :disabled="sending"
          class="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-[#1f7a4d] text-base font-semibold text-white hover:brightness-110 disabled:opacity-60"
          @click="send"
        >
          <UIcon name="i-lucide-message-circle" class="size-5" /> Send order on WhatsApp
        </button>
        <p v-if="error" class="mt-3 text-sm text-blush-deep" role="alert">{{ error }}</p>
        <p class="mt-4 text-center text-xs text-ink-soft">
          Delivery and payment are confirmed with you on WhatsApp. Nothing is paid on this site.
        </p>
        <button
          type="button"
          class="mx-auto mt-6 block text-xs text-ink-soft underline"
          @click="clear"
        >
          Empty the bag
        </button>
      </div>
    </ClientOnly>
  </div>
</template>
