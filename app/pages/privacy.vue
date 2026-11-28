<script setup lang="ts">
const counting = Boolean(useRuntimeConfig().public.goatcounter)

useSeoMeta({
  title: 'Privacy | Lensharz',
  description: 'What information the Lensharz website and team collect, why, who sees it, how long it is kept and your rights under the Kenya Data Protection Act, 2019.'
})
</script>

<template>
  <PolicyPage
    eyebrow="Your information"
    title="Privacy notice"
    lead="Lensharz is the baby and beauty shop of Hodari Stores in Nairobi. This notice explains what personal information we collect and why. We handle it under the Kenya Data Protection Act, 2019."
    updated="28 November 2026"
  >
    <section>
      <h2>What we collect</h2>
      <ul>
        <li><strong>When you browse:</strong> this website has no accounts, no sign-in and no advertising or tracking cookies. Like every website, the services that deliver it see basic technical information, such as your IP address and browser, to run it securely.</li>
        <li v-if="counting"><strong>Visitor counts:</strong> we count page visits with GoatCounter, which uses no cookies and does not identify you. It receives the page address, the page you came from and basic browser details. It is off if your browser asks sites not to track you.</li>
        <li><strong>TikTok and Instagram:</strong> their videos and posts load only when you tap to show them. Those companies then process your data under their own terms.</li>
        <li><strong>Your bag:</strong> the products you add are saved only in your own browser on your device. They are not sent to us until you choose to send the order.</li>
        <li><strong>When you order on WhatsApp:</strong> the message we pre-write lists the products, sizes and prices. Your name, phone number and delivery address are what you share with us on WhatsApp, along with how you paid (for example "Paid via M-Pesa").</li>
      </ul>
    </section>

    <section>
      <h2>Why we use it</h2>
      <p>To confirm and deliver your order, help with questions and returns, keep the records we are required to keep, and keep the website secure. We do not sell your information.</p>
    </section>

    <section>
      <h2>Who sees it</h2>
      <p>
        Only the Lensharz and Hodari Stores staff who need it, and the delivery partner who needs your address. The website is hosted on GitHub Pages, and product information comes from the Hodari Stores server at hodaristores.uk; these services process technical information on our behalf. WhatsApp messages are handled by WhatsApp under its own terms, and the maps are drawn from OpenStreetMap, whose servers see the request like any website; the "Directions" links open Google Maps.
      </p>
    </section>

    <section>
      <h2>How long we keep it</h2>
      <table>
        <thead>
          <tr><th>Information</th><th>We keep it for</th></tr>
        </thead>
        <tbody>
          <tr><td>Enquiries that do not become orders</td><td>90 days, then your contact details are removed</td></tr>
          <tr><td>Orders and payment notes</td><td>7 years, for our legal and tax records</td></tr>
          <tr><td>Returns records</td><td>2 years after the case is closed</td></tr>
          <tr><td>Security logs on our server</td><td>30 days</td></tr>
          <tr><td>Your bag</td><td>On your device until you empty it or clear your browser</td></tr>
        </tbody>
      </table>
    </section>

    <section>
      <h2>Your rights</h2>
      <p>
        You can ask to see, correct or delete your information, or object to how we use it. Message us on WhatsApp. We reply within 7 days and complete your request within 30 days. You can also complain to the Office of the Data Protection Commissioner.
      </p>
    </section>

    <section>
      <h2>Contact</h2>
      <p>Lensharz, Revlon Plaza, 2nd floor, Shop No. 2, Nairobi, Kenya (part of Hodari Stores). Phone: <a :href="SHOP.phone.href" class="underline">{{ SHOP.phone.display }}</a>.</p>
    </section>
  </PolicyPage>
</template>
