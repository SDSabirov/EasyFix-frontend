// Content of a brand landing page /ppc/<slug>: the published Sanity "ppcPage" document
// with that URL (studio/ folder), or, when the CMS isn't set up, can't be reached or has
// no such page, the built-in page of that URL from data/ppc_brand_landing.js. Unknown
// URLs resolve to null (the page shows a 404).
import { subzero, miele, thermador, viking, monogram, laCornue } from '~/data/ppc_brand_landing'

const BUILT_IN = {
  'sub-zero-wolf-repair': subzero,
  'miele-repair': miele,
  'thermador-repair': thermador,
  'viking-repair': viking,
  'ge-monogram-repair': monogram,
  'la-cornue-repair': laCornue,
}

// Published documents only: the public API never returns drafts.
const QUERY = '*[_type == "ppcPage" && slug.current == $slug][0]'

export const usePpcPage = (slug) => {
  const cfg = useRuntimeConfig().public.sanity
  return useAsyncData(`ppc-page-${slug}`, async () => {
    if (cfg?.projectId) {
      try {
        const host = cfg.apiHost || `https://${cfg.projectId}.apicdn.sanity.io`
        const res = await $fetch(`${host}/v${cfg.apiVersion}/data/query/${cfg.dataset}`, {
          query: { query: QUERY, $slug: JSON.stringify(slug) },
          // An ad visitor shouldn't wait on a slow CMS: after 3 s the built-in page is used.
          timeout: 3000,
          retry: 0,
        })
        if (res?.result) return ppcPageFromSanity(res.result, cfg)
      } catch (error) {
        console.error(`[ppc] Sanity request for "${slug}" failed: ${error?.message || error}`)
      }
    }
    return BUILT_IN[slug] || null
  })
}
