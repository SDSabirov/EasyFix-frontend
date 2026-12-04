// Shared class recipes for the Google Ads landing pages (components/Lp/*).

export const lpBtnSolid =
  'inline-flex items-center justify-center gap-2 rounded-md bg-ink text-white font-display font-semibold transition-colors duration-300 hover:bg-brass focus:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2'

export const lpBtnOutline =
  'inline-flex items-center justify-center gap-2 rounded-md border border-brass/60 bg-white text-primary transition-colors duration-300 hover:border-brass hover:bg-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2'

// Small-caps section label with a brass hairline on both sides.
export const lpEyebrow =
  "flex items-center justify-center gap-4 font-montserrat whitespace-nowrap text-[8.5px] lg:text-[10px] font-semibold uppercase tracking-[0.24em] lg:tracking-[0.32em] text-brass-dark before:content-[''] before:w-6 sm:before:w-10 lg:before:w-16 before:h-px before:bg-brass/70 after:content-[''] after:w-6 sm:after:w-10 lg:after:w-16 after:h-px after:bg-brass/70"

// ---------- Brand landing pages (Lp/BrandLandingPage.vue) ----------
// Headlines and buttons in Montserrat; rust accent.
export const lpHeadline = 'font-montserrat font-bold tracking-[-0.015em]'

// Centred section heading.
export const lpBrandTitle =
  'text-center font-montserrat font-bold tracking-[-0.015em] text-[1.5rem] sm:text-[1.8rem] lg:text-[2.1rem] leading-[1.2] text-balance text-primary'

export const lpBrandBtnSolid =
  'inline-flex items-center justify-center gap-2.5 rounded-md bg-rust text-white font-montserrat font-semibold transition-colors duration-300 hover:bg-rust-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-rust focus-visible:ring-offset-2'

export const lpBrandBtnOutline =
  'inline-flex items-center justify-center gap-2.5 rounded-md border border-primary/25 bg-white text-primary font-montserrat font-semibold transition-colors duration-300 hover:border-rust hover:text-rust-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-rust focus-visible:ring-offset-2'
