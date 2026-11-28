<script setup lang="ts">
const { count } = useBag()
const open = ref(false)
const route = useRoute()
watch(
  () => route.fullPath,
  () => (open.value = false)
)
const links = [
  { to: '/baby', label: 'Baby & Kids' },
  { to: '/beauty', label: 'Beauty' },
  { to: '/videos', label: 'Videos' },
  { to: '/about', label: 'Visit us' }
]
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line bg-cream/90 backdrop-blur">
    <div class="relative mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 sm:h-16 sm:px-6">
      <button
        type="button"
        class="-ml-2 grid size-11 place-items-center rounded-full text-ink md:hidden"
        :aria-expanded="open"
        aria-label="Menu"
        @click="open = !open"
      >
        <Icon :name="open ? 'i-lucide-x' : 'i-lucide-menu'" class="size-6" />
      </button>
      <!-- Centred on phones, beside the menu links on wider screens. -->
      <NuxtLink
        to="/"
        class="absolute left-1/2 flex -translate-x-1/2 items-center gap-2.5 md:static md:translate-x-0 md:gap-3"
        aria-label="Lensharz home"
      >
        <img
          :src="asset('icon-192.png')"
          alt=""
          width="44"
          height="44"
          class="size-9 rounded-[10px] sm:size-10"
        />
        <span class="font-display text-xl font-semibold max-[359px]:text-lg sm:text-2xl tracking-tight text-ink">Lensharz</span>
      </NuxtLink>
      <nav class="ml-6 hidden gap-1 md:flex" aria-label="Main">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="rounded-full px-4 py-2 text-sm font-medium text-ink-soft transition hover:bg-cream-deep hover:text-ink"
          active-class="!bg-rose-soft !text-ink"
          >{{ link.label }}</NuxtLink
        >
      </nav>
      <div class="ml-auto flex items-center gap-1">
        <NuxtLink
          to="/search"
          class="grid size-11 place-items-center rounded-full text-ink hover:bg-cream-deep max-[359px]:size-9"
          aria-label="Search"
        >
          <Icon name="i-lucide-search" class="size-5" />
        </NuxtLink>
        <NuxtLink
          to="/bag"
          class="relative grid size-11 place-items-center rounded-full text-ink hover:bg-cream-deep max-[359px]:size-9"
          :aria-label="`Bag, ${count} items`"
        >
          <Icon name="i-lucide-shopping-bag" class="size-5" />
          <ClientOnly>
            <span
              v-if="count"
              class="absolute right-1 top-1 grid min-w-5 place-items-center rounded-full bg-rose-deep px-1 text-[11px] font-semibold text-white"
              >{{ count }}</span
            >
          </ClientOnly>
        </NuxtLink>
      </div>
    </div>
    <nav v-if="open" class="border-t border-line bg-cream px-4 pb-4 md:hidden" aria-label="Main">
      <NuxtLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="block border-b border-line py-4 font-display text-xl text-ink"
        >{{ link.label }}</NuxtLink
      >
    </nav>
  </header>
</template>
