<script setup lang="ts">
const contact = computed(() => ({ whatsapp_url: contactLink() }))
const links = [
  { to: '/baby', label: 'Baby & Kids' },
  { to: '/beauty', label: 'Beauty' },
  { to: '/size-guide', label: 'Size guide' },
  { to: '/videos', label: 'Videos' },
  { to: '/search', label: 'Search' },
  { to: '/returns', label: 'Returns' },
  { to: '/privacy', label: 'Privacy' }
]
</script>

<template>
  <footer class="mt-10 bg-ink text-cream">
    <!-- The right padding keeps the text clear of the floating buttons. -->
    <div class="mx-auto max-w-6xl py-5 pl-4 pr-[4.75rem] sm:pl-6 xl:pr-6">
      <div class="flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
        <div class="flex items-center gap-4">
          <p class="font-display text-xl">Lensharz</p>
          <div class="flex gap-1.5">
            <a
              v-for="social in SHOP.socials"
              :key="social.name"
              :href="social.url"
              target="_blank"
              rel="noopener"
              :aria-label="`Lensharz on ${social.name}`"
              class="grid size-9 place-items-center rounded-full bg-cream/10 transition hover:bg-gold-soft hover:text-ink"
            >
              <Icon :name="social.icon" class="size-4" />
            </a>
          </div>
        </div>
        <nav aria-label="Footer">
          <ul class="flex flex-wrap gap-x-4 text-sm">
            <li v-for="link in links" :key="link.to">
              <NuxtLink :to="link.to" class="inline-block py-1 hover:text-gold-soft">{{ link.label }}</NuxtLink>
            </li>
          </ul>
        </nav>
      </div>
      <div class="mt-3 border-t border-cream/10 pt-3 text-xs leading-5 text-cream/70">
        <p>{{ SHOP.address }}</p>
        <p class="flex flex-wrap gap-x-4">
          <a :href="SHOP.phone.href" class="inline-flex items-center gap-1.5 py-1 font-semibold text-cream hover:text-gold-soft">
            <Icon name="phone" class="size-3.5" /> {{ SHOP.phone.display }}
          </a>
          <a
            v-if="contact.whatsapp_url"
            :href="contact.whatsapp_url"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center gap-1.5 py-1 font-semibold text-cream hover:text-gold-soft"
          >
            <Icon name="whatsapp" class="size-3.5" /> WhatsApp
          </a>
        </p>
        <p class="text-cream/55">© {{ new Date().getFullYear() }} Lensharz, part of {{ SHOP.partOf }}. Prices in KES.</p>
      </div>
    </div>
  </footer>
</template>
