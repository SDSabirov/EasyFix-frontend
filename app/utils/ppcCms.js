// Turns a Sanity "ppcPage" document (studio/schemaTypes/ppcPage.ts) into the page object
// that Lp/BrandLandingPage.vue renders, the same shape as the built-in pages in
// data/ppc_brand_landing.js. Pictures become Sanity CDN URLs and their hotspots
// `object-position` styles.
import { rating } from '~/data/ppc_brand_landing'

// Last space of a headline -> no-break space, so its last two words share a line.
const keepLastWordsTogether = (s) => s.replace(/ (?=\S+$)/, ' ')

// ---------- Images ----------
// An image field is { asset: { _ref: 'image-<id>-<w>x<h>-<ext>' }, crop?, hotspot? }.
// Returns the CDN URLs (cropped, at most `width` × `height` px), its size after cropping,
// and the hotspot as an object-position. `sources` is the <source type="image/webp"> of a
// <picture> (Lp/Picture.vue): Sanity's auto=format sends AVIF or WebP to browsers that take
// them. `src` is the <img> fallback for the rest, in `fallback` format: 'jpg' for photos,
// 'png' for pictures with transparency. Without it, auto=format sends those browsers the
// original format, e.g. a 3 MB PNG upload as a 3 MB PNG.
export const sanityImage = (img, cfg, { width = 1000, height, fallback = 'jpg' } = {}) => {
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
  params.set('q', '82')
  // Hotspot relative to the cropped picture, as CSS percentages.
  let position
  if (img.hotspot) {
    const fx = (img.hotspot.x - (crop.left || 0)) / (1 - (crop.left || 0) - (crop.right || 0))
    const fy = (img.hotspot.y - (crop.top || 0)) / (1 - (crop.top || 0) - (crop.bottom || 0))
    const pct = (v) => `${Math.round(Math.min(1, Math.max(0, v)) * 1000) / 10}%`
    position = `${pct(fx)} ${pct(fy)}`
  }
  const scale = Math.min(1, width / cw, height ? height / ch : 1)
  const base = `${cfg.cdnHost}/images/${cfg.projectId}/${cfg.dataset}/${id}-${w0}x${h0}.${ext}?${params}`
  return {
    src: `${base}&fm=${fallback}`,
    sources: [{ type: 'image/webp', srcset: `${base}&auto=format` }],
    width: Math.round(cw * scale),
    height: Math.round(ch * scale),
    position,
  }
}

const style = (pic) => (pic?.position ? { objectPosition: pic.position } : undefined)

// ---------- Document -> page ----------
export const ppcPageFromSanity = (doc, cfg) => {
  const hero = doc.hero || {}
  // Wide photos fill the hero; 2000 px covers large screens.
  const heroPic = sanityImage(hero.image, cfg, { width: 2000 })
  const ctaPic = sanityImage(doc.cta?.image, cfg, { width: 1600 })

  return {
    key: doc.key || doc.slug?.current,
    seo: { title: doc.seo?.title || hero.title || '', description: doc.seo?.description || '' },
    // Shown until /google-reviews returns the live rating (same as the built-in pages).
    rating,
    hero: {
      eyebrow: hero.eyebrow || '',
      title: keepLastWordsTogether(hero.title || ''),
      text: hero.text || '',
      image: heroPic?.src,
      imageSources: heroPic?.sources,
      imageWidth: heroPic?.width,
      imageHeight: heroPic?.height,
      imageStyle: style(heroPic),
      overlay: ['light', 'strong'].includes(hero.overlay) ? hero.overlay : 'standard',
      features: (hero.features || []).map((f) => ({ icon: f.icon || 'checkCircle', label: f.label || '' })),
      logos: (hero.logos || [])
        .map((l) => {
          const pic = sanityImage(l.image, cfg, { width: 480, height: 120, fallback: 'png' })
          return pic && { src: pic.src, sources: pic.sources, width: pic.width, height: pic.height, alt: l.alt || '', style: l.style || 'original' }
        })
        .filter(Boolean),
    },
    form: {
      title: doc.form?.title || 'Schedule Your Repair',
      subtitle: doc.form?.subtitle || '',
      button: doc.form?.button || 'Book My Appointment',
    },
    diagnostic: {
      title: doc.diagnostic?.title || '',
      text: doc.diagnostic?.text || '',
      button: doc.diagnostic?.button || 'Schedule My Repair',
    },
    whyUs: {
      title: doc.whyUs?.title || '',
      items: (doc.whyUs?.items || []).map((w) => ({ icon: w.icon || 'checkCircle', label: w.label || '' })),
    },
    services: {
      title: doc.services?.title || '',
      columns: doc.services?.columns === 3 ? 3 : undefined,
      items: (doc.services?.items || []).map((s) => {
        const pic = sanityImage(s.image, cfg, s.cutout ? { width: 640, height: 520, fallback: 'png' } : { width: 800 })
        return {
          label: s.label || '',
          icon: s.icon || 'oven',
          image: pic?.src,
          imageSources: pic?.sources,
          imageStyle: s.cutout ? undefined : style(pic),
          cutout: !!s.cutout,
          brand: s.brand || '',
          type: s.type || 'Other',
        }
      }),
    },
    faq: {
      title: doc.faq?.title || '',
      intro: doc.faq?.intro || '',
      items: (doc.faq?.items || []).map((f) => ({ q: f.question || '', a: f.answer || '' })),
    },
    cta: {
      title: doc.cta?.title || '',
      text: doc.cta?.text || '',
      button: doc.cta?.button || 'Book My Appointment',
      image: ctaPic?.src,
      imageSources: ctaPic?.sources,
      imageStyle: style(ctaPic),
    },
  }
}
