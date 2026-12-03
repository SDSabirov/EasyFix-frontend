// Sanity project this Studio edits. Set SANITY_STUDIO_PROJECT_ID in studio/.env
// (see .env.example); the website reads the same project via NUXT_PUBLIC_SANITY_PROJECT_ID.
export const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'missingid'
export const dataset = process.env.SANITY_STUDIO_DATASET || 'production'

// Address of the live site, for the "Open page" links in the Studio.
export const siteUrl = 'https://easyfixappliance.com'
