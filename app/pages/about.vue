<script setup lang="ts">
useSeoMeta({
  title: 'Visit Lensharz at Revlon Plaza, Nairobi',
  description:
    'Lensharz baby and beauty shop, Revlon Plaza, 2nd floor, Nairobi. Message us on WhatsApp to check stock or order for delivery.'
})
const contact = computed(() => ({ whatsapp_url: contactLink() }))
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
    <div class="grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-center">
      <div>
        <p class="eyebrow text-gold-deep">Visit us</p>
        <h1 class="mt-3 text-4xl text-ink sm:text-5xl">Lensharz, Revlon Plaza</h1>
        <p class="mt-5 max-w-lg leading-7 text-ink-soft">
          Lensharz is a baby and beauty shop in Nairobi, part of Hodari Stores. We stock nappies,
          wipes and baby essentials alongside skincare and personal care favourites, in their
          original packs.
        </p>
        <dl class="mt-8 space-y-4">
          <div class="flex gap-4">
            <dt
              class="grid size-11 shrink-0 place-items-center rounded-full bg-gold-soft text-gold-deep"
            >
              <Icon name="i-lucide-map-pin" class="size-5" /><span class="sr-only">Address</span>
            </dt>
            <dd class="pt-2.5 text-ink">
              {{ SHOP.address }} (CBD)
              <a :href="SHOP.mapsUrl" target="_blank" rel="noopener" class="ml-1 font-semibold underline decoration-gold underline-offset-4">Open in Google Maps</a>
            </dd>
          </div>
          <div class="flex gap-4">
            <dt
              class="grid size-11 shrink-0 place-items-center rounded-full bg-gold-soft text-gold-deep"
            >
              <Icon name="i-lucide-message-circle" class="size-5" /><span class="sr-only"
                >WhatsApp</span
              >
            </dt>
            <dd class="pt-2.5">
              <a
                v-if="contact?.whatsapp_url"
                :href="contact.whatsapp_url"
                target="_blank"
                rel="noopener"
                class="font-semibold text-ink underline decoration-gold underline-offset-4"
                >Message us on WhatsApp</a
              >
              <span v-else class="text-ink-soft">WhatsApp coming soon</span>
            </dd>
          </div>
        </dl>
      </div>
      <div class="rounded-2xl bg-sage p-8 text-center">
        <img
          :src="asset('brands/lensharz-logo-v1-320.webp')"
          alt="Lensharz logo"
          width="200"
          height="200"
          class="mx-auto size-40 rounded-full"
        />
        <p class="mt-6 font-display text-2xl text-sage-deep">Chosen with care in Nairobi</p>
      </div>
    </div>
    <div class="mt-8 overflow-hidden rounded-2xl ring-1 ring-line">
      <iframe
        :src="SHOP.mapsEmbed"
        title="Map: Lensharz at Revlon Plaza, Nairobi CBD"
        class="block h-72 w-full sm:h-96"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        allowfullscreen
      />
    </div>
  </div>
</template>
