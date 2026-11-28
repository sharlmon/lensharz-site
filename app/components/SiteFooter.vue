<script setup lang="ts">
const contact = computed(() => ({ whatsapp_url: contactLink() }))
</script>

<template>
  <footer class="mt-14 bg-ink text-cream">
    <div class="mx-auto grid max-w-6xl gap-7 px-4 py-9 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
      <div>
        <p class="font-display text-2xl">Lensharz</p>
        <p class="mt-3 max-w-xs text-sm leading-6 text-cream/75">
          Baby essentials and beauty favourites, chosen with care in Nairobi.
        </p>
        <div class="mt-4 flex gap-2">
          <a
            v-for="social in SHOP.socials"
            :key="social.name"
            :href="social.url"
            target="_blank"
            rel="noopener"
            :aria-label="`Lensharz on ${social.name}`"
            class="grid size-10 place-items-center rounded-full bg-cream/10 text-cream transition hover:bg-gold-soft hover:text-ink"
          >
            <Icon :name="social.icon" class="size-[18px]" />
          </a>
        </div>
      </div>
      <div>
        <p class="eyebrow text-gold-soft">Shop</p>
        <ul class="mt-4 space-y-2 text-sm">
          <li><NuxtLink to="/baby" class="hover:text-gold-soft">Baby &amp; Kids</NuxtLink></li>
          <li>
            <NuxtLink to="/beauty" class="hover:text-gold-soft">Beauty and Personal Care</NuxtLink>
          </li>
          <li><NuxtLink to="/search" class="hover:text-gold-soft">Search</NuxtLink></li>
          <li><NuxtLink to="/size-guide" class="hover:text-gold-soft">Nappy size guide</NuxtLink></li>
          <li><NuxtLink to="/videos" class="hover:text-gold-soft">Videos</NuxtLink></li>
        </ul>
      </div>
      <div>
        <p class="eyebrow text-gold-soft">Help</p>
        <ul class="mt-4 space-y-2 text-sm">
          <li><NuxtLink to="/returns" class="hover:text-gold-soft">Returns and refunds</NuxtLink></li>
          <li><NuxtLink to="/privacy" class="hover:text-gold-soft">Privacy</NuxtLink></li>
        </ul>
      </div>
      <div>
        <p class="eyebrow text-gold-soft">
          Visit or message us
        </p>
        <p class="mt-4 text-sm leading-6">{{ SHOP.address }}</p>
        <a :href="SHOP.phone.href" class="mt-3 flex w-fit items-center gap-2 text-sm font-semibold hover:text-gold-soft">
          <Icon name="phone" class="size-4" /> {{ SHOP.phone.display }}
        </a>
        <a
          v-if="contact?.whatsapp_url"
          :href="contact.whatsapp_url"
          target="_blank"
          rel="noopener"
          class="mt-3 inline-flex items-center gap-2 text-sm font-semibold hover:text-gold-soft"
        >
          <Icon name="whatsapp" class="size-4" /> Chat on WhatsApp
        </a>
      </div>
    </div>
    <div class="border-t border-cream/10">
      <p class="mx-auto max-w-6xl px-4 pb-24 pt-4 text-xs text-cream/60 sm:px-6">
        © {{ new Date().getFullYear() }} Lensharz, part of {{ SHOP.partOf }}. Prices in Kenyan
        shillings.
      </p>
    </div>
  </footer>
</template>
