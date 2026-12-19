<template>
  <div class="bg-white rounded-2xl shadow-2xl shadow-ink/15 border border-primary/5" :class="compact ? 'p-5 sm:p-6' : 'p-5 sm:p-7'">
    <template v-if="!submitted">
      <h2 :id="`${idPrefix}-title`" class="leading-tight text-primary" :class="compact ? 'font-montserrat font-bold text-[1.45rem] max-[343px]:text-[1.3rem] tracking-[-0.01em]' : 'font-display font-semibold text-[1.9rem]'">
        {{ title }}
      </h2>
      <p class="mt-1 text-sm text-gray-600 text-balance">{{ subtitle }}</p>

      <form
        ref="formEl"
        :name="`lp-lead-${variant}`"
        :class="compact ? 'mt-4 space-y-2.5' : 'mt-5 space-y-3'"
        novalidate
        :aria-labelledby="`${idPrefix}-title`"
        @submit.prevent="submit"
        @keydown.enter="onEnter"
      >
        <div v-if="!compact" class="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3">
          <div>
            <label :for="`${idPrefix}-brand`" class="sr-only">Appliance brand</label>
            <select
              :id="`${idPrefix}-brand`"
              name="brand"
              v-model="form.brand"
              :class="[fieldClass, 'pl-3 !pr-7', !form.brand && 'text-gray-500', errors.brand && errorClass]"
              :aria-invalid="errors.brand || undefined"
              required
            >
              <option value="" disabled>Brand</option>
              <option v-for="b in brands" :key="b" :value="b">{{ b }}</option>
            </select>
          </div>
          <div>
            <label :for="`${idPrefix}-type`" class="sr-only">Appliance type</label>
            <select
              :id="`${idPrefix}-type`"
              name="appliance_type"
              v-model="form.type"
              :class="[fieldClass, 'pl-3 !pr-7', !form.type && 'text-gray-500', errors.type && errorClass]"
              :aria-invalid="errors.type || undefined"
              required
            >
              <option value="" disabled>Appliance</option>
              <option v-for="t in types" :key="t" :value="t">{{ t }}</option>
            </select>
          </div>
        </div>
        <div class="grid grid-cols-2" :class="compact ? 'gap-2.5' : 'gap-3'">
          <div>
            <label :for="`${idPrefix}-first`" class="sr-only">First Name</label>
            <input
              :id="`${idPrefix}-first`"
              name="first_name"
              v-model.trim="form.firstName"
              type="text"
              autocomplete="given-name"
              :placeholder="compact ? 'First Name *' : 'First name'"
              :class="[fieldClass, errors.firstName && errorClass]"
              :aria-invalid="errors.firstName || undefined"
              required
            />
          </div>
          <div>
            <label :for="`${idPrefix}-last`" class="sr-only">Last Name</label>
            <input
              :id="`${idPrefix}-last`"
              name="last_name"
              v-model.trim="form.lastName"
              type="text"
              autocomplete="family-name"
              :placeholder="compact ? 'Last Name *' : 'Last name'"
              :class="[fieldClass, errors.lastName && errorClass]"
              :aria-invalid="errors.lastName || undefined"
              required
            />
          </div>
        </div>
        <!-- GoHighLevel maps external-form fields by name attribute and label: first_name /
             "First Name", last_name / "Last Name", phone / "Phone" and email / "Email" are its
             own standard keys. Its external tracking needs an email field to create the
             contact, so both forms ask for one (the compact form before the phone, the full
             one after it). -->
        <div v-if="compact">
          <label :for="`${idPrefix}-email`" class="sr-only">Email</label>
          <input
            :id="`${idPrefix}-email`"
            name="email"
            v-model.trim="form.email"
            type="email"
            inputmode="email"
            autocomplete="email"
            placeholder="Email *"
            :class="[fieldClass, errors.email && errorClass]"
            :aria-invalid="errors.email || undefined"
            required
          />
        </div>
        <div>
          <label :for="`${idPrefix}-phone`" class="sr-only">{{ compact ? 'Phone' : 'Phone number' }}</label>
          <input
            :id="`${idPrefix}-phone`"
            name="phone"
            v-model.trim="form.phone"
            type="tel"
            inputmode="tel"
            autocomplete="tel-national"
            :placeholder="compact ? 'Phone *' : 'Phone number'"
            :class="[fieldClass, errors.phone && errorClass]"
            :aria-invalid="errors.phone || undefined"
            required
          />
        </div>
        <div v-if="!compact">
          <label :for="`${idPrefix}-email`" class="sr-only">Email</label>
          <input
            :id="`${idPrefix}-email`"
            name="email"
            v-model.trim="form.email"
            type="email"
            inputmode="email"
            autocomplete="email"
            placeholder="Email"
            :class="[fieldClass, errors.email && errorClass]"
            :aria-invalid="errors.email || undefined"
            required
          />
        </div>
        <div v-if="!compact">
          <label :for="`${idPrefix}-zip`" class="sr-only">ZIP code</label>
          <input
            :id="`${idPrefix}-zip`"
            name="postal_code"
            v-model.trim="form.zip"
            type="text"
            inputmode="numeric"
            autocomplete="postal-code"
            maxlength="5"
            placeholder="ZIP code"
            :class="[fieldClass, errors.zip && errorClass]"
            :aria-invalid="errors.zip || undefined"
            required
          />
        </div>
        <div v-else>
          <label :for="`${idPrefix}-service`" class="sr-only">Appliance Type</label>
          <select
            :id="`${idPrefix}-service`"
            name="appliance"
            v-model="form.service"
            :class="[fieldClass, '!pr-9', !form.service && '!text-gray-500', errors.service && errorClass]"
            :aria-invalid="errors.service || undefined"
            required
          >
            <option value="" disabled>Appliance Type *</option>
            <option v-for="s in services" :key="s.label" :value="s.label" class="text-primary">{{ s.label }}</option>
          </select>
        </div>

        <p v-if="errorMessage" class="text-sm text-red-600" role="alert">{{ errorMessage }}</p>

        <!-- type="button" on purpose: the form's submit event fires only once validation passes (see trySubmit). -->
        <button
          type="button"
          :disabled="loading"
          class="w-full min-h-[50px] rounded-lg text-white transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          :class="compact
            ? 'inline-flex items-center justify-center gap-2 bg-rust hover:bg-rust-dark focus-visible:ring-rust font-montserrat font-semibold text-[15px]'
            : 'bg-ink hover:bg-brass focus-visible:ring-brass font-display font-semibold text-xl'"
          data-cta="lp-form-submit"
          @click="trySubmit"
        >
          <template v-if="compact">{{ loading ? 'Sending…' : buttonLabel }}<LpIcon v-if="!loading" name="arrow" class="w-4 h-4" /></template>
          <template v-else>{{ loading ? 'Sending…' : 'Request Appointment' }}</template>
        </button>
        <p v-if="compact" class="flex items-start justify-center gap-2 text-left text-[11.5px] leading-snug text-gray-600">
          <LpIcon name="lock" class="w-3.5 h-3.5 mt-px shrink-0" />
          Your information is secure and will only be used to schedule your service.
        </p>
        <p v-else class="text-center text-xs text-gray-600">We'll call you shortly to confirm.</p>
        <p class="text-center leading-snug" :class="compact ? 'text-[10.5px] text-gray-500' : 'text-[10px] text-gray-400'">
          By submitting, you agree to be contacted by Easy Fix Appliance by phone or text about your request.
          Msg &amp; data rates may apply. Reply STOP to opt out.
          See our <button type="button" class="underline underline-offset-2 hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-rust rounded" @click="showPrivacy">Privacy Policy</button>.
        </p>
      </form>
    </template>

    <div v-else class="py-6 text-center" role="status">
      <div class="mx-auto flex items-center justify-center w-16 h-16 rounded-full" :class="compact ? 'bg-rust/10' : 'bg-brass/10'">
        <svg class="w-8 h-8" :class="compact ? 'text-rust' : 'text-brass'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
      </div>
      <h2 ref="thanksEl" tabindex="-1" class="mt-5 text-primary focus:outline-none" :class="compact ? 'font-montserrat font-bold text-[1.5rem]' : 'font-display font-semibold text-3xl'">Thank you{{ sent.firstName ? `, ${sent.firstName}` : '' }}!</h2>
      <p class="mt-2 text-sm text-gray-600">
        We've received your request and will call you shortly to confirm your appointment.
        Need help right now? Call
        <a :href="`tel:${phone.tel}`" class="font-semibold text-primary underline" data-cta="lp-call" @click="$emit('call', 'form-success')">{{ phone.display }}</a>.
      </p>
    </div>
  </div>
</template>

<script setup>

const props = defineProps({
  idPrefix: { type: String, required: true },
  phone: { type: Object, required: true },
  location: { type: String, default: 'hero' },
  // Brand options of the full form.
  brands: { type: Array, default: () => [] },
  // Landing page variant ('high-end' | 'general' | 'subzero'); tags the lead and GTM events.
  variant: { type: String, required: true },
  // Short form for the brand landing pages: first/last name, email, phone and one
  // "Appliance Type" select, instead of brand, appliance, first/last name, phone, email and
  // ZIP. It also takes those pages' look: Montserrat title, rust button, privacy note.
  compact: { type: Boolean, default: false },
  // Options of the compact select: [{ label: 'Wolf Ranges', brand: 'Wolf', type: 'Range' }].
  services: { type: Array, default: () => [] },
  // Heading, line under it and button label (the button label is used by the compact form).
  title: { type: String, default: 'Schedule Your Repair' },
  subtitle: { type: String, default: "Tell us what needs fixing and we'll call to confirm a time." },
  buttonLabel: { type: String, default: 'Book My Appointment' },
})
const emit = defineEmits(['call', 'submitted'])

const types = [
  'Refrigerator', 'Freezer', 'Wine Cooler', 'Range', 'Oven', 'Cooktop',
  'Dishwasher', 'Ice Maker', 'Hood', 'Washer', 'Dryer', 'Other',
]

// The compact form uses 16px text below lg: iOS Safari zooms the page when a focused
// field is smaller than that.
const fieldClass =
  `block w-full h-11 rounded-lg border border-primary/15 bg-white px-3.5 text-primary placeholder:text-gray-500 focus:ring-2 focus:outline-none transition-colors ${props.compact ? 'text-base lg:text-sm focus:border-rust focus:ring-rust/25' : 'text-sm focus:border-brass focus:ring-brass/30'}`
const errorClass = '!border-red-500'

// service belongs to the compact form; brand, type and zip to the full one; the rest to both.
const form = reactive({ brand: '', type: '', zip: '', firstName: '', lastName: '', email: '', phone: '', service: '' })
const errors = reactive({ brand: false, type: false, zip: false, firstName: false, lastName: false, email: false, phone: false, service: false })
const errorMessage = ref('')
const loading = ref(false)
const submitted = ref(false)

const digits = (v) => v.replace(/\D/g, '')

const validate = () => {
  const phoneDigits = digits(form.phone).replace(/^1(?=\d{10}$)/, '')
  // US numbers: neither the area code nor the exchange starts with 0 or 1.
  errors.phone = !/^[2-9]\d{2}[2-9]\d{6}$/.test(phoneDigits)
  errors.email = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)
  errors.firstName = !form.firstName
  errors.lastName = !form.lastName
  if (props.compact) {
    errors.service = !props.services.some((s) => s.label === form.service)
  } else {
    errors.brand = !form.brand
    errors.type = !form.type
    errors.zip = !/^\d{5}$/.test(form.zip)
  }
  if (Object.values(errors).some(Boolean)) {
    const missing = props.compact
      ? !form.firstName || !form.lastName || !form.phone || !form.email || !form.service
      : !form.brand || !form.type || !form.zip || !form.firstName || !form.lastName || !form.email || !form.phone
    errorMessage.value = missing
      ? 'Please complete all fields.'
      : errors.email
        ? 'Please enter a valid email address.'
        : errors.phone
          ? 'Please enter a valid 10-digit phone number.'
          : 'Please enter a valid 5-digit ZIP code.'
    return null
  }
  errorMessage.value = ''
  return phoneDigits
}

// Who the lead is and which appliance it is about, from either form layout
// (the compact form has one select for brand + appliance).
const leadDetails = () => {
  if (!props.compact) {
    return { firstName: form.firstName, lastName: form.lastName, brand: form.brand, type: form.type, appliance: `${form.brand} ${form.type}` }
  }
  const service = props.services.find((s) => s.label === form.service)
  return { firstName: form.firstName, lastName: form.lastName, brand: service.brand, type: service.type, appliance: service.label }
}
// Kept for the thank-you message.
const sent = reactive({ firstName: '' })
const thanksEl = ref(null)

const { get: getAttribution } = useLeadAttribution()
const { show: showPrivacy } = useLpPrivacy()

// GoHighLevel's external tracking turns every DOM 'submit' event on a form into
// a CRM contact, even when our validation then rejects it (empty/false leads).
// So the button isn't a submit button: validate first, and only a valid form
// gets its submit event (GHL captures it; the handler below sends the POST).
const formEl = ref(null)
const trySubmit = () => {
  if (loading.value || !validate()) return
  const el = formEl.value
  if (el.requestSubmit) el.requestSubmit()
  else el.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
}

// Without a submit button the browser doesn't submit on Enter; keep that working.
const onEnter = (e) => {
  if (e.target.tagName !== 'INPUT' || e.isComposing || e.keyCode === 229) return
  e.preventDefault()
  if (e.repeat) return // a held key would re-send after a failed request
  // Part-way through the form, Enter ("Go" on phones) moves to the next empty field
  // instead of flagging the fields the visitor hasn't reached yet.
  const next = [...formEl.value.elements].find((el) => el.required && !el.value.trim())
  if (next && next !== e.target) return next.focus()
  trySubmit()
}

const submit = async () => {
  const phoneDigits = validate()
  if (!phoneDigits || loading.value) return

  // Same endpoint + shape as Forms/BookingForm.vue (the existing CRM pipeline);
  // fields this form doesn't collect (address, age, date, time; on the compact
  // form also ZIP) are sent empty.
  const lead = leadDetails()
  loading.value = true
  const payload = {
    personal: { firstName: lead.firstName, lastName: lead.lastName, email: form.email, phone: phoneDigits, address: '', zip: form.zip, smsConsent: true },
    appliance: { type: lead.type, brand: lead.brand, age: '', date: '', time: '' },
    issue: `PPC landing page request (${lead.appliance}).`,
    source: `ppc-${props.variant}`,
    attribution: getAttribution(),
  }

  try {
    const response = await fetch('https://api.easyfixappliance.com/api/booking-request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-CSRFToken': 'csrftoken' },
      body: JSON.stringify(payload),
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    sent.firstName = lead.firstName
    submitted.value = true
    // The focused button is gone with the form: move focus to the message, so screen
    // readers announce it.
    nextTick(() => thanksEl.value?.focus({ preventScroll: true }))
    trackEvent('lp_form_submit', {
      form_location: props.location,
      landing_variant: props.variant,
      appliance_brand: lead.brand,
      appliance_type: lead.type,
      // For Google Ads enhanced conversions (configure the user-provided-data variable in GTM).
      enhanced_conversion_data: { email: form.email.toLowerCase(), phone_number: `+1${phoneDigits}` },
    })
    // GA4's recommended lead event, for the GA4 tag in GTM: pushed only here, after the
    // booking API accepted the lead (not on the button click, nor on a failed request).
    trackEvent('generate_lead')
    emit('submitted')
  } catch (error) {
    console.error(error)
    errorMessage.value = `Something went wrong. Please call us at ${props.phone.display}.`
    trackEvent('lp_form_error', { form_location: props.location, landing_variant: props.variant })
  } finally {
    loading.value = false
  }
}
</script>
