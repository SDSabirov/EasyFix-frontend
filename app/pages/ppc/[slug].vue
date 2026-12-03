<template>
  <LpBrandLandingPage :page="page" />
</template>

<script setup>
// Brand landing pages for Google Ads: /ppc/sub-zero-wolf-repair, /ppc/miele-repair, ...
// and any page marketing adds in the Sanity Studio (see composables/usePpcPage.js).
// /ppc/general, /ppc/high-end and the redirects (subzero, monogram-repair) have their
// own files, which take precedence over this one.
// The router matches URLs in any letter case: send /ppc/Miele-Repair to the lowercase
// address, keeping the query string (gclid, utm_*) that ad clicks carry.
definePageMeta({
  middleware: (to) => {
    const slug = String(to.params.slug || '')
    if (slug !== slug.toLowerCase()) {
      return navigateTo({ path: `/ppc/${slug.toLowerCase()}`, query: to.query }, { redirectCode: 301 })
    }
  },
})

const route = useRoute()
const slug = String(route.params.slug || '')

const { data } = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ? await usePpcPage(slug) : { data: ref(null) }
const page = computed(() => data.value?.page)
if (!page.value) {
  const status = data.value?.status || 404
  throw createError({ statusCode: status, statusMessage: status === 503 ? 'Page temporarily unavailable' : 'Page not found', fatal: true })
}

useSeoMeta({
  title: () => page.value?.seo.title,
  description: () => page.value?.seo.description,
})
</script>
