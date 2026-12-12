<template>
  <!-- Bottom line of the Google Ads landing pages, with the privacy policy (opened on the page). -->
  <footer class="bg-[#0B1620] border-t border-white/10 text-white/70">
    <div class="mx-auto max-w-screen-xl px-5 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-center text-[12.5px]">
      <p>© {{ year }} Easy Fix Appliance · Locally owned appliance repair in the Bay Area</p>
      <button
        type="button"
        class="py-2 -my-2 px-1 font-semibold text-white/85 underline underline-offset-4 decoration-white/30 transition-colors hover:text-white hover:decoration-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded"
        data-cta="lp-privacy"
        @click="show"
      >
        Privacy Policy
      </button>
    </div>
    <LpPrivacy />
  </footer>
</template>

<script setup>
const { show } = useLpPrivacy()
const year = new Date().getFullYear()
</script>
