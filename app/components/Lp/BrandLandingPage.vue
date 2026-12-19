<template>
  <div class="min-h-screen bg-white text-primary">
    <LpHeader
      v-model:menu-open="menuOpen"
      :phone="phone"
      :nav-items="navItems"
      :active-nav="activeNav"
      brand
      @call="onCall"
      @schedule="onSchedule"
      @nav="onNav"
    />

    <main>
      <!-- ============ Hero ============ -->
      <!-- White copy over the photo, darkened by a gradient on the copy's side ("strong" for
           bright photos). Phones: the photo behind the copy, fading into the navy the form
           sits on. Desktop: the photo fills the section; an upright picture is shown whole
           between the copy and the form, over a blurred copy of itself. -->
      <section class="relative overflow-hidden bg-[#0E1C27] text-white">
        <div v-if="page.hero.image" class="absolute inset-x-0 top-0 h-[31rem] sm:h-[29rem] lg:inset-y-0 lg:h-auto" aria-hidden="true">
          <template v-if="upright">
            <LpPicture
              :sources="page.hero.imageSources"
              :src="page.hero.image"
              alt=""
              :width="page.hero.imageWidth"
              :height="page.hero.imageHeight"
              loading="eager"
              decoding="async"
              class="hidden lg:block absolute inset-0 w-full h-full object-cover blur-2xl scale-110"
              :style="page.hero.imageStyle"
            />
            <LpPicture
              :sources="page.hero.imageSources"
              :src="page.hero.image"
              alt=""
              :width="page.hero.imageWidth"
              :height="page.hero.imageHeight"
              loading="eager"
              fetchpriority="high"
              decoding="async"
              class="absolute inset-0 w-full h-full object-cover lg:left-[30%] xl:left-[33%] lg:w-auto lg:max-w-none lg:[mask-image:linear-gradient(to_right,transparent,black_18%,black_70%,transparent)]"
              :style="page.hero.imageStyle"
            />
          </template>
          <LpPicture
            :sources="page.hero.imageSources"
            v-else
            :src="page.hero.image"
            alt=""
            :width="page.hero.imageWidth"
            :height="page.hero.imageHeight"
            loading="eager"
            fetchpriority="high"
            decoding="async"
            class="absolute inset-0 w-full h-full object-cover"
            :style="page.hero.imageStyle"
          />
          <div class="absolute inset-0" :class="overlay"></div>
          <div class="lg:hidden absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[#0E1C27]"></div>
        </div>

        <div class="relative mx-auto max-w-screen-xl px-5 sm:px-6 lg:px-8 pt-9 pb-20 sm:pt-12 lg:pt-16 lg:pb-28 xl:pt-20 xl:pb-32 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div class="lg:col-span-7 [text-shadow:0_1px_12px_rgba(0,0,0,0.25)]">
            <p class="flex items-center gap-3 font-montserrat text-[11px] lg:text-[12px] font-semibold uppercase tracking-[0.18em] text-white/90">
              {{ page.hero.eyebrow }}
              <span class="h-0.5 w-10 rounded bg-rust-light" aria-hidden="true"></span>
            </p>
            <h1 :class="[lpHeadline, 'mt-3 lg:mt-4 max-w-[15em] text-[2.05rem] max-[359px]:text-[1.8rem] sm:text-[2.6rem] lg:text-[2.75rem] xl:text-[3.2rem] leading-[1.1]']">
              <LpText :text="page.hero.title" />
            </h1>
            <p class="mt-4 lg:mt-5 max-w-[34rem] text-[15.5px] lg:text-[17px] leading-relaxed text-white/90"><LpText :text="page.hero.text" /></p>

            <ul v-if="page.hero.features?.length" class="mt-6 lg:mt-8 flex flex-wrap gap-x-6 gap-y-4 lg:gap-x-8">
              <li v-for="f in page.hero.features" :key="f.label" class="flex items-center gap-2.5">
                <span class="flex items-center justify-center shrink-0 w-9 h-9 rounded-full border border-rust-light/80 text-rust-light">
                  <LpIcon :name="f.icon" class="w-[18px] h-[18px]" />
                </span>
                <span class="max-w-[7.5rem] font-montserrat font-semibold text-[12.5px] leading-tight text-white">{{ f.label }}</span>
              </li>
            </ul>

            <ul v-if="page.hero.logos?.length" class="mt-7 lg:mt-9 flex flex-wrap items-center gap-x-5 gap-y-3" aria-label="Brands we repair">
              <li v-for="(l, i) in page.hero.logos" :key="l.src" class="flex items-center gap-5">
                <span v-if="i > 0" class="h-7 w-px bg-white/40" aria-hidden="true"></span>
                <span :class="l.style === 'light' && 'rounded bg-white/95 px-2 py-1'">
                  <LpPicture
                    :sources="l.sources"
                    :src="l.src"
                    :alt="l.alt"
                    :width="l.width"
                    :height="l.height"
                    loading="eager"
                    decoding="async"
                    class="h-7 lg:h-8 w-auto"
                    :class="l.style === 'white' && 'brightness-0 invert'"
                  />
                </span>
              </li>
            </ul>
          </div>

          <!-- Lead form: beside the copy on desktop, right under it on phones. Every Schedule
               button scrolls here. -->
          <div
            id="lp-form"
            class="w-full max-w-xl mx-auto lg:mx-0 lg:max-w-none lg:col-span-5 xl:col-span-4 xl:col-start-9 scroll-mt-20 lg:scroll-mt-24 rounded-2xl transition-shadow duration-500 [text-shadow:none]"
            :class="formFlash && 'ring-4 ring-rust-light/70 ring-offset-4 ring-offset-[#0E1C27]'"
          >
            <LpLeadForm
              id-prefix="hero"
              location="hero"
              compact
              :phone="phone"
              :services="page.services.items"
              :variant="page.key"
              :title="page.form.title"
              :subtitle="page.form.subtitle"
              :button-label="page.form.button"
              @call="onCall"
              @submitted="onSubmitted"
            />
          </div>
        </div>
      </section>

      <!-- ============ $99 diagnostic ============ -->
      <section class="relative z-10 -mt-10 lg:-mt-14 mx-auto max-w-screen-xl px-5 sm:px-6 lg:px-8" aria-labelledby="lp-pricing">
        <div class="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 lg:gap-8 rounded-xl border border-primary/10 bg-[#F8F4EE] px-5 py-5 sm:px-7 lg:px-10 lg:py-6 shadow-[0_10px_30px_rgba(10,35,51,0.12)]">
          <div class="flex items-center gap-4 sm:gap-6 lg:gap-8 shrink-0">
            <span class="flex items-center justify-center shrink-0 w-12 h-12 lg:w-14 lg:h-14 rounded-full border-2 border-rust text-rust">
              <LpIcon name="tools" class="w-6 h-6 lg:w-7 lg:h-7" />
            </span>
            <span class="hidden sm:block h-12 w-px bg-primary/15" aria-hidden="true"></span>
            <h2 id="lp-pricing" :class="[lpHeadline, 'text-[1.8rem] max-[359px]:text-[1.5rem] lg:text-[2.3rem] leading-none text-primary whitespace-nowrap']">
              <span v-if="diagnosticTitle.price" class="text-rust">{{ diagnosticTitle.price }}</span>
              {{ diagnosticTitle.rest }}
            </h2>
          </div>
          <p class="text-[14px] lg:text-[15.5px] leading-relaxed text-primary/80 text-balance"><LpText :text="page.diagnostic.text" /></p>
          <button
            type="button"
            :class="[lpBrandBtnSolid, 'shrink-0 sm:ml-auto min-h-[48px] px-6 text-[14.5px] whitespace-nowrap']"
            data-cta="lp-schedule"
            @click="onSchedule('diagnostic')"
          >
            <LpText :text="page.diagnostic.button || 'Schedule My Repair'" />
            <LpIcon name="arrow" class="w-4 h-4" />
          </button>
        </div>
      </section>

      <!-- ============ Why choose us ============ -->
      <section id="why-us" class="scroll-mt-20 mx-auto max-w-screen-xl px-5 sm:px-6 lg:px-8 pt-12 pb-11 lg:pt-16 lg:pb-14">
        <h2 :class="lpBrandTitle"><LpText :text="page.whyUs.title" /></h2>
        <ul class="mt-7 lg:mt-9 mx-auto max-w-5xl grid grid-cols-2 lg:grid-cols-4 gap-y-6">
          <li
            v-for="(w, i) in page.whyUs.items"
            :key="w.label"
            class="flex items-center justify-center gap-3 px-2 lg:px-4"
            :class="i > 0 && 'lg:border-l lg:border-primary/15'"
          >
            <LpIcon :name="w.icon" class="w-8 h-8 lg:w-9 lg:h-9 shrink-0 text-rust" />
            <span class="max-w-[8.5rem] font-montserrat font-semibold text-[13.5px] lg:text-[15px] leading-tight text-primary">{{ w.label }}</span>
          </li>
        </ul>
      </section>

      <!-- ============ Reviews ============ -->
      <section id="reviews" class="scroll-mt-20 bg-[#F6F2EB]" aria-label="Customer reviews">
        <div class="mx-auto max-w-screen-xl px-5 sm:px-6 lg:px-8 py-8 lg:py-10 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-12">
          <div class="shrink-0 flex flex-col items-center lg:items-start lg:pr-12 lg:border-r lg:border-primary/15">
            <p class="flex items-center gap-3">
              <span :class="[lpHeadline, 'text-[2.4rem] lg:text-[2.75rem] leading-none text-primary']">{{ rating.value }}</span>
              <LpStars size="w-6 h-6" :label="`${rating.value} out of 5 stars`" />
            </p>
            <p class="mt-1.5 text-[13px] lg:text-sm text-gray-600">from {{ rating.count }} Google reviews</p>
          </div>

          <figure v-if="activeReview" class="flex-1 flex items-start gap-3 lg:gap-4 min-h-[6.5rem]" :aria-live="reviewMoved ? 'polite' : undefined">
            <LpIcon name="quote" class="w-7 h-7 shrink-0 text-rust/70" />
            <div>
              <blockquote class="italic text-[15px] lg:text-[17px] leading-relaxed text-primary/90 [overflow-wrap:anywhere]">“{{ activeReview.excerpt }}”</blockquote>
              <figcaption class="mt-2 text-[13px] text-gray-600">— {{ activeReview.author }}</figcaption>
            </div>
          </figure>

          <div v-if="displayedReviews.length > 1" class="flex justify-center gap-2.5 shrink-0">
            <button
              v-for="dir in [-1, 1]"
              :key="dir"
              type="button"
              class="flex items-center justify-center w-11 h-11 rounded-full border border-primary/20 bg-white text-primary transition-colors hover:border-rust hover:text-rust focus:outline-none focus-visible:ring-2 focus-visible:ring-rust"
              :aria-label="dir < 0 ? 'Previous review' : 'Next review'"
              @click="moveReview(dir)"
            >
              <LpIcon name="chevron" class="w-4 h-4" :class="dir < 0 ? 'rotate-90' : '-rotate-90'" />
            </button>
          </div>
        </div>
      </section>

      <!-- ============ Services ============ -->
      <section id="services" class="scroll-mt-20 mx-auto max-w-screen-xl px-5 sm:px-6 lg:px-8 py-12 lg:py-16">
        <h2 :class="[lpBrandTitle, 'mx-auto max-w-3xl']"><LpText :text="page.services.title" /></h2>
        <ul class="mt-7 lg:mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:gap-5" :class="page.services.columns === 3 ? 'lg:grid-cols-3 mx-auto max-w-5xl' : 'lg:grid-cols-4'">
          <li
            v-for="s in page.services.items"
            :key="s.label"
            class="relative overflow-hidden rounded-xl aspect-[4/3] shadow-[0_6px_18px_rgba(10,35,51,0.12)]"
            :class="s.cutout || !s.image ? 'bg-[radial-gradient(circle_at_50%_35%,#5B6B78,#22313D_75%)]' : 'bg-[#22313D]'"
          >
            <LpPicture
              :sources="s.imageSources"
              v-if="s.image"
              :src="s.image"
              alt=""
              loading="lazy"
              decoding="async"
              class="absolute inset-0 w-full h-full"
              :class="s.cutout ? 'object-contain px-4 pt-3 pb-12 lg:px-6 lg:pb-14 drop-shadow-[0_8px_10px_rgba(0,0,0,0.35)]' : 'object-cover'"
              :style="s.imageStyle"
            />
            <LpIcon v-else :name="s.icon" class="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 w-16 h-16 text-white/35" />
            <div class="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/85 via-black/45 to-transparent" aria-hidden="true"></div>
            <p class="absolute inset-x-0 bottom-0 flex items-end gap-2.5 p-3 lg:p-4 text-white">
              <LpIcon :name="s.icon" class="w-6 h-6 lg:w-7 lg:h-7 shrink-0" />
              <span class="font-montserrat font-semibold text-[13px] sm:text-[14px] lg:text-[15px] leading-tight text-balance"><LpText :text="s.label" /></span>
            </p>
          </li>
        </ul>
      </section>

      <!-- ============ FAQ ============ -->
      <section id="faq" class="scroll-mt-20 bg-[#F4F2EE]">
        <div class="mx-auto max-w-screen-xl px-5 sm:px-6 lg:px-8 py-12 lg:py-16 grid lg:grid-cols-12 gap-7 lg:gap-12">
          <div class="lg:col-span-4">
            <h2 :class="[lpHeadline, 'text-[1.6rem] sm:text-[1.9rem] lg:text-[2.2rem] leading-[1.15] text-primary text-balance']"><LpText :text="page.faq.title" /></h2>
            <p v-if="page.faq.intro" class="mt-3 text-[14px] lg:text-[15px] leading-relaxed text-gray-600"><LpText :text="page.faq.intro" /></p>
          </div>
          <div class="lg:col-span-8 space-y-2.5">
            <details v-for="f in page.faq.items" :key="f.q" class="group rounded-lg border border-primary/10 bg-white shadow-[0_1px_2px_rgba(10,35,51,0.05)]">
              <summary class="flex items-center justify-between gap-4 cursor-pointer list-none px-4 lg:px-5 py-3.5 font-montserrat font-semibold text-[14px] lg:text-[15px] leading-snug text-primary [&::-webkit-details-marker]:hidden">
                <LpText :text="f.q" />
                <LpIcon name="plus" class="w-4 h-4 shrink-0 text-primary/70 transition-transform group-open:rotate-45" />
              </summary>
              <p class="px-4 lg:px-5 pb-4 -mt-0.5 text-[14px] lg:text-[15px] leading-relaxed text-gray-600"><LpText :text="f.a" /></p>
            </details>
          </div>
        </div>
      </section>

      <!-- ============ Closing band ============ -->
      <section id="contact" class="scroll-mt-20 relative overflow-hidden bg-[#13283A] text-white" aria-labelledby="lp-final-cta">
        <LpPicture
          :sources="page.cta.imageSources"
          v-if="page.cta.image"
          :src="page.cta.image"
          alt=""
          loading="lazy"
          decoding="async"
          class="absolute inset-0 w-full h-full object-cover opacity-25"
          :style="page.cta.imageStyle"
          aria-hidden="true"
        />
        <!-- Bay Area hills -->
        <svg v-else class="absolute inset-x-0 bottom-0 w-full h-2/3 text-white/[0.06]" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
          <path fill="currentColor" d="M0 200V120l90-38 110 30 140-62 120 44 110-26 150 58 130-70 140 50 120-34 120 40 110-24v152z" />
          <path fill="currentColor" d="M0 200v-40l140-30 160 26 170-44 150 34 180-38 160 40 170-30 160 24 150-20v78z" />
        </svg>

        <div class="relative mx-auto max-w-screen-xl px-5 sm:px-6 lg:px-8 py-10 lg:py-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">
          <div class="flex items-start gap-4 lg:gap-6">
            <LpIcon name="truck" class="hidden sm:block w-12 h-12 lg:w-14 lg:h-14 shrink-0 text-white/85" />
            <div>
              <h2 id="lp-final-cta" :class="[lpHeadline, 'text-[1.5rem] sm:text-[1.75rem] lg:text-[2rem] leading-[1.2] text-balance']"><LpText :text="page.cta.title" /></h2>
              <p class="mt-2 max-w-xl text-[14.5px] lg:text-[16px] leading-relaxed text-white/80 text-balance"><LpText :text="page.cta.text" /></p>
            </div>
          </div>
          <div class="flex flex-col items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              :class="[lpBrandBtnSolid, 'min-h-[52px] px-8 text-[15px]']"
              data-cta="lp-schedule"
              @click="onSchedule('footer')"
            >
              <LpText :text="page.cta.button" />
              <LpIcon name="arrow" class="w-4 h-4" />
            </button>
            <a
              :href="`tel:${phone.tel}`"
              class="inline-flex items-center justify-center gap-2.5 py-1.5 font-montserrat font-semibold text-[17px] text-white transition-colors hover:text-rust-light focus:outline-none focus-visible:ring-2 focus-visible:ring-rust-light rounded"
              data-cta="lp-call"
              @click="onCall('footer')"
            >
              <LpIcon name="phone" class="w-[18px] h-[18px] shrink-0 fill-[currentColor]" />
              Call Now
            </a>
          </div>
        </div>
      </section>
    </main>

    <LpFooter />
    <LpCallToast :phone="phone" :hint="callHint" />
  </div>
</template>

<script setup>
import { lpBrandBtnSolid, lpHeadline, lpBrandTitle } from '~/utils/lp'

// Brand-specific Google Ads landing page (/ppc/miele-repair, /ppc/viking-repair, ...).
// All copy and images come from the `page` object: a Sanity document mapped by
// utils/ppcCms.js, or a built-in page from data/ppc_brand_landing.js; the header, lead
// form, live Google rating and the Call / Schedule handlers are shared with the general
// landing pages (Lp/LandingPage.vue). Montserrat for headlines, buttons and labels, Roboto
// for body copy, rust accent.
const props = defineProps({
  page: { type: Object, required: true },
})

const { phone, menuOpen, callHint, onCall, activeNav, onNav, formFlash, onSchedule, onSubmitted } = useLpPage(props.page.key)

// The hero picture is the page's largest element: start downloading it with the HTML
// instead of after the scripts (browsers that don't take WebP skip the hint and load the
// fallback). Its server is connected to early too.
const heroPreload = props.page.hero.imageSources?.[0]?.srcset || props.page.hero.image
useHead({
  link: [
    // At the top of <head>, before the inlined stylesheet (~110 KB): unhead weighs a
    // preconnect 20, styles 60 and preloads 70 ('critical' only subtracts 8), so the preload
    // gets an explicit weight right after the preconnect.
    ...(heroPreload?.startsWith('https://cdn.sanity.io') ? [{ rel: 'preconnect', href: 'https://cdn.sanity.io', tagPriority: 'critical' }] : []),
    ...(heroPreload ? [{ rel: 'preload', as: 'image', type: 'image/webp', href: heroPreload, fetchpriority: 'high', key: 'lp-hero', tagPriority: 21 }] : []),
  ],
})
const { rating, displayedReviews } = useLpReviews(props.page.rating)

// An upright picture (one appliance) is shown whole on desktop; a wide photo fills the hero.
const upright = computed(() => {
  const { imageWidth: w, imageHeight: h } = props.page.hero
  return w && h ? w / h < 1.2 : false
})

// Dark gradient behind the white copy: top to bottom on phones, left to right on desktop.
// 'light' for darker photos, 'strong' for bright ones.
// Darker in the middle on tablets and small laptops, where the copy covers more of the photo.
const OVERLAYS = {
  light:
    'bg-gradient-to-b from-[#0B1620]/55 via-[#0B1620]/40 sm:via-[#0B1620]/55 to-[#0B1620]/75 lg:bg-gradient-to-r lg:from-[#0B1620]/80 lg:via-[#0B1620]/50 xl:via-[#0B1620]/35 lg:to-transparent',
  standard:
    'bg-gradient-to-b from-[#0B1620]/70 via-[#0B1620]/55 sm:via-[#0B1620]/70 to-[#0B1620]/80 lg:bg-gradient-to-r lg:from-[#0B1620]/90 lg:via-[#0B1620]/70 xl:via-[#0B1620]/60 lg:to-[#0B1620]/10',
  strong:
    'bg-gradient-to-b from-[#0B1620]/85 via-[#0B1620]/70 sm:via-[#0B1620]/80 to-[#0B1620]/90 lg:bg-gradient-to-r lg:from-[#0B1620]/95 lg:via-[#0B1620]/80 xl:via-[#0B1620]/72 lg:to-[#0B1620]/30',
}
const overlay = computed(() => OVERLAYS[props.page.hero.overlay] || OVERLAYS.standard)

// "$99 Diagnostic" -> the price in rust, the rest in navy.
const diagnosticTitle = computed(() => {
  const m = (props.page.diagnostic.title || '').match(/^(\$\s?[\d,.]+)\s*(.*)$/)
  return m ? { price: m[1], rest: m[2] } : { price: '', rest: props.page.diagnostic.title }
})

// Reviews strip: one quote at a time, with previous / next buttons.
const reviewIndex = ref(0)
// Announced to screen readers only once the visitor uses the buttons (the live reviews
// replacing the built-in ones after load shouldn't be read out).
const reviewMoved = ref(false)
const activeReview = computed(() => displayedReviews.value[reviewIndex.value % (displayedReviews.value.length || 1)])
const moveReview = (dir) => {
  const n = displayedReviews.value.length
  if (n) reviewIndex.value = (reviewIndex.value + dir + n) % n
  reviewMoved.value = true
}

const navItems = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]
</script>
