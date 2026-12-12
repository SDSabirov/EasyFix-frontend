<template>
  <!-- The privacy policy in a dialog on the page itself: the landing pages link nowhere else.
       Native <dialog>: focus moves in and back, Esc closes, the page behind is inert. -->
  <dialog
    ref="dialogEl"
    aria-labelledby="lp-privacy-title"
    class="w-[min(42rem,calc(100%-2rem))] max-h-[85vh] p-0 rounded-2xl bg-white text-primary shadow-2xl backdrop:bg-[#0B1620]/60"
    @close="open = false"
    @click="onBackdropClick"
  >
    <div class="flex flex-col max-h-[85vh]">
      <div class="flex items-center justify-between gap-4 px-5 md:px-6 py-4 border-b border-primary/10">
        <h2 id="lp-privacy-title" class="font-montserrat font-bold text-xl tracking-[-0.01em]">Privacy Policy</h2>
        <button
          type="button"
          class="flex items-center justify-center w-9 h-9 rounded-full border border-primary/15 text-gray-500 transition-colors hover:border-rust hover:text-rust focus:outline-none focus-visible:ring-2 focus-visible:ring-rust"
          @click="open = false"
        >
          <LpIcon name="close" class="w-4 h-4" />
          <span class="sr-only">Close</span>
        </button>
      </div>
      <div class="overflow-y-auto overscroll-contain px-5 md:px-6 py-5 text-[15px]">
        <PrivacyPolicyText :links="false" />
      </div>
      <div class="px-5 md:px-6 py-4 border-t border-primary/10">
        <button
          type="button"
          class="min-h-[44px] px-8 rounded-md bg-rust text-white font-montserrat font-semibold text-sm transition-colors hover:bg-rust-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-rust focus-visible:ring-offset-2"
          @click="open = false"
        >
          OK
        </button>
      </div>
    </div>
  </dialog>
</template>

<script setup>
const { open } = useLpPrivacy()
const dialogEl = ref(null)

watch(open, (isOpen) => {
  const el = dialogEl.value
  if (!el) return
  if (isOpen && !el.open) el.showModal()
  if (!isOpen && el.open) el.close()
})

// A click on the dimmed area around the dialog closes it.
const onBackdropClick = (event) => {
  if (event.target === dialogEl.value) open.value = false
}
</script>
