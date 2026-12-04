// Built-in content of the brand-specific Google Ads landing pages
// (components/Lp/BrandLandingPage.vue). One export per page:
//   subzero   /ppc/sub-zero-wolf-repair      thermador  /ppc/thermador-repair
//   miele     /ppc/miele-repair              viking     /ppc/viking-repair
//   monogram  /ppc/ge-monogram-repair        laCornue   /ppc/la-cornue-repair
// The pages are edited in the Sanity CMS (studio/); this content is what they show when
// the CMS isn't set up or can't be reached (composables/usePpcPage.js), and what
// studio/scripts/build-seed.mjs imports into a new dataset. New pages are added in the CMS.

// Brand pictures live in assets/img/lp/brands/<brand>/: the hero (hero-wide.webp, a wide
// kitchen photo, or hero.webp, an upright picture of one appliance) and one picture per
// service card. photo('miele/oven') returns the built URL, or undefined when the file does
// not exist.
const photos = import.meta.glob('~/assets/img/lp/brands/**/*.webp', { eager: true, import: 'default' })
const photo = (name) => photos[Object.keys(photos).find((path) => path.endsWith(`/brands/${name}.webp`))]

// ---------- Shared by every brand page ----------

// Shown until /google-reviews returns the live rating and review count.
export const rating = { value: '4.9', count: '118' }

// Brand logos for the hero (assets/img/lp/<name>.webp, 88 px tall). `style`: 'original'
// (badge plates with their own background), 'white' (dark logos turned white) or 'light'
// (shown on a small light panel, for logos that don't work in white).
const logoFiles = import.meta.glob('~/assets/img/lp/*.webp', { eager: true, import: 'default' })
const LOGO_WIDTHS = { subzero: 405, wolf: 348, miele: 358, thermador: 437, viking: 361, monogram: 390, lacornue: 344 }
const logo = (name, alt, style = 'original') => ({
  src: logoFiles[Object.keys(logoFiles).find((path) => path.endsWith(`/lp/${name}.webp`))],
  alt,
  style,
  width: LOGO_WIDTHS[name],
  height: 88,
})

// Hero: white copy over the photo (see Lp/BrandLandingPage.vue). `image` is either a wide
// kitchen photo, which fills the hero, or an upright picture of one appliance (taller than
// wide), shown whole on desktop; `focus` is its CSS object-position (where phones and
// tablets centre the crop). `overlay: 'strong'` darkens bright photos more.
const FEATURES = [
  { icon: 'bolt', label: 'Same-Day Service' },
  { icon: 'checkCircle', label: 'Factory-Trained Technicians' },
  { icon: 'award', label: 'Repair Warranty' },
]
const hero = ({ brand, text, image, width, height, focus = '50% 50%', logos = [], overlay = 'standard' }) => ({
  eyebrow: 'Certified Appliance Repair',
  title: `${brand} Repair in the Bay Area`,
  text,
  image,
  imageWidth: width,
  imageHeight: height,
  imageStyle: { objectPosition: focus },
  overlay,
  features: FEATURES,
  logos,
})

// Lead form heading; `appliance` completes "for your ... appliance".
const form = (appliance) => ({
  title: 'Schedule Your Repair',
  subtitle: `Get a fast, reliable appointment for your ${appliance} appliance.`,
  button: 'Book My Appointment',
})

// "$99 Diagnostic" card under the hero.
const diagnostic = (appliance) => ({
  title: '$99 Diagnostic',
  text: `We'll inspect your ${appliance} appliance, identify the issue, and provide a clear repair recommendation. The $99 is credited toward the repair.`,
})

// "Why Choose Easy Fix": the same four points on every page.
const whyUs = {
  title: 'Why Choose Easy Fix',
  items: [
    { icon: 'pin', label: 'Locally Owned & Operated' },
    { icon: 'users', label: 'Experienced Technicians' },
    { icon: 'shield', label: 'Warranty on Repairs' },
    { icon: 'calendar', label: 'Flexible Scheduling' },
  ],
}

// Service cards: a photo (or, with `cutout`, a product shot on a transparent background)
// with a line icon and the label. Each card is also an option of the form's "Appliance
// Type" list; `brand` + `type` go to the booking request and GTM. The icon follows the
// appliance drawing name `art` (Lp/Icon.vue).
const ICON_FOR_ART = { chateau: 'range', hoodBell: 'hood', ventInsert: 'hood' }
const cards = (items) => items.map(({ art, accent, ...item }) => ({ ...item, icon: ICON_FOR_ART[art] || art }))

// FAQ: "Frequently Asked Questions", an intro line and [question, answer] pairs.
const faq = (about, pairs) => ({
  title: 'Frequently Asked Questions',
  intro: `Quick answers to common questions about ${about} repair.`,
  items: pairs.map(([q, a]) => ({ q, a })),
})

// Closing band.
const cta = (appliance) => ({
  title: `Need ${appliance} Repair?`,
  text: 'Schedule your service today and get your appliance back to peak performance.',
  button: 'Book My Appointment',
})

// Fields of every page:
//   key           tags leads (source "ppc-<key>") and GTM events (landing_variant)
//   seo           browser-tab title and description (the pages are noindex)
//   rating        shown until the live Google rating loads
//   hero, form, diagnostic, whyUs, services, faq, cta   see the helpers above
//   services      `columns: 3` lays six cards out three across

// ============ Sub-Zero & Wolf ============
export const subzero = {
  key: 'subzero',
  seo: {
    title: 'Sub-Zero & Wolf Repair in the Bay Area | Same-Day Service',
    description:
      'Locally owned Sub-Zero and Wolf repair in the Bay Area. Experienced technicians, same-day service and genuine OEM parts. $99 diagnostic visit credited toward the repair.',
  },
  rating,

  hero: hero({
    brand: 'Sub-Zero & Wolf',
    text: 'Local, experienced technicians for Sub-Zero refrigerators and Wolf cooking appliances.',
    // Wide kitchen photo with a built-in Sub-Zero refrigerator.
    image: photo('sub-zero-wolf/hero-wide'),
    width: 1400,
    height: 1045,
    focus: '52% 50%',
    logos: [logo('subzero', 'Sub-Zero'), logo('wolf', 'Wolf')],
  }),

  form: form('Sub-Zero or Wolf'),

  diagnostic: diagnostic('Sub-Zero or Wolf'),

  whyUs,

  services: {
    title: 'We Repair Sub-Zero & Wolf Appliances',
    items: cards([
      { label: 'Sub-Zero Refrigerators', image: photo('sub-zero-wolf/refrigerator'), cutout: true, art: 'refrigerator', brand: 'Sub-Zero', type: 'Refrigerator' },
      { label: 'Sub-Zero Freezers', image: photo('sub-zero-wolf/freezer'), art: 'freezer', brand: 'Sub-Zero', type: 'Freezer' },
      { label: 'Sub-Zero Wine Storage', image: photo('sub-zero-wolf/wine-storage'), cutout: true, art: 'wine', brand: 'Sub-Zero', type: 'Wine Cooler' },
      { label: 'Sub-Zero Ice Makers', image: photo('sub-zero-wolf/ice-maker'), art: 'icemaker', brand: 'Sub-Zero', type: 'Ice Maker' },
      { label: 'Wolf Ranges', image: photo('sub-zero-wolf/wolf-range'), cutout: true, art: 'range', brand: 'Wolf', type: 'Range' },
      { label: 'Wolf Ovens', image: photo('sub-zero-wolf/wolf-oven'), cutout: true, art: 'oven', brand: 'Wolf', type: 'Oven' },
      { label: 'Wolf Cooktops', image: photo('sub-zero-wolf/wolf-cooktop'), cutout: true, art: 'cooktop', brand: 'Wolf', type: 'Cooktop' },
      { label: 'Wolf Ventilation', image: photo('sub-zero-wolf/wolf-ventilation'), art: 'hood', brand: 'Wolf', type: 'Hood' },
    ]),
  },

  faq: faq('Sub-Zero and Wolf', [
    [
      'How long do Sub-Zero appliances typically last?',
      'Sub-Zero appliances are built to last 20+ years with proper maintenance. Regular service every 12–18 months can extend their lifespan even further.',
    ],
    [
      'Do you provide same-day Wolf range repairs?',
      'Yes, we offer same-day emergency service for Wolf appliances throughout the Bay Area, including San Mateo, Palo Alto, and San Francisco.',
    ],
    [
      'Are your technicians factory-certified?',
      'All our technicians are factory-trained and certified by Sub-Zero and Wolf, ensuring expert knowledge of these premium appliance brands.',
    ],
    [
      'What warranty do you provide on repairs?',
      'We provide a 2-year warranty on all parts and labor for Sub-Zero and Wolf repairs, giving you peace of mind and protection for your investment.',
    ],
  ]),

  cta: cta('Sub-Zero or Wolf'),
}

// ============ Miele ============
export const miele = {
  key: 'miele',
  seo: {
    title: 'Miele Appliance Repair in the Bay Area | Same-Day Service',
    description:
      'Locally owned Miele appliance repair in the Bay Area. Experienced technicians, same-day service and genuine OEM parts. $99 diagnostic visit credited toward the repair.',
  },
  rating,

  hero: hero({
    brand: 'Miele',
    text: 'Local, experienced technicians for Miele ovens, dishwashers, laundry, coffee systems and refrigeration.',
    // Upright picture of a built-in oven.
    image: photo('miele/hero'),
    width: 1000,
    height: 1242,
    focus: '50% 40%',
    logos: [logo('miele', 'Miele')],
  }),

  form: form('Miele'),

  diagnostic: diagnostic('Miele'),

  whyUs,

  services: {
    title: 'We Repair Miele Appliances',
    items: cards([
      { label: 'Miele Dishwashers', image: photo('miele/dishwasher'), art: 'dishwasher', brand: 'Miele', type: 'Dishwasher' },
      { label: 'Miele Washers', image: photo('miele/washer'), art: 'washer', brand: 'Miele', type: 'Washer' },
      { label: 'Miele Dryers', image: photo('miele/dryer'), art: 'dryer', brand: 'Miele', type: 'Dryer' },
      { label: 'Miele Ovens', image: photo('miele/oven'), art: 'oven', brand: 'Miele', type: 'Oven' },
      { label: 'Miele Cooktops', image: photo('miele/cooktop'), art: 'cooktop', brand: 'Miele', type: 'Cooktop' },
      { label: 'Miele Range Hoods', image: photo('miele/range-hood'), art: 'hood', brand: 'Miele', type: 'Hood' },
      { label: 'Miele Coffee Systems', image: photo('miele/coffee-system'), art: 'coffee', brand: 'Miele', type: 'Coffee System' },
      { label: 'Miele Refrigerators', image: photo('miele/refrigerator'), art: 'refrigerator', brand: 'Miele', type: 'Refrigerator' },
    ]),
  },

  faq: faq('Miele appliance', [
    [
      'Do you offer same-day Miele repair service?',
      'Yes. We offer same-day Miele repair service across the Bay Area, including San Francisco, San Mateo, Palo Alto, and surrounding cities, based on availability.',
    ],
    [
      'Do you use genuine Miele parts?',
      'Yes. We use genuine Miele OEM parts to ensure the best performance, reliability, and longevity for your appliance.',
    ],
    [
      'Are your technicians experienced with Miele appliances?',
      'Absolutely. Our technicians are experienced and factory-trained on Miele appliances, with in-depth knowledge of Miele’s premium engineering and diagnostic systems.',
    ],
    [
      'What warranty do you provide on Miele repairs?',
      'We provide a 2-year warranty on all Miele repairs, including parts and labor, giving you peace of mind and long-term protection for your investment.',
    ],
  ]),

  cta: cta('Miele'),
}

// ============ Thermador ============
export const thermador = {
  key: 'thermador',
  seo: {
    title: 'Thermador Appliance Repair in the Bay Area | Same-Day Service',
    description:
      'Locally owned Thermador appliance repair in the Bay Area. Experienced technicians, same-day service and genuine OEM parts. $99 diagnostic visit credited toward the repair.',
  },
  rating,

  hero: hero({
    brand: 'Thermador',
    text: 'Local, experienced technicians for Thermador refrigeration, ranges, ovens, cooktops and dishwashers.',
    // Upright picture of a built-in refrigerator, badge on the right-hand door.
    image: photo('thermador/hero'),
    width: 1044,
    height: 1254,
    focus: '88% 30%',
    logos: [logo('thermador', 'Thermador', 'white')],
  }),

  form: form('Thermador'),

  diagnostic: diagnostic('Thermador'),

  whyUs,

  services: {
    title: 'We Repair Thermador Appliances',
    items: cards([
      { label: 'Thermador Refrigerators', image: photo('thermador/refrigerator'), art: 'refrigerator', brand: 'Thermador', type: 'Refrigerator' },
      { label: 'Thermador Ranges', image: photo('thermador/range'), art: 'range', brand: 'Thermador', type: 'Range' },
      { label: 'Thermador Ovens', image: photo('thermador/oven'), art: 'oven', brand: 'Thermador', type: 'Oven' },
      { label: 'Thermador Cooktops', image: photo('thermador/cooktop'), art: 'cooktop', brand: 'Thermador', type: 'Cooktop' },
      { label: 'Thermador Dishwashers', image: photo('thermador/dishwasher'), art: 'dishwasher', brand: 'Thermador', type: 'Dishwasher' },
      { label: 'Thermador Range Hoods', image: photo('thermador/range-hood'), art: 'hood', brand: 'Thermador', type: 'Hood' },
      { label: 'Thermador Freezers', image: photo('thermador/freezer'), art: 'freezer', brand: 'Thermador', type: 'Freezer' },
      { label: 'Thermador Wine Columns', image: photo('thermador/wine-column'), art: 'wine', brand: 'Thermador', type: 'Wine Cooler' },
    ]),
  },

  faq: faq('Thermador appliance', [
    [
      'Do you offer same-day Thermador repair service?',
      'Yes. We offer same-day service for most Thermador appliance repairs across the Bay Area, with flexible scheduling to fit your needs.',
    ],
    [
      'Do you use genuine Thermador parts?',
      'Yes. We use genuine OEM Thermador parts to ensure the best performance, reliability, and long-term results for your appliance.',
    ],
    [
      'Which Thermador appliances do you repair?',
      'We repair all major Thermador appliances, including refrigerators, ranges, ovens, cooktops, dishwashers, range hoods, freezers, and wine columns.',
    ],
    [
      'What warranty do you provide on Thermador repairs?',
      'We provide a 2-year warranty on all Thermador repairs, including parts and labor, giving you peace of mind and long-lasting value.',
    ],
  ]),

  cta: cta('Thermador'),
}

// ============ Viking ============
export const viking = {
  key: 'viking',
  seo: {
    title: 'Viking Appliance Repair in the Bay Area | Same-Day Service',
    description:
      'Locally owned Viking appliance repair in the Bay Area. Experienced technicians, same-day service and genuine OEM parts. $99 diagnostic visit credited toward the repair.',
  },
  rating,

  hero: hero({
    brand: 'Viking',
    text: 'Local, experienced technicians for Viking ranges, ovens, cooktops, refrigeration and ventilation.',
    // Upright picture of a built-in refrigerator.
    image: photo('viking/hero'),
    width: 1000,
    height: 1241,
    focus: '50% 30%',
    logos: [logo('viking', 'Viking', 'white')],
  }),

  form: form('Viking'),

  diagnostic: diagnostic('Viking'),

  whyUs,

  services: {
    title: 'We Repair Viking Appliances',
    items: cards([
      { label: 'Viking Ranges', image: photo('viking/range'), art: 'range', brand: 'Viking', type: 'Range' },
      { label: 'Viking Ovens', image: photo('viking/oven'), art: 'oven', brand: 'Viking', type: 'Oven' },
      { label: 'Viking Cooktops', image: photo('viking/cooktop'), art: 'cooktop', brand: 'Viking', type: 'Cooktop' },
      { label: 'Viking Refrigerators', image: photo('viking/refrigerator'), art: 'refrigerator', brand: 'Viking', type: 'Refrigerator' },
      { label: 'Viking Ice Makers', image: photo('viking/ice-maker'), art: 'icemaker', brand: 'Viking', type: 'Ice Maker' },
      { label: 'Viking Ventilation', image: photo('viking/ventilation'), art: 'hood', brand: 'Viking', type: 'Hood' },
      { label: 'Viking Dishwashers', image: photo('viking/dishwasher'), art: 'dishwasher', brand: 'Viking', type: 'Dishwasher' },
      { label: 'Viking Wine Cellars', image: photo('viking/wine-cellar'), art: 'wine', brand: 'Viking', type: 'Wine Cooler' },
    ]),
  },

  faq: faq('Viking appliance', [
    [
      'Do you offer same-day Viking repair service?',
      'Yes. We offer same-day service for most Viking appliance repairs across the Bay Area, depending on availability.',
    ],
    [
      'Do you use genuine Viking parts?',
      'Yes. We use only genuine Viking OEM parts to ensure proper performance, reliability, and long-term durability.',
    ],
    [
      'Which Viking appliances do you repair?',
      'We repair and service all major Viking appliances, including ranges, ovens, cooktops, refrigerators, ice makers, ventilation hoods, dishwashers, and wine cellars.',
    ],
    [
      'What warranty do you provide on Viking repairs?',
      'We provide a 2-year warranty on all parts and labor for Viking repairs, giving you peace of mind and long-lasting results.',
    ],
  ]),

  cta: cta('Viking'),
}

// ============ GE Monogram ============
export const monogram = {
  key: 'monogram',
  seo: {
    title: 'GE Monogram Appliance Repair in the Bay Area | Same-Day Service',
    description:
      'Locally owned GE Monogram appliance repair in the Bay Area. Experienced technicians, same-day service and genuine OEM parts. $99 diagnostic visit credited toward the repair.',
  },
  rating,

  hero: hero({
    brand: 'GE Monogram',
    text: 'Local, experienced technicians for GE Monogram refrigeration, ranges, ovens, cooktops and ventilation.',
    // Wide kitchen photo: a GE Monogram range under a brass hood.
    image: photo('monogram/hero-wide'),
    width: 1192,
    height: 794,
    focus: '42% 60%',
    logos: [logo('monogram', 'GE Monogram', 'light')],
  }),

  form: form('GE Monogram'),

  diagnostic: diagnostic('GE Monogram'),

  whyUs,

  services: {
    title: 'We Repair GE Monogram Appliances',
    items: cards([
      { label: 'GE Monogram Refrigerators', image: photo('monogram/refrigerator'), cutout: true, art: 'refrigerator', brand: 'GE Monogram', type: 'Refrigerator' },
      { label: 'GE Monogram Ranges', image: photo('monogram/range'), cutout: true, art: 'range', brand: 'GE Monogram', type: 'Range' },
      { label: 'GE Monogram Ovens', image: photo('monogram/oven'), cutout: true, art: 'oven', brand: 'GE Monogram', type: 'Oven' },
      { label: 'GE Monogram Cooktops', image: photo('monogram/cooktop'), cutout: true, art: 'cooktop', brand: 'GE Monogram', type: 'Cooktop' },
      { label: 'GE Monogram Dishwashers', image: photo('monogram/dishwasher'), art: 'dishwasher', brand: 'GE Monogram', type: 'Dishwasher' },
      { label: 'GE Monogram Ventilation', image: photo('monogram/ventilation'), art: 'hood', brand: 'GE Monogram', type: 'Hood' },
      { label: 'GE Monogram Wine Reserve', image: photo('monogram/wine-reserve'), art: 'wine', brand: 'GE Monogram', type: 'Wine Cooler' },
      { label: 'GE Monogram Ice Makers', image: photo('monogram/ice-maker'), art: 'icemaker', brand: 'GE Monogram', type: 'Ice Maker' },
    ]),
  },

  faq: faq('GE Monogram appliance', [
    [
      'Do you offer same-day GE Monogram repair service?',
      'Yes. We offer same-day GE Monogram repair service throughout the Bay Area, subject to availability, to get your appliance back up and running quickly.',
    ],
    [
      'Do you use genuine GE Monogram parts?',
      'Yes. We use genuine GE Monogram OEM parts to ensure proper performance, reliability, and longevity for your repair.',
    ],
    [
      'Which GE Monogram appliances do you repair?',
      'We repair all GE Monogram appliances, including refrigerators, ranges, ovens, cooktops, dishwashers, ventilation systems, wine reserves, and ice makers.',
    ],
    [
      'What warranty do you provide on GE Monogram repairs?',
      'We provide a 2-year warranty on all GE Monogram repairs, including parts and labor, for your peace of mind and long-term confidence in the repair.',
    ],
  ]),

  cta: cta('GE Monogram'),
}

// ============ La Cornue ============
export const laCornue = {
  key: 'la-cornue',
  seo: {
    title: 'La Cornue Appliance Repair in the Bay Area | Same-Day Service',
    description:
      'Locally owned La Cornue repair in the Bay Area: Château and CornuFé ranges, ovens, cooktops and hoods. Same-day service and genuine OEM parts. $99 diagnostic visit credited toward the repair.',
  },
  rating,

  hero: hero({
    brand: 'La\u00A0Cornue',
    text: 'Local, experienced technicians for La Cornue Château and CornuFé ranges, ovens, cooktops and hoods.',
    // Upright picture of a range and hood.
    image: photo('la-cornue/hero'),
    width: 1000,
    height: 1241,
    focus: '50% 70%',
    logos: [logo('lacornue', 'La Cornue', 'white')],
  }),

  form: form('La Cornue'),

  diagnostic: diagnostic('La Cornue'),

  whyUs,

  services: {
    title: 'We Repair La Cornue Appliances',
    columns: 3,
    items: cards([
      { label: 'La Cornue Château Ranges', image: photo('la-cornue/chateau-range'), art: 'chateau', brand: 'La Cornue', type: 'Range' },
      { label: 'La Cornue CornuFé Ranges', image: photo('la-cornue/cornufe-range'), art: 'range', brand: 'La Cornue', type: 'Range' },
      { label: 'La Cornue Ovens', image: photo('la-cornue/oven'), art: 'oven', brand: 'La Cornue', type: 'Oven' },
      { label: 'La Cornue Cooktops', image: photo('la-cornue/cooktop'), art: 'cooktop', brand: 'La Cornue', type: 'Cooktop' },
      { label: 'La Cornue Range Hoods', image: photo('la-cornue/range-hood'), art: 'hoodBell', brand: 'La Cornue', type: 'Hood' },
      { label: 'La Cornue Ventilation', image: photo('la-cornue/ventilation'), art: 'ventInsert', brand: 'La Cornue', type: 'Hood' },
    ]),
  },

  faq: faq('La Cornue appliance', [
    [
      'Do you repair La Cornue ranges in the Bay Area?',
      'Yes. We specialize in the repair and service of all La Cornue ranges, including the Château and CornuFé collections, throughout the Bay Area.',
    ],
    [
      'Do you use genuine La Cornue parts?',
      'Yes. We use genuine OEM La Cornue parts to ensure performance, reliability, and long-term durability.',
    ],
    [
      'Are your technicians experienced with La Cornue appliances?',
      'Yes. Our technicians have extensive, hands-on experience servicing and repairing La Cornue appliances, including ranges, ovens, cooktops, range hoods, and ventilation systems.',
    ],
    [
      'What warranty do you provide on La Cornue repairs?',
      'We provide a 2-year warranty on all parts and labor for La Cornue repairs, giving you lasting peace of mind and protection for your investment.',
    ],
  ]),

  cta: cta('La Cornue'),
}
