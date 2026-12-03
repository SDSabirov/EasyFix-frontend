// Turns a Sanity "ppcPage" document (studio/schemaTypes/ppcPage.ts) into the page object
// that Lp/BrandLandingPage.vue renders, the same shape as the built-in pages in
// data/ppc_brand_landing.js. Pictures become Sanity CDN URLs; their hotspots become
// `object-position` styles; the hero's preset fields become the Tailwind classes below
// (written out in full here so Tailwind generates them).
import { rating } from '~/data/ppc_brand_landing'

// Hero picture from xl up: its distance from the photo panel's left edge...
const HERO_POSITION = {
  standard: 'xl:ml-[9%]',
  left: 'xl:ml-[2%]',
}
// ...and how early its right-hand side fades out under the form ('default' keeps the
// component's own fade).
const HERO_FADE = {
  default: '',
  standard: 'xl:![mask-image:linear-gradient(to_right,transparent,black_12%,black_66%,transparent_80%)]',
  early: 'xl:![mask-image:linear-gradient(to_right,transparent,black_12%,black_56%,transparent_65%)]',
  late: 'xl:![mask-image:linear-gradient(to_right,transparent,black_12%,black_70%,transparent_84%)]',
}
// Headline width on desktop.
const HEADLINE_WIDTH = {
  standard: 'lg:max-w-[9.6em]',
  wide: 'lg:max-w-[10.3em]',
}

// The closing band's left picture when a page has none (shared by the built-in pages).
const ctaLeftFallback = Object.values(
  import.meta.glob('~/assets/img/lp/brands/shared/cta-left.webp', { eager: true, import: 'default' }),
)[0]

// Last space of a headline -> no-break space, so its last two words share a line.
const keepLastWordsTogether = (s) => s.replace(/ (?=\S+$)/, ' ')

// ---------- Images ----------
// An image field is { asset: { _ref: 'image-<id>-<w>x<h>-<ext>' }, crop?, hotspot? }.
// Returns the CDN URL (cropped, at most `width` px wide, WebP/AVIF where supported,
// transparency kept), its size after cropping, and the hotspot as an object-position.
export const sanityImage = (img, cfg, { width = 1000, height } = {}) => {
  const ref = img?.asset?._ref
  const m = ref && ref.match(/^image-([a-f0-9]+)-(\d+)x(\d+)-(\w+)$/)
  if (!m) return null
  const [, id, w0, h0, ext] = m
  const W = Number(w0)
  const H = Number(h0)
  const crop = img.crop || {}
  const left = Math.round((crop.left || 0) * W)
  const top = Math.round((crop.top || 0) * H)
  const cw = Math.max(1, Math.round(W * (1 - (crop.left || 0) - (crop.right || 0))))
  const ch = Math.max(1, Math.round(H * (1 - (crop.top || 0) - (crop.bottom || 0))))
  const params = new URLSearchParams()
  if (cw !== W || ch !== H) params.set('rect', `${left},${top},${cw},${ch}`)
  params.set('w', String(Math.min(width, cw)))
  if (height) params.set('h', String(height))
  params.set('fit', 'max')
  params.set('auto', 'format')
  params.set('q', '82')
  // Hotspot relative to the cropped picture, as CSS percentages.
  let position
  if (img.hotspot) {
    const fx = (img.hotspot.x - (crop.left || 0)) / (1 - (crop.left || 0) - (crop.right || 0))
    const fy = (img.hotspot.y - (crop.top || 0)) / (1 - (crop.top || 0) - (crop.bottom || 0))
    const pct = (v) => `${Math.round(Math.min(1, Math.max(0, v)) * 1000) / 10}%`
    position = `${pct(fx)} ${pct(fy)}`
  }
  const outW = Math.min(width, cw)
  return {
    src: `${cfg.cdnHost}/images/${cfg.projectId}/${cfg.dataset}/${id}-${w0}x${h0}.${ext}?${params}`,
    width: outW,
    height: Math.round((ch * outW) / cw),
    position,
  }
}

const style = (pic) => (pic?.position ? { objectPosition: pic.position } : undefined)

// ---------- Document -> page ----------
export const ppcPageFromSanity = (doc, cfg) => {
  const hero = doc.hero || {}
  const heroPic = sanityImage(hero.image, cfg, { width: 1000 })
  const diagPic = sanityImage(doc.diagnostic?.image, cfg, { width: 1440 })
  const ctaLeft = sanityImage(doc.cta?.leftImage, cfg, { width: 1100 })
  const ctaRight = sanityImage(doc.cta?.rightImage, cfg, { width: 900 })

  return {
    key: doc.key || doc.slug?.current,
    // Shown until /google-reviews returns the live rating (same as the built-in pages).
    rating,
    seo: { title: doc.seo?.title || hero.title || '', description: doc.seo?.description || '' },
    hero: {
      eyebrow: hero.eyebrow || '',
      title: keepLastWordsTogether(hero.title || ''),
      lead: hero.lead || undefined,
      text: hero.text || '',
      image: heroPic?.src,
      imageWidth: heroPic?.width,
      imageHeight: heroPic?.height,
      imageStyle: style(heroPic),
      imageClass: [HERO_POSITION[hero.desktopPosition] || HERO_POSITION.standard, HERO_FADE[hero.desktopFade ?? 'standard'] ?? ''].join(' '),
      titleWidth: HEADLINE_WIDTH[hero.headlineWidth] || HEADLINE_WIDTH.standard,
    },
    trustPoints: (doc.trustPoints || []).map((t) => ({ icon: t.icon, title: t.title || '', text: t.text || '' })),
    services: {
      title: doc.services?.title || '',
      columns: doc.services?.columns === 3 ? 3 : undefined,
      items: (doc.services?.items || []).map((s) => {
        const pic = sanityImage(s.image, cfg, s.cutout ? { width: 640, height: 480 } : { width: 640 })
        return {
          label: s.label || '',
          image: pic?.src,
          imageStyle: s.cutout ? undefined : style(pic),
          cutout: !!s.cutout,
          art: s.drawing || 'oven',
          accent: s.accent || undefined,
          brand: s.brand || '',
          type: s.type || 'Other',
        }
      }),
    },
    diagnostic: {
      image: diagPic?.src,
      imageWidth: diagPic?.width,
      imageHeight: diagPic?.height,
      imageAlt: doc.diagnostic?.imageAlt || '',
      imageStyle: style(diagPic),
      title: doc.diagnostic?.title || '',
      highlight: doc.diagnostic?.highlight || '',
      text: doc.diagnostic?.text || '',
    },
    reviewsIntro: doc.reviewsIntro || undefined,
    faq: {
      eyebrow: doc.faq?.eyebrow || '',
      title: doc.faq?.title || '',
      titleAccent: doc.faq?.titleAccent || '',
      intro: doc.faq?.intro || '',
      items: (doc.faq?.items || []).map((f) => ({ icon: f.icon || 'check', q: f.question || '', a: f.answer || '' })),
    },
    cta: {
      title: doc.cta?.title || '',
      text: doc.cta?.text || '',
      schedule: doc.cta?.schedule || 'Schedule Service',
      left: ctaLeft ? { src: ctaLeft.src, w: ctaLeft.width, h: ctaLeft.height, style: style(ctaLeft) } : { src: ctaLeftFallback, w: 1100, h: 825 },
      right: ctaRight ? { src: ctaRight.src, w: ctaRight.width, h: ctaRight.height, style: style(ctaRight) } : { src: undefined, w: 844, h: 357 },
    },
  }
}
