<script setup lang="ts">
useSeoMeta({
  title: 'Delivery and pickup | Lensharz',
  description: 'Lensharz delivers across Kenya: free in Nairobi over KES 5,000, KES 300 below that, KES 500 to the rest of Kenya, and free pickup at Revlon Plaza.'
})
const options = [
  { title: 'Nairobi', price: 'KES 300', note: 'Free on orders over KES 5,000', points: ['Same-day or next-morning dispatch', 'Rider delivery to your door', 'Check your order, then pay'] },
  { title: 'Rest of Kenya', price: 'KES 500', note: 'Flat parcel rate', points: ['Mombasa, Kisumu, Nakuru, Eldoret and all towns', 'Trusted courier and parcel services', 'Waybill number shared on WhatsApp'] },
  { title: 'Pickup', price: 'Free', note: 'Revlon Plaza, 2nd floor, Nairobi', points: ['Collect once we confirm on WhatsApp', 'Check the pack in person', 'Ask us about sizes and products'] }
]
</script>

<template>
  <PolicyPage
    eyebrow="Getting your order"
    title="Delivery and pickup"
    lead="We deliver across Kenya, and you can collect from the shop for free. Every order is confirmed with you on WhatsApp first, so you know the cost and timing before you pay."
    updated="28 November 2026"
  >
    <div class="grid gap-3 sm:grid-cols-3">
      <div v-for="o in options" :key="o.title" class="rounded-2xl bg-white p-4 ring-1 ring-line">
        <div class="text-sm font-semibold text-ink">{{ o.title }}</div>
        <div class="mt-1 font-display text-2xl font-semibold text-gold-deep">{{ o.price }}</div>
        <div class="mt-0.5 text-xs text-ink-soft">{{ o.note }}</div>
        <ul class="mt-3 !list-none !pl-0 text-sm">
          <li v-for="pt in o.points" :key="pt" class="flex gap-2 !text-[13px]">
            <Icon name="check" class="mt-1 size-3.5 shrink-0 text-gold-deep" />{{ pt }}
          </li>
        </ul>
      </div>
    </div>

    <section>
      <h2>How ordering works</h2>
      <ol>
        <li><strong>Choose your products.</strong> Add them to your bag and tap "Send order on WhatsApp", or order a single product from its page.</li>
        <li><strong>We confirm.</strong> Our team checks stock, answers questions and agrees the delivery or pickup time with you.</li>
        <li><strong>Receive and pay.</strong> Pay by M-Pesa once the order is confirmed. Nothing is paid on this website.</li>
      </ol>
    </section>

    <section>
      <h2>Good to know</h2>
      <ul>
        <li>Delivery times start once your order is confirmed on WhatsApp.</li>
        <li>For nappies, tell us your baby's weight if you are unsure of the size and we will help you choose.</li>
        <li>If a product is out of stock, we tell you before you pay and suggest an alternative.</li>
      </ul>
    </section>
  </PolicyPage>
</template>
