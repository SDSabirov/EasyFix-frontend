// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2026-08-01",
  devtools: { enabled: true },

  nitro: {
    preset: process.env.NITRO_PRESET || "cloudflare-pages",
  },

  // Inline component styles into the HTML to cut render-blocking CSS requests
  // (Navbar.css alone cost ~350ms on slow 4G).
  features: {
    inlineStyles: true,
  },

  // Cache headers for unversioned public media (emitted to dist/_headers on
  // Cloudflare Pages). Rename these files if their content ever changes.
  routeRules: {
    "/hero-720.mp4": { headers: { "cache-control": "public, max-age=604800, stale-while-revalidate=86400" } },
    "/hero-poster.webp": { headers: { "cache-control": "public, max-age=604800, stale-while-revalidate=86400" } },
    "/og-image.jpg": { headers: { "cache-control": "public, max-age=604800" } },
    "/logo.svg": { headers: { "cache-control": "public, max-age=604800" } },
    // Paid-traffic landing pages: keep out of organic search (they duplicate
    // the main site) but stay crawlable so Google Ads can review them.
    "/ppc/**": { robots: false },
  },

  app: {
    head: {
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1, viewport-fit=cover",
      htmlAttrs: {
        lang: "en",
      },
      meta: [
        { name: "author", content: "Easy Fix Appliance" },
        { name: "robots", content: "index, follow" },
        { property: "og:image", content: "https://easyfixappliance.com/og-image.jpg" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:image", content: "https://easyfixappliance.com/og-image.jpg" },
      ],
    },
  },

  css: ["~/assets/css/main.css", "~/assets/css/global.css"],

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  modules: ["@nuxtjs/seo", "@nuxt/fonts"],
  hooks: {
    // No <link rel="prefetch"> for Flowbite: the main site imports it right after start-up
    // anyway (plugins/flowbite.client.js), and on the Google Ads landing pages, which don't
    // use it, the prefetch downloaded ~130 KB during page load.
    "build:manifest": (manifest) => {
      const flowbite = Object.keys(manifest).filter((key) => key.includes("node_modules/flowbite/"))
      for (const entry of Object.values(manifest)) {
        if (entry.dynamicImports) entry.dynamicImports = entry.dynamicImports.filter((key) => !flowbite.includes(key))
      }
    },
  },

  // @nuxt/fonts self-hosts and generates metric-matched fallback fonts,
  // which removes the font-swap layout shift (CLS) the previous module caused.
  fonts: {
    families: [
      // preload: the h1/display font — pulls its woff2 ahead of the queue for LCP
      { name: "Cormorant Garamond", provider: "google", weights: [500, 600], preload: true },
      { name: "Montserrat", provider: "google", weights: [400, 500, 600, 700] },
      { name: "Roboto", provider: "google", weights: [400, 500, 600, 700] },
      // Headlines of the brand landing pages (/ppc/*-repair); fetched only when rendered.
      { name: "Source Serif 4", provider: "google", weights: [400, 600, 700] },
      // Decorative script on /ppc/* only; not preloaded, fetched when rendered.
      { name: "Allura", provider: "google", weights: [400] },
    ],
  },

  site: {
    url: "https://easyfixappliance.com",
    name: "Easy Fix Appliance Bay Area, California",
    description:
      "Certified Sub-Zero, Wolf, and Viking appliance repair specialists serving San Mateo, Palo Alto, and the Bay Area. Expert appliance repair services including refrigerator repair for brands like Thermador, KitchenAid, and more. Fast, reliable service using original parts. Book your repair today!",
    defaultLocale: "en",
  },

  robots: {
    disallow: ["/admin"],
  },

  // Site-wide LocalBusiness identity rendered on every page (nuxt-schema-org).
  schemaOrg: {
    identity: {
      type: "LocalBusiness",
      name: "Easy Fix Appliance",
      description:
        "Certified Sub-Zero, Wolf, Viking, Thermador and luxury appliance repair specialists serving San Mateo, Palo Alto, San Francisco and the Bay Area.",
      url: "https://easyfixappliance.com",
      logo: "https://easyfixappliance.com/logo.svg",
      image: "https://easyfixappliance.com/og-image.jpg",
      telephone: "+1-415-941-4144",
      email: "care@easyfixappliance.com",
      address: {
        addressLocality: "San Mateo",
        addressRegion: "CA",
        addressCountry: "US",
      },
      areaServed: [
        "San Mateo",
        "Palo Alto",
        "San Francisco",
        "San Jose",
        "Redwood City",
        "Menlo Park",
        "Atherton",
        "Hillsborough",
        "Bay Area",
      ],
      priceRange: "$$",
      openingHours: ["Mo-Su 08:00-20:00"],
      sameAs: [
        "https://www.instagram.com/easyfixappliance/",
        "https://www.facebook.com/profile.php?id=61570244923151",
      ],
    },
  },

  // OG images are static assets on this site; the runtime satori/resvg renderer
  // would bloat the Cloudflare Pages worker.
  ogImage: { enabled: false },

  sitemap: {
    sources: ["/api/__sitemap__/blogs"],
    exclude: ["/ppc/**"],
  },

  runtimeConfig: {
    public: {
      mapsApiKey: process.env.MAPS_API,
      apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000/api",
      // Sanity CMS for the Google Ads landing pages (/ppc/<slug>, studio/ folder). The pages
      // use their built-in content (app/data/ppc_brand_landing.js) when it can't be reached.
      // apiHost / cdnHost are only overridden by local tests.
      sanity: {
        projectId: process.env.NUXT_PUBLIC_SANITY_PROJECT_ID || "8gy5jvd3",
        dataset: process.env.NUXT_PUBLIC_SANITY_DATASET || "production",
        apiVersion: "2025-02-19",
        apiHost: process.env.NUXT_PUBLIC_SANITY_API_HOST || "",
        cdnHost: process.env.NUXT_PUBLIC_SANITY_CDN_HOST || "https://cdn.sanity.io",
      },
    },
  },
});
