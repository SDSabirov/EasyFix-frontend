import {defineArrayMember, defineField, defineType} from 'sanity'
import {siteUrl} from '../project'

// One Google Ads landing page at /ppc/<slug>, on the brand landing page template
// (app/components/Lp/BrandLandingPage.vue in the website). Everything the template shows
// is here; the header, phone number and live Google rating are shared by all pages.

// Line icons the template can draw (app/components/Lp/Icon.vue).
const ICONS = [
  {title: 'Lightning bolt', value: 'bolt'},
  {title: 'Check mark in a circle', value: 'checkCircle'},
  {title: 'Award ribbon', value: 'award'},
  {title: 'Map pin', value: 'pin'},
  {title: 'People', value: 'users'},
  {title: 'Technician', value: 'technician'},
  {title: 'Shield', value: 'shield'},
  {title: 'Calendar', value: 'calendar'},
  {title: 'Clock', value: 'clock'},
  {title: 'Price tag', value: 'tag'},
  {title: 'Wrench', value: 'tools'},
  {title: 'Van', value: 'truck'},
  {title: 'Phone', value: 'phone'},
]

// Appliance icons for the service cards.
const APPLIANCE_ICONS = [
  {title: 'Refrigerator', value: 'refrigerator'},
  {title: 'Freezer (snowflake)', value: 'freezer'},
  {title: 'Wine', value: 'wine'},
  {title: 'Ice maker', value: 'icemaker'},
  {title: 'Range', value: 'range'},
  {title: 'Oven', value: 'oven'},
  {title: 'Cooktop', value: 'cooktop'},
  {title: 'Range hood', value: 'hood'},
  {title: 'Dishwasher', value: 'dishwasher'},
  {title: 'Washer', value: 'washer'},
  {title: 'Dryer', value: 'dryer'},
  {title: 'Coffee', value: 'coffee'},
]

// Appliance types the booking system and Google Tag Manager receive with a lead.
const APPLIANCE_TYPES = [
  'Refrigerator', 'Freezer', 'Wine Cooler', 'Ice Maker', 'Range', 'Oven', 'Cooktop',
  'Hood', 'Dishwasher', 'Washer', 'Dryer', 'Coffee System', 'Microwave', 'Other',
]

// URLs that already belong to other pages under /ppc/.
const RESERVED_SLUGS = ['general', 'high-end', 'subzero', 'monogram-repair']

const iconItem = (name: string, icons = ICONS) =>
  defineArrayMember({
    type: 'object',
    name,
    fields: [
      defineField({name: 'icon', title: 'Icon', type: 'string', options: {list: icons}, validation: (r) => r.required()}),
      defineField({name: 'label', title: 'Label', type: 'string', validation: (r) => r.required()}),
    ],
    preview: {select: {title: 'label', subtitle: 'icon'}},
  })

export const ppcPage = defineType({
  name: 'ppcPage',
  title: 'PPC landing page',
  type: 'document',
  groups: [
    {name: 'page', title: 'Page & SEO', default: true},
    {name: 'hero', title: 'Hero & form'},
    {name: 'trust', title: '$99 & Why us'},
    {name: 'services', title: 'Service cards'},
    {name: 'faq', title: 'FAQ'},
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

    // ---------- Hero & form ----------
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      group: 'hero',
      description: 'White text over the photo, on a dark gradient.',
      fields: [
        defineField({name: 'eyebrow', title: 'Small line above the headline', type: 'string', validation: (r) => r.required()}),
        defineField({
          name: 'title',
          title: 'Headline',
          type: 'string',
          description: 'The last two words always stay together on one line.',
          validation: (r) => r.required(),
        }),
        defineField({name: 'text', title: 'Text', type: 'text', rows: 2, validation: (r) => r.required()}),
        defineField({
          name: 'image',
          title: 'Photo',
          type: 'image',
          description:
            'Best: a wide kitchen photo, at least 1920×1080, with the appliance in the middle. An upright picture of one appliance also works: desktops show it whole between the text and the form. Set the hotspot on the appliance.',
          options: {hotspot: true},
          validation: (r) => r.required(),
        }),
        defineField({
          name: 'overlay',
          title: 'Darkening',
          type: 'string',
          description: 'Use "Light" for darker photos and "Strong" for bright ones, so the white text stays readable.',
          options: {
            list: [
              {title: 'Light', value: 'light'},
              {title: 'Standard', value: 'standard'},
              {title: 'Strong', value: 'strong'},
            ],
            layout: 'radio',
          },
          initialValue: 'standard',
        }),
        defineField({
          name: 'features',
          title: 'Feature points',
          type: 'array',
          description: 'Up to three short points with an icon, under the text.',
          validation: (r) => r.max(3),
          of: [iconItem('heroFeature')],
        }),
        defineField({
          name: 'logos',
          title: 'Brand logos',
          type: 'array',
          description: 'Shown under the feature points, separated by thin lines.',
          validation: (r) => r.max(4),
          of: [
            defineArrayMember({
              type: 'object',
              name: 'brandLogo',
              fields: [
                defineField({name: 'image', title: 'Logo', type: 'image', description: 'PNG or WebP, ideally with a transparent background.', validation: (r) => r.required()}),
                defineField({name: 'alt', title: 'Brand name', type: 'string', validation: (r) => r.required()}),
                defineField({
                  name: 'style',
                  title: 'Show as',
                  type: 'string',
                  options: {
                    list: [
                      {title: 'As uploaded (logos with their own background)', value: 'original'},
                      {title: 'White (dark logos on a transparent background)', value: 'white'},
                      {title: 'On a small light panel', value: 'light'},
                    ],
                  },
                  initialValue: 'original',
                }),
              ],
              preview: {select: {title: 'alt', media: 'image'}},
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'form',
      title: 'Form',
      type: 'object',
      group: 'hero',
      description: 'The fields themselves (name, email, phone, appliance) are fixed; the appliance list comes from the service cards.',
      fields: [
        defineField({name: 'title', title: 'Heading', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'subtitle', title: 'Line under the heading', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'button', title: 'Button label', type: 'string', validation: (r) => r.required()}),
      ],
    }),

    // ---------- $99 & Why us ----------
    defineField({
      name: 'diagnostic',
      title: 'Diagnostic card',
      type: 'object',
      group: 'trust',
      description: 'The card overlapping the bottom of the hero.',
      fields: [
        defineField({
          name: 'title',
          title: 'Headline',
          type: 'string',
          description: 'A price at the start ("$99 Diagnostic") is shown in the accent colour.',
          validation: (r) => r.required(),
        }),
        defineField({name: 'text', title: 'Text', type: 'text', rows: 2, validation: (r) => r.required()}),
        defineField({
          name: 'button',
          title: 'Button label',
          type: 'string',
          description: 'The button scrolls to the form.',
          initialValue: 'Schedule My Repair',
        }),
      ],
    }),
    defineField({
      name: 'whyUs',
      title: 'Why choose us',
      type: 'object',
      group: 'trust',
      fields: [
        defineField({name: 'title', title: 'Headline', type: 'string', validation: (r) => r.required()}),
        defineField({
          name: 'items',
          title: 'Points',
          type: 'array',
          validation: (r) => r.required().length(4),
          of: [iconItem('whyUsItem')],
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
          options: {list: [{title: '4', value: 4}, {title: '3', value: 3}], layout: 'radio'},
          initialValue: 4,
        }),
        defineField({
          name: 'items',
          title: 'Cards',
          type: 'array',
          description: 'Each card is also an option of the form\'s "Appliance Type" list.',
          validation: (r) => r.required().min(1),
          of: [
            defineArrayMember({
              type: 'object',
              name: 'serviceCard',
              fields: [
                defineField({name: 'label', title: 'Label', type: 'string', description: 'e.g. "Wolf Ranges"', validation: (r) => r.required()}),
                defineField({name: 'icon', title: 'Icon', type: 'string', options: {list: APPLIANCE_ICONS}, validation: (r) => r.required()}),
                defineField({
                  name: 'image',
                  title: 'Picture',
                  type: 'image',
                  description: 'A photo (4:3, at least 800×600), or a product shot on a transparent background (tick the box below).',
                  options: {hotspot: true},
                }),
                defineField({
                  name: 'cutout',
                  title: 'Product shot on a transparent background',
                  type: 'boolean',
                  description: 'Shows the whole product on a dark panel instead of filling the card.',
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
              ],
              preview: {select: {title: 'label', subtitle: 'type', media: 'image'}},
            }),
          ],
        }),
      ],
    }),

    // ---------- FAQ ----------
    defineField({
      name: 'faq',
      title: 'FAQ',
      type: 'object',
      group: 'faq',
      fields: [
        defineField({name: 'title', title: 'Headline', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'intro', title: 'Intro line', type: 'string'}),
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
        defineField({name: 'button', title: 'Button label', type: 'string', validation: (r) => r.required()}),
        defineField({
          name: 'image',
          title: 'Background picture (optional)',
          type: 'image',
          description: 'Shown faintly behind the band. Without one, the band shows a drawing of hills.',
          options: {hotspot: true},
        }),
      ],
    }),
  ],

  // Starting content of a new page: the shared copy every brand page uses.
  initialValue: () => ({
    hero: {
      eyebrow: 'Certified Appliance Repair',
      overlay: 'standard',
      features: [
        {_type: 'heroFeature', icon: 'bolt', label: 'Same-Day Service'},
        {_type: 'heroFeature', icon: 'checkCircle', label: 'Factory-Trained Technicians'},
        {_type: 'heroFeature', icon: 'award', label: 'Repair Warranty'},
      ],
    },
    form: {title: 'Schedule Your Repair', button: 'Book My Appointment'},
    diagnostic: {title: '$99 Diagnostic', button: 'Schedule My Repair'},
    whyUs: {
      title: 'Why Choose Easy Fix',
      items: [
        {_type: 'whyUsItem', icon: 'pin', label: 'Locally Owned & Operated'},
        {_type: 'whyUsItem', icon: 'users', label: 'Experienced Technicians'},
        {_type: 'whyUsItem', icon: 'shield', label: 'Warranty on Repairs'},
        {_type: 'whyUsItem', icon: 'calendar', label: 'Flexible Scheduling'},
      ],
    },
    services: {columns: 4},
    faq: {title: 'Frequently Asked Questions'},
    cta: {
      text: 'Schedule your service today and get your appliance back to peak performance.',
      button: 'Book My Appointment',
    },
  }),

  preview: {
    select: {title: 'title', slug: 'slug.current', media: 'hero.image'},
    prepare: ({title, slug, media}) => ({title, subtitle: slug ? `/ppc/${slug}` : 'No URL yet', media}),
  },
})
