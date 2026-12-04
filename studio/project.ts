// Sanity project this Studio edits (sanity.io/manage). SANITY_STUDIO_PROJECT_ID in
// studio/.env overrides it, e.g. for a test project; the website reads the same project
// (runtimeConfig.public.sanity in nuxt.config.ts).
export const projectId = process.env.SANITY_STUDIO_PROJECT_ID || '8gy5jvd3'
export const dataset = process.env.SANITY_STUDIO_DATASET || 'production'

// Address of the live site, for the "Open page" links in the Studio.
export const siteUrl = 'https://easyfixappliance.com'
