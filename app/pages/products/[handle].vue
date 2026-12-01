<script setup lang="ts">

const route = useRoute()
const handle = String(route.params.handle)
const { data: product } = await useLiveData(`product-${handle}`, () => getProduct(handle))
if (!product.value) {
  throw createError({ statusCode: 404, statusMessage: 'Product not found', fatal: true })
}
const p = product.value

const isBeauty = p.category?.handle === 'beauty-personal-care'
const images = computed(() => (p.images.length ? p.images : p.thumbnail ? [p.thumbnail] : []))
const active = ref(0)
const variantId = ref(p.variants.find(v => v.available)?.id ?? p.variants[0]!.id)
const variant = computed(() => p.variants.find(v => v.id === variantId.value)!)
const showVariants = computed(() => p.variants.length > 1)

// Show the chosen option's own photo, when staff have linked one to it.
const photoFor = (url?: string) => images.value.findIndex(image => image.url === url)
watch(
  variantId,
  () => {
    const i = photoFor(variant.value.image_url)
    if (i >= 0) active.value = i
  },
  { immediate: true }
)

const optionName = p.variants[0]?.options?.[0]?.name
const optionLabel = !optionName || optionName === 'Option' ? 'Choose one' : optionName

const { data: related } = await useLiveData(`related-${handle}`, () =>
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
    image: variant.value.image_url ?? images.value[0]?.url ?? null,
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
      'WhatsApp ordering is not available right now. Please call us on 0720 870 431.'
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

const pageUrl = publicUrl(`/products/${p.handle}/`)
const shareText = computed(() => `${p.title}, ${formatKes(variant.value.price.amount)} at Lensharz`)
const shareLink = computed(
  () => `https://wa.me/?text=${encodeURIComponent(`${shareText.value}\n${pageUrl}`)}`
)
const restockLink = computed(() =>
  shopMessageLink(`Hello Lensharz, please tell me when "${p.title}" is back in stock.\n${pageUrl}`)
)
const copied = ref(false)
const copyLink = async () => {
  try {
    await navigator.clipboard.writeText(pageUrl)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    window.prompt('Copy this link', pageUrl)
  }
}

// WhatsApp and social apps read these when a link is shared: photo, name and price.
const ogImage = images.value[0] ? resized(images.value[0].url, 800).replace('f_webp', 'f_jpeg') : publicUrl('/og-default.jpg')
const { minimum, maximum } = p.price_range
const priceText = `${minimum.amount === maximum.amount ? '' : 'from '}${formatKes(minimum.amount)}`
const description = productDescription(p.title, priceText, p.description)
useSeoMeta({
  title: productTitle(p.title),
  description,
  ogTitle: `${p.title} · ${formatKes(p.price_range.minimum.amount)}`,
  ogDescription: description,
  ogImage,
  ogImageAlt: p.title,
  twitterCard: 'summary_large_image'
})

const site = useSiteUrl()
useJsonLd('product', () => {
  const current = product.value ?? p
  return [
    productData(site, current),
    breadcrumbData(site, [
      [isBeauty ? 'Beauty' : 'Baby & Kids', categoryPath(current.category?.handle)],
      [current.title, `/products/${current.handle}`]
    ]),
    faqData(answers.value)
  ]
})
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 sm:px-6">
    <nav class="flex flex-wrap gap-2 py-3 text-sm text-ink-soft" aria-label="Breadcrumb">
      <NuxtLink to="/" class="hover:text-ink">Home</NuxtLink>
      <span aria-hidden="true">/</span>
      <NuxtLink :to="categoryPath(p.category?.handle)" class="hover:text-ink">{{
        isBeauty ? 'Beauty' : 'Baby & Kids'
      }}</NuxtLink>
    </nav>

    <div class="grid gap-6 md:grid-cols-[1fr_1.05fr] md:gap-10">
      <!-- Gallery -->
      <div class="md:sticky md:top-20 md:self-start">
        <div class="aspect-square overflow-hidden rounded-2xl bg-white p-5 ring-1 ring-line">
          <img
            v-if="images[active]"
            :src="resized(images[active]!.url, 640)"
            :srcset="srcset(images[active]!.url, 640)"
            fetchpriority="high"
            :alt="images[active]!.alt ?? p.title"
            width="800"
            height="800"
            class="size-full object-contain"
          />
        </div>
        <div v-if="images.length > 1" class="mt-4 flex gap-3">
          <button
            v-for="(image, i) in images"
            :key="image.url"
            type="button"
            :class="[
              'size-20 overflow-hidden rounded-2xl bg-white p-2 ring-2',
              i === active ? 'ring-rose' : 'ring-transparent'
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
            'eyebrow',
            isBeauty ? 'text-blush-deep' : 'text-mint-deep'
          ]"
        >
          {{ isBeauty ? 'Beauty and Personal Care' : 'Baby & Kids' }}
        </p>
        <h1 class="mt-2 text-2xl leading-tight text-ink sm:text-[2rem]">{{ p.title }}</h1>
        <p class="mt-3 text-2xl font-semibold text-rose-deep">
          {{ formatKes(variant.price.amount) }}
        </p>
        <p
          class="mt-2 flex items-center gap-2 text-sm"
          :class="variant.available ? 'text-mint-deep' : 'text-blush-deep'"
        >
          <span
            class="size-2 rounded-full"
            :class="variant.available ? 'bg-mint-deep' : 'bg-blush-deep'"
          />
          {{ variant.available ? 'In stock' : 'Sold out' }}
        </p>

        <div v-if="showVariants" class="mt-5">
          <p class="text-sm font-medium text-ink">{{ optionLabel }}</p>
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
                  : 'bg-white text-ink ring-line hover:ring-rose'
              ]"
              :aria-pressed="v.id === variantId"
              @click="variantId = v.id"
            >
              {{ v.title }}
            </button>
          </div>
        </div>

        <div v-if="!variant.available" class="mt-5">
          <a
            v-if="restockLink"
            :href="restockLink"
            target="_blank"
            rel="noopener"
            class="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1f7a4d] px-6 py-3 text-sm font-semibold text-white hover:brightness-110"
          >
            <Icon name="bell" class="size-4" /> Tell me when it's back
          </a>
        </div>
        <div v-else class="mt-5 grid gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            :disabled="!variant.available"
            class="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition hover:bg-rose-deep disabled:opacity-50"
            @click="addToBag"
          >
            <Icon :name="added ? 'i-lucide-check' : 'i-lucide-shopping-bag'" class="size-4" />
            {{ added ? 'Added to bag' : 'Add to bag' }}
          </button>
          <button
            type="button"
            :disabled="!variant.available || ordering"
            class="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1f7a4d] px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-50"
            @click="orderOnWhatsApp"
          >
            <Icon name="whatsapp" class="size-4" /> Order on WhatsApp
          </button>
        </div>
        <div class="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <a
            :href="shareLink"
            target="_blank"
            rel="noopener"
            class="inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-4 font-semibold text-ink ring-1 ring-line hover:ring-rose"
          >
            <Icon name="share" class="size-4" /> Share on WhatsApp
          </a>
          <button
            type="button"
            class="inline-flex min-h-10 items-center gap-2 rounded-full px-3 font-semibold text-ink-soft hover:text-ink"
            @click="copyLink"
          >
            <Icon :name="copied ? 'check' : 'link'" class="size-4" /> {{ copied ? 'Link copied' : 'Copy link' }}
          </button>
        </div>
        <p v-if="added" class="mt-3 text-sm text-ink-soft">
          Added.
          <NuxtLink
            to="/bag"
            class="font-semibold text-ink underline decoration-rose underline-offset-4"
            >View your bag</NuxtLink
          >
        </p>
        <p v-if="orderError" class="mt-3 text-sm text-blush-deep" role="alert">{{ orderError }}</p>
        <p class="mt-4 text-xs leading-5 text-ink-soft">
          Nothing is paid on this site. Our team confirms your order, delivery and payment on
          WhatsApp.
          <NuxtLink to="/returns" class="underline decoration-rose underline-offset-2">Returns</NuxtLink>
        </p>

        <div v-if="p.description" class="mt-6 border-t border-line pt-5">
          <h2 class="text-lg text-ink">About this product</h2>
          <p class="mt-3 whitespace-pre-line text-sm leading-7 text-ink-soft">
            {{ p.description }}
          </p>
        </div>

        <dl
          v-if="p.facts?.specs.length"
          class="mt-5 divide-y divide-line rounded-2xl bg-white px-4 ring-1 ring-line"
        >
          <div
            v-for="spec in p.facts.specs"
            :key="spec.label"
            class="grid grid-cols-[7.5rem_1fr] gap-3 py-2.5 text-sm"
          >
            <dt class="text-ink-soft">{{ spec.label }}</dt>
            <dd class="font-medium text-ink">{{ spec.value }}</dd>
          </div>
        </dl>

        <div v-for="list in p.facts?.lists ?? []" :key="list.title" class="mt-5">
          <h3 class="text-base font-semibold text-ink">{{ list.title }}</h3>
          <ul class="mt-2 space-y-1.5 text-sm text-ink-soft">
            <li v-for="item in list.items" :key="item" class="flex gap-2">
              <Icon name="i-lucide-check" class="mt-0.5 size-4 shrink-0 text-rose-deep" />{{
                item
              }}
            </li>
          </ul>
        </div>

        <div class="mt-6">
          <h2 class="text-lg text-ink">Quick answers</h2>
          <div class="mt-4"><FaqAccordion :items="answers" /></div>
        </div>
      </div>
    </div>

    <section v-if="relatedItems.length" class="mt-12">
      <h2 class="text-2xl text-ink">You may also like</h2>
      <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <ProductCard v-for="item in relatedItems" :key="item.id" :product="item" />
      </div>
    </section>
  </div>
</template>
