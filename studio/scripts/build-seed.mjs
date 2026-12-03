// Builds seed/ppc-pages.tar.gz: the six brand landing pages that are built into the
// website (app/data/ppc_brand_landing.js), with their pictures, as Sanity documents.
// Import it once into a new dataset:  npm run seed:import   (or, after building:
// npx sanity dataset import seed/ppc-pages.tar.gz production --replace)
//
// The website's page objects position pictures with Tailwind classes; here those become
// image hotspots and the hero's preset fields, which the website maps back to the same look.
import {execFileSync} from 'node:child_process'
import {copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync} from 'node:fs'
import path from 'node:path'
import {fileURLToPath, pathToFileURL} from 'node:url'

const STUDIO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const ROOT = path.resolve(STUDIO, '..')
const OUT = path.join(STUDIO, 'seed', 'ppc-pages')

// Export name in the data file -> URL (/ppc/<slug>) and the name shown in the Studio.
const PAGES = [
  ['subzero', 'sub-zero-wolf-repair', 'Sub-Zero & Wolf'],
  ['miele', 'miele-repair', 'Miele'],
  ['thermador', 'thermador-repair', 'Thermador'],
  ['viking', 'viking-repair', 'Viking'],
  ['monogram', 'ge-monogram-repair', 'GE Monogram'],
  ['laCornue', 'la-cornue-repair', 'La Cornue'],
]

// ---------- Load the website's page data ----------
// The data file finds its pictures with Vite's import.meta.glob; outside Vite that is
// replaced by a plain directory walk that maps each picture to its file on disk.
const walk = (dir) =>
  readdirSync(dir, {withFileTypes: true}).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)],
  )
const brandsDir = path.join(ROOT, 'app/assets/img/lp/brands')
globalThis.__seedPhotos = Object.fromEntries(
  walk(brandsDir)
    .filter((f) => f.endsWith('.webp'))
    .map((f) => ['/app/assets/img/lp/brands/' + path.relative(brandsDir, f).split(path.sep).join('/'), f]),
)
const source = readFileSync(path.join(ROOT, 'app/data/ppc_brand_landing.js'), 'utf8')
const glob = /import\.meta\.glob\([^)]*\)/
if (!glob.test(source)) throw new Error('import.meta.glob not found in app/data/ppc_brand_landing.js')
mkdirSync(path.join(STUDIO, 'seed'), {recursive: true})
const tmp = path.join(STUDIO, 'seed', '.ppc_brand_landing.mjs')
writeFileSync(tmp, source.replace(glob, 'globalThis.__seedPhotos'))
const data = await import(pathToFileURL(tmp).href)
rmSync(tmp)

// ---------- Helpers ----------
rmSync(OUT, {recursive: true, force: true})
mkdirSync(path.join(OUT, 'images'), {recursive: true})

// Picture file -> an image field with a hotspot at (x, y), both 0..1.
const image = (file, [x, y] = [0.5, 0.5]) => {
  if (!file) return undefined
  const name = path.relative(brandsDir, file).split(path.sep).join('-')
  copyFileSync(file, path.join(OUT, 'images', name))
  return {
    _type: 'image',
    _sanityAsset: `image@file://./images/${name}`,
    hotspot: {_type: 'sanity.imageHotspot', x, y, width: 0.3, height: 0.3},
    crop: {_type: 'sanity.imageCrop', top: 0, bottom: 0, left: 0, right: 0},
  }
}

// "object-[88%_center]" / "object-center" / "object-left" -> [x, y] for the hotspot.
const WORDS = {left: 0, top: 0, center: 0.5, right: 1, bottom: 1}
const axis = (v) => (v in WORDS ? WORDS[v] : Number.parseFloat(v) / 100)
const focus = (cls, prefix = '') => {
  const tokens = (cls || '').split(/\s+/)
  const t = tokens.find((c) => c.startsWith(`${prefix}object-`) && !c.slice(prefix.length).match(/^object-(cover|contain)$/))
  if (!t) return [0.5, 0.5]
  const v = t.slice(prefix.length + 'object-'.length)
  if (v.startsWith('[')) {
    const [x, y = 'center'] = v.slice(1, -1).split('_')
    return [axis(x), axis(y)]
  }
  return v === 'top' || v === 'bottom' ? [0.5, axis(v)] : [axis(v), 0.5]
}

let keyCount = 0
const key = () => `k${(keyCount++).toString(36).padStart(4, '0')}`

// ---------- Convert ----------
const docs = PAGES.map(([exportName, slug, title]) => {
  const p = data[exportName]
  if (!p) throw new Error(`No export "${exportName}" in the data file`)
  const heroCls = p.hero.imageClass || ''
  return {
    _id: `ppcPage-${slug}`,
    _type: 'ppcPage',
    title,
    slug: {_type: 'slug', current: slug},
    key: p.key,
    seo: {title: p.seo.title, description: p.seo.description},
    hero: {
      eyebrow: p.hero.eyebrow,
      title: p.hero.title,
      lead: p.hero.lead,
      text: p.hero.text,
      // Tablets show the picture as a tall column: their position is the closest to a focus point.
      image: image(p.hero.image, heroCls.includes('md:object-') ? focus(heroCls, 'md:') : focus(heroCls)),
      headlineWidth: (p.hero.titleWidth || '').includes('10.3em') ? 'wide' : 'standard',
      desktopPosition: heroCls.includes('xl:ml-[2%]') ? 'left' : 'standard',
      desktopFade: heroCls.includes('black_56%') ? 'early' : heroCls.includes('black_70%') ? 'late' : heroCls.includes('black_66%') ? 'standard' : 'default',
    },
    trustPoints: p.trustPoints.map((t) => ({_type: 'trustPoint', _key: key(), icon: t.icon, title: t.title, text: t.text})),
    services: {
      title: p.services.title,
      columns: p.services.columns || 4,
      items: p.services.items.map((s) => ({
        _type: 'serviceCard',
        _key: key(),
        label: s.label,
        image: image(s.image),
        cutout: !!s.cutout,
        brand: s.brand,
        type: s.type,
        drawing: s.art,
        accent: s.accent,
      })),
    },
    diagnostic: {
      image: image(p.diagnostic.image, focus(p.diagnostic.imageClass)),
      imageAlt: p.diagnostic.imageAlt,
      title: p.diagnostic.title,
      highlight: p.diagnostic.highlight,
      text: p.diagnostic.text,
    },
    reviewsIntro: p.reviewsIntro,
    faq: {
      eyebrow: p.faq.eyebrow,
      title: p.faq.title,
      titleAccent: p.faq.titleAccent,
      intro: p.faq.intro,
      items: p.faq.items.map((f) => ({_type: 'faqItem', _key: key(), icon: f.icon, question: f.q, answer: f.a})),
    },
    cta: {
      title: p.cta.title,
      text: p.cta.text,
      schedule: p.cta.schedule,
      leftImage: image(p.cta.left.src, [0, 0.5]),
      rightImage: image(p.cta.right.src, focus(p.cta.right.class)),
    },
  }
})

// Drop undefined fields (JSON.stringify does) and write one document per line.
writeFileSync(path.join(OUT, 'data.ndjson'), docs.map((d) => JSON.stringify(d)).join('\n') + '\n')
const tarball = path.join(STUDIO, 'seed', 'ppc-pages.tar.gz')
execFileSync('tar', ['-czf', tarball, '-C', path.join(STUDIO, 'seed'), 'ppc-pages'])
const images = readdirSync(path.join(OUT, 'images')).length
console.log(`${docs.length} pages, ${images} pictures -> ${path.relative(process.cwd(), tarball)}`)
