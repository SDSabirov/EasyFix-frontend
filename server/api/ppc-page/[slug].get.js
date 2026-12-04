// Published Sanity "ppcPage" document for /ppc/<slug> (composables/usePpcPage.js).
// Answers { doc } (doc is null when the CMS has no such page) or fails with 503 when the
// CMS isn't configured or can't be reached. Answers are cached on the server for 30 s,
// misses included, so page views and random /ppc/... URLs don't each cost a CMS request.
// An expired answer is fetched again before the page is served (no stale-while-revalidate:
// Cloudflare runs many server instances, each with its own cache, and serving each one's
// stale copy once made published changes look slow to editors), so a published change
// shows within about 30 s.
const QUERY = '*[_type == "ppcPage" && slug.current == $slug][0]'

export default defineCachedEventHandler(
  async (event) => {
    const slug = getRouterParam(event, 'slug') || ''
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return { doc: null }
    const cfg = useRuntimeConfig(event).public.sanity
    if (!cfg?.projectId) throw createError({ statusCode: 503, statusMessage: 'CMS not configured' })
    const host = cfg.apiHost || `https://${cfg.projectId}.apicdn.sanity.io`
    try {
      const res = await $fetch(`${host}/v${cfg.apiVersion}/data/query/${cfg.dataset}`, {
        query: { query: QUERY, $slug: JSON.stringify(slug) },
        // An ad visitor shouldn't wait on a slow CMS.
        timeout: 3000,
        retry: 0,
      })
      return { doc: res?.result || null }
    } catch (error) {
      console.error(`[ppc] Sanity request for "${slug}" failed: ${error?.message || error}`)
      throw createError({ statusCode: 503, statusMessage: 'CMS unavailable' })
    }
  },
  {
    name: 'ppc-page',
    maxAge: 30,
    swr: false,
    getKey: (event) => getRouterParam(event, 'slug') || '',
  },
)
