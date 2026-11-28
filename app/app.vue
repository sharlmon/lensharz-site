<script setup lang="ts">
const route = useRoute()
const site = useSiteUrl()
const address = computed(() => `${site}${withSlash(route.path)}`)
const verification = String(useRuntimeConfig().public.googleVerification || '')

// One canonical address per page (filters and tracking parameters are left out).
useHead({ link: [{ key: 'canonical', rel: 'canonical', href: address }] })
useSeoMeta({
  ogUrl: () => address.value,
  ogLocale: 'en_KE',
  ogType: 'website',
  ...(verification ? { googleSiteVerification: verification } : {})
})
useJsonLd('shop', () => [
  storeData(site, {
    phone: SHOP.phone.href.replace('tel:', ''),
    lat: SHOP.location.lat,
    lng: SHOP.location.lng,
    map: SHOP.mapsUrl,
    socials: SHOP.socials.map(s => s.url)
  }),
  websiteData(site)
])
</script>

<template>
  <NuxtLayout>
    <NuxtPage :page-key="route => route.fullPath" />
  </NuxtLayout>
</template>
