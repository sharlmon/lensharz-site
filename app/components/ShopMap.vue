<script setup lang="ts">
// A real, zoomable map (OpenStreetMap) with a pin on Revlon Plaza. Loaded only in the browser
// and only when it scrolls into view, so it costs nothing on the first paint.

const props = withDefaults(defineProps<{ height?: string; zoom?: number; still?: string; directions?: boolean }>(), {
  directions: true,
  height: 'h-72',
  zoom: 17,
  still: 'map-revlon-plaza-z17.webp'
})
// Smaller copies of the two still pictures, so phones download less.
const STILL_SIZES: Record<string, number[]> = { 'map-revlon-plaza-z16.webp': [600, 900], 'map-revlon-plaza-z17.webp': [700, 1400] }
const stillSet = computed(() => STILL_SIZES[props.still]?.map(w => `${asset(props.still.replace('.webp', `-${w}.webp`))} ${w}w`).join(', '))
// The live map only replaces the still picture once its first tiles have arrived.
const live = ref(false)
const el = ref<HTMLElement | null>(null)
let map: import('leaflet').Map | null = null

onMounted(() => {
  const start = async () => {
    if (!el.value || map) return
    const L = await import('leaflet')
    const { lat, lng } = SHOP.location
    map = L.map(el.value, { scrollWheelZoom: false, zoomControl: true }).setView([lat, lng], props.zoom)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
    })
      .on('tileload', (event: { tile: HTMLImageElement }) => {
        // only a real map tile counts (some blockers answer with an empty image)
        if (event.tile.naturalWidth >= 256 && !live.value) {
          live.value = true
          // the container may have changed size since the map started; keep the pin in the middle
          requestAnimationFrame(() => map?.invalidateSize().setView([lat, lng], props.zoom))
        }
      })
      .addTo(map)
    const pin = L.divIcon({
      className: '',
      html: '<div class="shop-pin"><span></span></div>',
      iconSize: [34, 44],
      iconAnchor: [17, 42]
    })
    L.marker([lat, lng], { icon: pin, title: 'Lensharz, Revlon Plaza' })
      .addTo(map)
      .bindTooltip('Lensharz · 2nd floor, Shop No. 2', { direction: 'top', offset: [0, -40], permanent: true })
  }
  const io = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting)) {
      io.disconnect()
      void start()
    }
  }, { rootMargin: '200px' })
  if (el.value) io.observe(el.value)
})
onBeforeUnmount(() => map?.remove())
</script>

<template>
  <div :class="['relative overflow-hidden rounded-2xl bg-cream-deep ring-1 ring-line', height]">
    <!-- Still picture of the same map (OpenStreetMap), always visible, even when the live map cannot load -->
    <div v-show="!live" class="absolute inset-0">
      <img
        :src="asset(still)"
        :srcset="stillSet"
        sizes="(min-width: 1024px) 600px, 100vw"
        loading="lazy"
        alt="Map of Nairobi CBD with Revlon Plaza on Tubman Road in the centre"
        class="size-full object-cover object-center"
        decoding="async"
      />
      <div class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
        <div class="mb-1 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[12px] font-semibold text-ink shadow ring-1 ring-line">
          Lensharz · 2nd floor, Shop No. 2
        </div>
        <div class="shop-pin mx-auto"><span></span></div>
      </div>
      <span class="absolute bottom-1 right-2 text-[10px] text-ink-soft">© OpenStreetMap contributors</span>
    </div>
    <!-- Vue must not manage the classes of the element Leaflet draws into, so the fade sits on a wrapper -->
    <div :class="['absolute inset-0 transition-opacity', live ? 'opacity-100' : 'opacity-0']">
      <div ref="el" class="size-full" role="region" aria-label="Zoomable map of Revlon Plaza, Nairobi CBD" />
    </div>
    <a
      v-if="directions"
      :href="SHOP.mapsUrl"
      target="_blank"
      rel="noopener"
      class="absolute bottom-3 left-3 z-[500] inline-flex min-h-9 items-center gap-1.5 rounded-full bg-white px-3.5 text-xs font-semibold text-ink shadow-md ring-1 ring-line hover:ring-rose"
    >
      <Icon name="map-pin" class="size-3.5 text-rose-deep" /> Directions in Google Maps
    </a>
  </div>
</template>
