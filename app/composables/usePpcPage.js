// Content of a brand landing page /ppc/<slug> (pages/ppc/[slug].vue).
// - CMS set up and reachable: the published Sanity "ppcPage" document with that URL
//   (studio/ folder), or nothing (404) when there is none. The CMS decides, so
//   unpublishing a page there takes its URL offline.
// - CMS not set up or unreachable: the built-in page of that URL from
//   data/ppc_brand_landing.js; pages that exist only in the CMS are unavailable (503).
// Returns { page, status }: page is null with status 404 or 503.
import { subzero, miele, thermador, viking, monogram, laCornue } from '~/data/ppc_brand_landing'

const BUILT_IN = {
  'sub-zero-wolf-repair': subzero,
  'miele-repair': miele,
  'thermador-repair': thermador,
  'viking-repair': viking,
  'ge-monogram-repair': monogram,
  'la-cornue-repair': laCornue,
}

export const usePpcPage = (slug) => {
  const cfg = useRuntimeConfig().public.sanity
  return useAsyncData(`ppc-page-${slug}`, async () => {
    if (cfg?.projectId) {
      try {
        const { doc } = await $fetch(`/api/ppc-page/${slug}`)
        return doc ? { page: ppcPageFromSanity(doc, cfg), status: 200 } : { page: null, status: 404 }
      } catch {
        // Logged by the API route; use the built-in page below.
      }
    }
    if (BUILT_IN[slug]) return { page: BUILT_IN[slug], status: 200 }
    return { page: null, status: cfg?.projectId ? 503 : 404 }
  })
}
