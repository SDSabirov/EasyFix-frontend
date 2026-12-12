// Privacy policy dialog of the Google Ads landing pages (Lp/Privacy.vue): opened from the
// footer (Lp/Footer.vue) and the lead form's consent line.
export const useLpPrivacy = () => {
  const open = useState('lp-privacy-open', () => false)
  return { open, show: () => { open.value = true } }
}
