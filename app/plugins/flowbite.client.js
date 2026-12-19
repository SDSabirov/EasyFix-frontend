// Initialize Flowbite's data-attribute components after every page render,
// not just once on app mount — fixes drawers/modals/accordions being dead
// after client-side navigation.
// Not on the Google Ads landing pages (/ppc/*): they use no Flowbite components (their
// privacy policy is Lp/Privacy.vue), and its ~130 KB would compete with the page on slow
// connections. Those pages link nowhere, so a visitor never navigates on from one.
export default defineNuxtPlugin((nuxtApp) => {
  let initFlowbite
  const init = async () => {
    if (nuxtApp.$router.currentRoute.value.path.startsWith('/ppc/')) return
    if (!initFlowbite) {
      ;({ initFlowbite } = await import('flowbite'))
    }
    initFlowbite()
  }

  nuxtApp.hook('app:mounted', init)
  nuxtApp.hook('page:finish', init)
})
