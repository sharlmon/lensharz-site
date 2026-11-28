<script setup lang="ts">

const route = useRoute()
const handle = String(route.params.handle)
const { data: product } = await useAsyncData(`product-${handle}`, () => getProduct(handle))
if (!product.value) {
  throw createError({ statusCode: 404, statusMessage: 'Product not found', fatal: true })
}
const p = product.value

const isBeauty = p.category?.handle === 'beauty-personal-care'
const images = computed(() => (p.images.length ? p.images : p.thumbnail ? [p.thumbnail] : []))
const active = ref(0)
const variantId = ref(p.variants.find(v => v.available)?.id ?? p.variants[0]!.id)
const variant = computed(() => p.variants.find(v => v.id === variantId.value)!)
const showVariants = computed(() => p.variants.length > 1 || p.variants[0]!.title !== 'Default')

const { data: related } = await useAsyncData(`related-${handle}`, () =>
  searchCatalogue({ category: isLensharzCategory(p.category?.handle) ? p.category.handle : 'baby-kids', limit: 5 })
)
const relatedItems = computed(() =>
  (related.value?.items ?? []).filter(i => i.handle !== p.handle).slice(0, 4)
)

const { add } = useBag()
const added = ref(false)
const addToBag = () => {
  add({
    handle: p.handle,
    variantId: variant.value.id,
    title: p.title,
    variantTitle: variant.value.title,
    image: images.value[0]?.url ?? null,
    price: variant.value.price.amount
  })
  added.value = true
  setTimeout(() => (added.value = false), 2500)
}

const ordering = ref(false)
const orderError = ref('')
const orderOnWhatsApp = async () => {
  ordering.value = true
  orderError.value = ''
  try {
    const link = await orderLink([{ handle: p.handle, variantId: variant.value.id, quantity: 1 }])
    window.open(link, '_blank', 'noopener')
  } catch {
    orderError.value =
      'WhatsApp ordering is not available right now. Please call or visit the shop.'
  } finally {
    ordering.value = false
  }
}

const answers = computed(() => [
  {
    question: `How much is ${p.title} in Kenya?`,
    answer: `${formatKes(variant.value.price.amount)} at Lensharz. Our team confirms the price and delivery on WhatsApp before you pay.`
  },
  {
    question: 'Is it genuine and new?',
    answer: 'Yes. It is a brand product in its original, sealed pack.'
  },
  {
    question: 'Can I return it?',
    answer:
      'Faulty or not-as-described items are replaced or refunded. Unopened, sealed items can be returned within 7 days.'
  }
])

useSeoMeta({
  title: `${p.title} price in Kenya | Lensharz`,
  description:
    p.description ?? `${p.title}, ${formatKes(p.price_range.minimum.amount)} at Lensharz, Nairobi.`,
  ogImage: images.value[0]?.url
})
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 sm:px-6">
    <nav class="flex flex-wrap gap-2 py-5 text-sm text-ink-soft" aria-label="Breadcrumb">
      <NuxtLink to="/" class="hover:text-ink">Home</NuxtLink>
      <span aria-hidden="true">/</span>
      <NuxtLink :to="categoryPath(p.category?.handle)" class="hover:text-ink">{{
        isBeauty ? 'Beauty' : 'Baby & Kids'
      }}</NuxtLink>
    </nav>

    <div class="grid gap-10 md:grid-cols-2 md:gap-14">
      <!-- Gallery -->
      <div class="md:sticky md:top-28 md:self-start">
        <div
          :class="[
            'aspect-square overflow-hidden rounded-[2rem] p-8',
            isBeauty ? 'bg-blush' : 'bg-sage'
          ]"
        >
          <img
            v-if="images[active]"
            :src="images[active]!.url"
            :alt="images[active]!.alt ?? p.title"
            width="800"
            height="800"
            class="size-full object-contain mix-blend-multiply"
          />
        </div>
        <div v-if="images.length > 1" class="mt-4 flex gap-3">
          <button
            v-for="(image, i) in images"
            :key="image.url"
            type="button"
            :class="[
              'size-20 overflow-hidden rounded-2xl bg-white p-2 ring-2',
              i === active ? 'ring-gold' : 'ring-transparent'
            ]"
            :aria-label="`Photo ${i + 1}`"
            @click="active = i"
          >
            <img
              :src="image.url"
              alt=""
              width="160"
              height="160"
              class="size-full object-contain"
            />
          </button>
        </div>
      </div>

      <!-- Details -->
      <div>
        <p
          :class="[
            'text-xs font-semibold uppercase tracking-[0.2em]',
            isBeauty ? 'text-blush-deep' : 'text-sage-deep'
          ]"
        >
          {{ isBeauty ? 'Beauty and Personal Care' : 'Baby & Kids' }}
        </p>
        <h1 class="mt-3 text-3xl leading-tight text-ink sm:text-4xl">{{ p.title }}</h1>
        <p class="mt-5 font-display text-3xl font-semibold text-gold-deep">
          {{ formatKes(variant.price.amount) }}
        </p>
        <p
          class="mt-2 flex items-center gap-2 text-sm"
          :class="variant.available ? 'text-sage-deep' : 'text-blush-deep'"
        >
          <span
            class="size-2 rounded-full"
            :class="variant.available ? 'bg-sage-deep' : 'bg-blush-deep'"
          />
          {{ variant.available ? 'In stock' : 'Sold out' }}
        </p>

        <div v-if="showVariants" class="mt-8">
          <p class="text-sm font-medium text-ink">Size</p>
          <div class="mt-3 flex flex-wrap gap-2">
            <button
              v-for="v in p.variants"
              :key="v.id"
              type="button"
              :disabled="!v.available"
              :class="[
                'min-h-11 rounded-full px-5 text-sm ring-1 transition disabled:opacity-40',
                v.id === variantId
                  ? 'bg-ink text-cream ring-ink'
                  : 'bg-white text-ink ring-line hover:ring-gold'
              ]"
              :aria-pressed="v.id === variantId"
              @click="variantId = v.id"
            >
              {{ v.title }}
            </button>
          </div>
        </div>

        <div class="mt-8 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            :disabled="!variant.available"
            class="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-cream transition hover:bg-gold-deep disabled:opacity-50"
            @click="addToBag"
          >
            <UIcon :name="added ? 'i-lucide-check' : 'i-lucide-shopping-bag'" class="size-4" />
            {{ added ? 'Added to bag' : 'Add to bag' }}
          </button>
          <button
            type="button"
            :disabled="!variant.available || ordering"
            class="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-[#1f7a4d] px-6 py-3.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-50"
            @click="orderOnWhatsApp"
          >
            <UIcon name="i-lucide-message-circle" class="size-4" /> Order on WhatsApp
          </button>
        </div>
        <p v-if="added" class="mt-3 text-sm text-ink-soft">
          Added.
          <NuxtLink
            to="/bag"
            class="font-semibold text-ink underline decoration-gold underline-offset-4"
            >View your bag</NuxtLink
          >
        </p>
        <p v-if="orderError" class="mt-3 text-sm text-blush-deep" role="alert">{{ orderError }}</p>
        <p class="mt-4 text-xs leading-5 text-ink-soft">
          Nothing is paid on this site. Our team confirms your order, delivery and payment on
          WhatsApp.
        </p>

        <div v-if="p.description" class="mt-10 border-t border-line pt-8">
          <h2 class="text-xl text-ink">About this product</h2>
          <p class="mt-3 whitespace-pre-line text-sm leading-7 text-ink-soft">
            {{ p.description }}
          </p>
        </div>

        <dl
          v-if="p.facts?.specs.length"
          class="mt-8 divide-y divide-line rounded-3xl bg-white px-5 ring-1 ring-line"
        >
          <div
            v-for="spec in p.facts.specs"
            :key="spec.label"
            class="grid grid-cols-[8rem_1fr] gap-4 py-3.5 text-sm"
          >
            <dt class="text-ink-soft">{{ spec.label }}</dt>
            <dd class="font-medium text-ink">{{ spec.value }}</dd>
          </div>
        </dl>

        <div v-for="list in p.facts?.lists ?? []" :key="list.title" class="mt-8">
          <h3 class="text-base font-semibold text-ink">{{ list.title }}</h3>
          <ul class="mt-3 space-y-2 text-sm text-ink-soft">
            <li v-for="item in list.items" :key="item" class="flex gap-2">
              <UIcon name="i-lucide-check" class="mt-0.5 size-4 shrink-0 text-gold-deep" />{{
                item
              }}
            </li>
          </ul>
        </div>

        <div class="mt-10">
          <h2 class="text-xl text-ink">Quick answers</h2>
          <div class="mt-4"><FaqAccordion :items="answers" /></div>
        </div>
      </div>
    </div>

    <section v-if="relatedItems.length" class="mt-20">
      <h2 class="text-3xl text-ink">You may also like</h2>
      <div class="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        <ProductCard v-for="item in relatedItems" :key="item.id" :product="item" />
      </div>
    </section>
  </div>
</template>
