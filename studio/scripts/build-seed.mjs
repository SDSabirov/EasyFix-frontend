// Builds seed/ppc-pages.tar.gz: the six brand landing pages that are built into the
// website (app/data/ppc_brand_landing.js), with their pictures, as Sanity documents.
// Import it once into a new dataset:  npm run seed:import   (or, after building:
// npx sanity dataset import seed/ppc-pages.tar.gz production --replace)
//
// The website's page objects position pictures with CSS object-position values; here those
// become image hotspots, which the website maps back to the same positions.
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
// The data file finds its pictures with Vite's import.meta.glob; outside Vite each call is
// replaced by a plain directory walk that maps each matching picture to its file on disk.
const walk = (dir) =>
  readdirSync(dir, {withFileTypes: true}).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)],
  )
globalThis.__seedGlob = (pattern) => {
  // '~/assets/img/lp/brands/**/*.webp' -> files under app/ matching that pattern
  const rel = pattern.replace(/^~\//, 'app/')
  const re = new RegExp(
    '^' + rel.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*\*\//g, '(?:.*/)?').replace(/\*/g, '[^/]*') + '$',
  )
  const base = path.join(ROOT, rel.slice(0, rel.indexOf('*')))
  return Object.fromEntries(
    walk(base)
      .map((f) => path.relative(ROOT, f).split(path.sep).join('/'))
      .filter((f) => re.test(f))
      .map((f) => ['/' + f, path.join(ROOT, f)]),
  )
}
const source = readFileSync(path.join(ROOT, 'app/data/ppc_brand_landing.js'), 'utf8')
const glob = /import\.meta\.glob\(('[^']+')[^)]*\)/g
if (!glob.test(source)) throw new Error('import.meta.glob not found in app/data/ppc_brand_landing.js')
mkdirSync(path.join(STUDIO, 'seed'), {recursive: true})
const tmp = path.join(STUDIO, 'seed', '.ppc_brand_landing.mjs')
writeFileSync(tmp, source.replace(glob, 'globalThis.__seedGlob($1)'))
const data = await import(pathToFileURL(tmp).href)
rmSync(tmp)

// ---------- Helpers ----------
rmSync(OUT, {recursive: true, force: true})
mkdirSync(path.join(OUT, 'images'), {recursive: true})

// Picture file -> an image field, with a hotspot at (x, y), both 0..1, when given.
const image = (file, focus) => {
  if (!file) return undefined
  const name = path.relative(path.join(ROOT, 'app/assets/img/lp'), file).split(path.sep).join('-')
  copyFileSync(file, path.join(OUT, 'images', name))
  return {
    _type: 'image',
    _sanityAsset: `image@file://./images/${name}`,
    ...(focus && {
      hotspot: {_type: 'sanity.imageHotspot', x: focus[0], y: focus[1], width: 0.3, height: 0.3},
      crop: {_type: 'sanity.imageCrop', top: 0, bottom: 0, left: 0, right: 0},
    }),
  }
}

// CSS object-position "52% 50%" -> [0.52, 0.5]
const focus = (style) => {
  const [x = '50%', y = '50%'] = (style?.objectPosition || '').split(/\s+/)
  return [Number.parseFloat(x) / 100, Number.parseFloat(y) / 100]
}

let keyCount = 0
const key = () => `k${(keyCount++).toString(36).padStart(4, '0')}`

// ---------- Convert ----------
const docs = PAGES.map(([exportName, slug, title]) => {
  const p = data[exportName]
  if (!p) throw new Error(`No export "${exportName}" in the data file`)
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
      text: p.hero.text,
      image: image(p.hero.image, focus(p.hero.imageStyle)),
      overlay: p.hero.overlay || 'standard',
      features: p.hero.features.map((f) => ({_type: 'heroFeature', _key: key(), icon: f.icon, label: f.label})),
      logos: p.hero.logos.map((l) => ({_type: 'brandLogo', _key: key(), image: image(l.src), alt: l.alt, style: l.style})),
    },
    form: {title: p.form.title, subtitle: p.form.subtitle, button: p.form.button},
    diagnostic: {title: p.diagnostic.title, text: p.diagnostic.text},
    whyUs: {
      title: p.whyUs.title,
      items: p.whyUs.items.map((w) => ({_type: 'whyUsItem', _key: key(), icon: w.icon, label: w.label})),
    },
    services: {
      title: p.services.title,
      columns: p.services.columns || 4,
      items: p.services.items.map((s) => ({
        _type: 'serviceCard',
        _key: key(),
        label: s.label,
        icon: s.icon,
        image: image(s.image, [0.5, 0.5]),
        cutout: !!s.cutout,
        brand: s.brand,
        type: s.type,
      })),
    },
    faq: {
      title: p.faq.title,
      intro: p.faq.intro,
      items: p.faq.items.map((f) => ({_type: 'faqItem', _key: key(), question: f.q, answer: f.a})),
    },
    cta: {title: p.cta.title, text: p.cta.text, button: p.cta.button},
  }
})

// Drop undefined fields (JSON.stringify does) and write one document per line.
writeFileSync(path.join(OUT, 'data.ndjson'), docs.map((d) => JSON.stringify(d)).join('\n') + '\n')
const tarball = path.join(STUDIO, 'seed', 'ppc-pages.tar.gz')
execFileSync('tar', ['-czf', tarball, '-C', path.join(STUDIO, 'seed'), 'ppc-pages'])
const images = readdirSync(path.join(OUT, 'images')).length
console.log(`${docs.length} pages, ${images} pictures -> ${path.relative(process.cwd(), tarball)}`)
