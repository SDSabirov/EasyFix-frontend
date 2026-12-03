import {defineArrayMember, defineField, defineType} from 'sanity'
import {siteUrl} from '../project'

// One Google Ads landing page at /ppc/<slug>, on the brand landing page template
// (app/components/Lp/BrandLandingPage.vue in the website). Everything the template shows
// is here; the lead form, reviews, header and phone number are shared by all pages.

// Small icons the template can draw (app/components/Lp/Icon.vue).
const ICONS = [
  {title: 'Calendar', value: 'calendar'},
  {title: 'Technician', value: 'technician'},
  {title: 'Shield', value: 'shield'},
  {title: 'Price tag', value: 'tag'},
  {title: 'Clock', value: 'clock'},
  {title: 'Lightning bolt', value: 'bolt'},
  {title: 'Award', value: 'award'},
  {title: 'Check mark', value: 'check'},
  {title: 'Phone', value: 'phone'},
]

// Line drawings a service card shows when not every card of the page has a picture
// (app/components/Lp/ApplianceArt.vue).
const DRAWINGS = [
  {title: 'Refrigerator', value: 'refrigerator'},
  {title: 'Freezer', value: 'freezer'},
  {title: 'Wine cooler', value: 'wine'},
  {title: 'Ice maker', value: 'icemaker'},
  {title: 'Range', value: 'range'},
  {title: 'Range (Château style)', value: 'chateau'},
  {title: 'Oven', value: 'oven'},
  {title: 'Cooktop', value: 'cooktop'},
  {title: 'Range hood', value: 'hood'},
  {title: 'Range hood (bell)', value: 'hoodBell'},
  {title: 'Ventilation insert', value: 'ventInsert'},
  {title: 'Dishwasher', value: 'dishwasher'},
  {title: 'Washer', value: 'washer'},
  {title: 'Dryer', value: 'dryer'},
  {title: 'Coffee system', value: 'coffee'},
]

// Appliance types the booking system and Google Tag Manager receive with a lead.
const APPLIANCE_TYPES = [
  'Refrigerator', 'Freezer', 'Wine Cooler', 'Ice Maker', 'Range', 'Oven', 'Cooktop',
  'Hood', 'Dishwasher', 'Washer', 'Dryer', 'Coffee System', 'Microwave', 'Other',
]

// URLs that already belong to other pages under /ppc/.
const RESERVED_SLUGS = ['general', 'high-end', 'subzero', 'monogram-repair']

const picture = (name: string, title: string, description: string, extra: object = {}) =>
  defineField({
    name,
    title,
    type: 'image',
    description,
    options: {hotspot: true},
    ...extra,
  })

export const ppcPage = defineType({
  name: 'ppcPage',
  title: 'PPC landing page',
  type: 'document',
  groups: [
    {name: 'page', title: 'Page & SEO', default: true},
    {name: 'hero', title: 'Hero'},
    {name: 'trust', title: 'Trust bar'},
    {name: 'services', title: 'Service cards'},
    {name: 'diagnostic', title: '$99 band'},
    {name: 'faq', title: 'Reviews & FAQ'},
    {name: 'cta', title: 'Closing band'},
  ],
  fields: [
    // ---------- Page & SEO ----------
    defineField({
      name: 'title',
      title: 'Internal name',
      type: 'string',
      group: 'page',
      description: 'Only shown in the Studio, e.g. "Sub-Zero & Wolf".',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL',
      type: 'slug',
      group: 'page',
      description: `The page lives at ${siteUrl}/ppc/<this value>, e.g. "bosch-repair". Your ads must use this exact address: if you change it, update the ads' final URL too, as the old address stops working.`,
      options: {source: 'title', maxLength: 80},
      validation: (r) =>
        r.required().custom((slug) => {
          const value = slug?.current || ''
          if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) return 'Use lowercase letters, numbers and single hyphens only'
          if (RESERVED_SLUGS.includes(value)) return `/ppc/${value} is already used by another page`
          return true
        }),
    }),
    defineField({
      name: 'key',
      title: 'Lead tag',
      type: 'string',
      group: 'page',
      description:
        'Short code that tags this page\'s leads (source "ppc-<tag>") and Google Tag Manager events. Keep it once ads are running, or reports split.',
      validation: (r) => r.required().regex(/^[a-z0-9-]+$/, {name: 'lowercase letters, numbers and hyphens'}),
    }),
    defineField({
      name: 'seo',
      title: 'Browser tab',
      type: 'object',
      group: 'page',
      description: 'The pages are hidden from search engines; these show in the browser tab and when the link is shared.',
      fields: [
        defineField({name: 'title', title: 'Title', type: 'string', validation: (r) => r.required().max(70)}),
        defineField({name: 'description', title: 'Description', type: 'text', rows: 3, validation: (r) => r.required().max(200)}),
      ],
    }),

    // ---------- Hero ----------
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      group: 'hero',
      fields: [
        defineField({name: 'eyebrow', title: 'Small line above the headline', type: 'string', validation: (r) => r.required()}),
        defineField({
          name: 'title',
          title: 'Headline',
          type: 'string',
          description: 'The last two words always stay together on one line.',
          validation: (r) => r.required(),
        }),
        defineField({name: 'lead', title: 'Bold opening sentence (optional)', type: 'string'}),
        defineField({name: 'text', title: 'Text', type: 'text', rows: 3, validation: (r) => r.required()}),
        picture(
          'image',
          'Picture',
          'An upright picture of one appliance, about 1000×1240 px. Set the hotspot on the appliance: phones show a wide strip around it, tablets a tall column, desktops the whole picture.',
          {validation: (r: any) => r.required()},
        ),
        defineField({
          name: 'headlineWidth',
          title: 'Headline width on desktop',
          type: 'string',
          options: {
            list: [
              {title: 'Standard', value: 'standard'},
              {title: 'Wide (for long brand names, e.g. "GE Monogram")', value: 'wide'},
            ],
            layout: 'radio',
          },
          initialValue: 'standard',
        }),
        defineField({
          name: 'desktopPosition',
          title: 'Picture position on wide screens',
          type: 'string',
          description: 'Where the picture sits between the headline and the form on screens 1280 px and wider.',
          options: {
            list: [
              {title: 'Standard', value: 'standard'},
              {title: 'Further left (when the form would cover the appliance)', value: 'left'},
            ],
            layout: 'radio',
          },
          initialValue: 'standard',
        }),
        defineField({
          name: 'desktopFade',
          title: 'Picture fade on wide screens',
          type: 'string',
          description: 'How early the right-hand side of the picture fades out under the form.',
          options: {
            list: [
              {title: 'Early (hides more of the right-hand side)', value: 'early'},
              {title: 'Standard', value: 'standard'},
              {title: 'A little later than standard', value: 'late'},
              {title: 'At the form edge', value: 'default'},
            ],
          },
          initialValue: 'standard',
        }),
      ],
    }),

    // ---------- Trust bar ----------
    defineField({
      name: 'trustPoints',
      title: 'Trust points',
      type: 'array',
      group: 'trust',
      description: 'Four short points in the beige band under the hero.',
      validation: (r) => r.required().length(4),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'trustPoint',
          fields: [
            defineField({name: 'icon', title: 'Icon', type: 'string', options: {list: ICONS}, validation: (r) => r.required()}),
            defineField({name: 'title', title: 'Title', type: 'string', validation: (r) => r.required()}),
            defineField({name: 'text', title: 'Text', type: 'string', validation: (r) => r.required()}),
          ],
          preview: {select: {title: 'title', subtitle: 'text'}},
        }),
      ],
    }),

    // ---------- Service cards ----------
    defineField({
      name: 'services',
      title: 'Service cards',
      type: 'object',
      group: 'services',
      fields: [
        defineField({name: 'title', title: 'Section headline', type: 'string', validation: (r) => r.required()}),
        defineField({
          name: 'columns',
          title: 'Cards per row on desktop',
          type: 'number',
          options: {list: [{title: '4 (eight cards)', value: 4}, {title: '3 (six cards)', value: 3}], layout: 'radio'},
          initialValue: 4,
        }),
        defineField({
          name: 'items',
          title: 'Cards',
          type: 'array',
          description: 'Each card is also an option of the form\'s "Appliance / Brand" list.',
          validation: (r) => r.required().min(1),
          of: [
            defineArrayMember({
              type: 'object',
              name: 'serviceCard',
              fields: [
                defineField({name: 'label', title: 'Label', type: 'string', description: 'e.g. "Wolf Ranges"', validation: (r) => r.required()}),
                picture(
                  'image',
                  'Picture',
                  'A wide photo (2:1, at least 640×320), or a product shot on a transparent background (tick the box below). Cards show line drawings until every card of the page has a picture.',
                ),
                defineField({
                  name: 'cutout',
                  title: 'Product shot on a transparent background',
                  type: 'boolean',
                  description: 'Shows the whole product on the beige panel instead of filling the card.',
                  initialValue: false,
                }),
                defineField({name: 'brand', title: 'Brand (sent with the lead)', type: 'string', validation: (r) => r.required()}),
                defineField({
                  name: 'type',
                  title: 'Appliance type (sent with the lead)',
                  type: 'string',
                  options: {list: APPLIANCE_TYPES},
                  validation: (r) => r.required(),
                }),
                defineField({
                  name: 'drawing',
                  title: 'Line drawing (when the cards show drawings)',
                  type: 'string',
                  options: {list: DRAWINGS},
                  validation: (r) => r.required(),
                }),
                defineField({
                  name: 'accent',
                  title: 'Knob colour of the drawing (optional)',
                  type: 'string',
                  description: 'A hex colour such as #C2342D (Wolf red) or #B08D57 (brass).',
                  validation: (r) => r.regex(/^#[0-9a-fA-F]{6}$/, {name: 'hex colour'}),
                }),
              ],
              preview: {select: {title: 'label', subtitle: 'type', media: 'image'}},
            }),
          ],
        }),
      ],
    }),

    // ---------- $99 band ----------
    defineField({
      name: 'diagnostic',
      title: '$99 diagnostic band',
      type: 'object',
      group: 'diagnostic',
      fields: [
        picture('image', 'Picture', 'A wide close-up of the brand badge on an appliance, about 1440×500. Set the hotspot on the badge.', {
          validation: (r: any) => r.required(),
        }),
        defineField({name: 'imageAlt', title: 'Picture description (for screen readers)', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'title', title: 'Headline', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'highlight', title: 'Line with the check mark', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'text', title: 'Text', type: 'string', validation: (r) => r.required()}),
      ],
    }),

    // ---------- Reviews & FAQ ----------
    defineField({
      name: 'reviewsIntro',
      title: 'Line under "What Bay Area Customers Say"',
      type: 'string',
      group: 'faq',
      description: 'The reviews themselves are the live Google reviews.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'faq',
      title: 'FAQ',
      type: 'object',
      group: 'faq',
      fields: [
        defineField({name: 'eyebrow', title: 'Small label above the headline', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'title', title: 'Headline', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'titleAccent', title: 'Headline ending, in brass italics', type: 'string'}),
        defineField({name: 'intro', title: 'Intro line', type: 'string', validation: (r) => r.required()}),
        defineField({
          name: 'items',
          title: 'Questions',
          type: 'array',
          validation: (r) => r.required().min(1),
          of: [
            defineArrayMember({
              type: 'object',
              name: 'faqItem',
              fields: [
                defineField({name: 'icon', title: 'Icon', type: 'string', options: {list: ICONS}, validation: (r) => r.required()}),
                defineField({name: 'question', title: 'Question', type: 'string', validation: (r) => r.required()}),
                defineField({name: 'answer', title: 'Answer', type: 'text', rows: 3, validation: (r) => r.required()}),
              ],
              preview: {select: {title: 'question', subtitle: 'answer'}},
            }),
          ],
        }),
      ],
    }),

    // ---------- Closing band ----------
    defineField({
      name: 'cta',
      title: 'Closing band',
      type: 'object',
      group: 'cta',
      fields: [
        defineField({name: 'title', title: 'Headline', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'text', title: 'Text', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'schedule', title: 'Schedule button label', type: 'string', validation: (r) => r.required()}),
        picture('leftImage', 'Left picture (desktop)', 'Shown at the left end of the band on desktop, fading into the dark background.'),
        picture('rightImage', 'Right picture (desktop)', 'Shown at the right end of the band on desktop. Set the hotspot on what should stay visible.'),
      ],
    }),
  ],

  // Starting content of a new page: the shared copy every brand page uses.
  initialValue: () => ({
    trustPoints: [
      {_type: 'trustPoint', icon: 'calendar', title: 'Same-Day Appointments', text: 'Fast, flexible scheduling across the Bay Area'},
      {_type: 'trustPoint', icon: 'technician', title: 'Experienced Technicians', text: 'Skilled in appliance repair and diagnostics'},
      {_type: 'trustPoint', icon: 'shield', title: '2-Year Warranty', text: 'Genuine parts. Lasting results. Extended warranty on all repairs.'},
      {_type: 'trustPoint', icon: 'tag', title: 'Transparent Pricing', text: 'Clear, upfront pricing with no surprises.'},
    ],
    services: {columns: 4},
    diagnostic: {
      title: '$99 Diagnostic Visit',
      highlight: 'Credited toward the repair',
      text: 'Expert diagnostic and troubleshooting for your appliance issues.',
    },
    reviewsIntro: 'Trusted by homeowners across the Bay Area for expert service and lasting results.',
    faq: {eyebrow: 'Common Questions', title: 'Frequently Asked', titleAccent: 'Questions'},
    cta: {text: 'Get expert, local service from the Easy Fix Appliance Team. Same-day appointments available.'},
    hero: {headlineWidth: 'standard', desktopPosition: 'standard', desktopFade: 'standard'},
  }),

  preview: {
    select: {title: 'title', slug: 'slug.current', media: 'hero.image'},
    prepare: ({title, slug, media}) => ({title, subtitle: slug ? `/ppc/${slug}` : 'No URL yet', media}),
  },
})
