<template>
  <LpBrandLandingPage :page="page" />
</template>

<script setup>
// Brand landing pages for Google Ads: /ppc/sub-zero-wolf-repair, /ppc/miele-repair, ...
// and any page marketing adds in the Sanity Studio (see composables/usePpcPage.js).
// /ppc/general, /ppc/high-end and the redirects (subzero, monogram-repair) have their
// own files, which take precedence over this one.
const route = useRoute()
const slug = String(route.params.slug || '')

const { data: page } = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ? await usePpcPage(slug) : { data: ref(null) }
if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

useSeoMeta({
  title: () => page.value.seo.title,
  description: () => page.value.seo.description,
})
</script>
