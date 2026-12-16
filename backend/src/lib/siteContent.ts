import { z } from 'zod'

// Editable website text, stored in the SiteContent table as one JSON document
// per section. Each section has a schema (what the admin may save) and a
// default (used by the seed, and as a fallback if a row is missing).

const text = (max: number) => z.string().trim().min(1, 'Required').max(max)
const optionalText = (max: number) => z.string().trim().max(max)
const imageUrl = z.url({ protocol: /^https?$/, message: 'Must be a web address starting with https://' }).max(1000)
const stat = z.object({ value: text(20), label: text(60) })

export const VALUE_ICONS = ['compass', 'rupee', 'shield', 'leaf', 'heart', 'star', 'users', 'map'] as const

export const siteContentSchemas = {
  general: z.object({
    siteName: text(40),
    tagline: text(80),
    footerText: text(400),
    contact: z.object({
      address: text(200),
      phone: text(30),
      email: z.email('Enter a valid email').max(120),
    }),
  }),
  home: z
    .object({
      heroBadge: text(60),
      heroTitle: text(120),
      heroHighlight: optionalText(40), // word(s) in heroTitle shown in green italics
      heroSubtitle: text(400),
      heroImageUrl: imageUrl,
      heroImageAlt: text(200),
      stats: z.array(stat).max(4),
    })
    .refine((home) => !home.heroHighlight || home.heroTitle.includes(home.heroHighlight), {
      message: 'The highlighted words must appear in the headline exactly as written',
      path: ['heroHighlight'],
    }),
  about: z.object({
    headerTitle: text(120),
    headerSubtitle: text(300),
    headerImageUrl: imageUrl,
    storyTitle: text(120),
    storyParagraphs: z.array(text(1500)).min(1).max(6),
    storyPoints: z.array(text(120)).max(6),
    badgeValue: text(20),
    badgeLabel: text(40),
    stats: z.array(stat).max(4),
    values: z
      .array(z.object({ icon: z.enum(VALUE_ICONS), title: text(60), description: text(300) }))
      .max(8),
    milestones: z.array(z.object({ year: text(10), title: text(80), description: text(300) })).max(20),
    team: z.array(z.object({ name: text(80), role: text(80), bio: text(300) })).max(20),
    ctaTitle: text(120),
    ctaSubtitle: text(300),
  }),
}

export type SiteContentKey = keyof typeof siteContentSchemas
export const SITE_CONTENT_KEYS = Object.keys(siteContentSchemas) as SiteContentKey[]
export const isSiteContentKey = (key: string): key is SiteContentKey => key in siteContentSchemas

const unsplash = (id: string, width = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`

// Today's website text, so nothing changes visually when this is first seeded.
export const siteContentDefaults: { [K in SiteContentKey]: z.infer<(typeof siteContentSchemas)[K]> } = {
  general: {
    siteName: 'Your Trip',
    tagline: 'Every trip, your way',
    footerText:
      'Curated holidays across India — from Himalayan passes to Kerala backwaters. Travel slower, see more, and leave only footprints.',
    contact: {
      address: '2nd Floor, 45 Anna Salai, Teynampet, Chennai, Tamil Nadu 600018, India',
      phone: '+91 98765 43210',
      email: 'hello@yourtrip.test',
    },
  },
  home: {
    heroBadge: 'Every trip, your way',
    heroTitle: 'Explore the breathtaking beauty of India',
    heroHighlight: 'breathtaking',
    heroSubtitle:
      "From Himalayan meadows and Rajasthan's royal forts to Kerala's backwaters — handpicked tour packages with local guides, comfortable stays and transparent pricing in ₹.",
    heroImageUrl: unsplash('1598091383021-15ddea10925d'),
    heroImageAlt: 'Green Himalayan meadow in Kashmir with a grazing horse below snow-capped peaks',
    stats: [
      { value: '28', label: 'States covered' },
      { value: '50k+', label: 'Happy travellers' },
      { value: '4.8', label: 'Average rating' },
    ],
  },
  about: {
    headerTitle: 'Made in India, for travellers who love India',
    headerSubtitle:
      "We're a team of trekkers, historians and food lovers building the easiest way to explore our own country.",
    headerImageUrl: unsplash('1571536802807-30451e3955d8'),
    storyTitle: 'We believe the best trips start close to home',
    storyParagraphs: [
      'Your Trip began in 2016 with a simple frustration: planning a trip within India meant juggling dozens of agents, unclear prices and hotels that looked nothing like their photos.',
      'So we started doing it ourselves — visiting every stay, walking every route and working directly with local guides and homestay owners. Today we run hundreds of tours across 28 states, but every itinerary is still designed by someone who has been there.',
    ],
    storyPoints: [
      'Handpicked stays, tested by our own team',
      'Small groups with expert local guides',
      'Clear ₹ pricing with GST shown upfront',
    ],
    badgeValue: '10 yrs',
    badgeLabel: 'of crafting journeys',
    stats: [
      { value: '2016', label: 'Founded in Bengaluru' },
      { value: '50k+', label: 'Happy travellers' },
      { value: '28', label: 'States covered' },
      { value: '300+', label: 'Local partners' },
    ],
    values: [
      {
        icon: 'compass',
        title: 'Local expertise',
        description:
          'Every itinerary is designed with guides who live there — so you see the real place, not just the postcard.',
      },
      {
        icon: 'rupee',
        title: 'Transparent pricing',
        description: 'One clear per-person price in ₹ with GST shown upfront. No hidden charges, no surprise add-ons.',
      },
      {
        icon: 'shield',
        title: 'Safe & verified',
        description:
          'Verified hotels, licensed drivers and 24×7 on-trip support, so families and solo travellers feel at ease.',
      },
      {
        icon: 'leaf',
        title: 'Responsible travel',
        description:
          'Small groups, plastic-free trips and partnerships with community-run homestays that keep money local.',
      },
    ],
    milestones: [
      { year: '2016', title: 'A small idea', description: 'Started as weekend trips from Bengaluru to Coorg and Hampi.' },
      { year: '2018', title: '100 packages', description: 'Expanded across Kerala, Rajasthan and the Himalayas.' },
      { year: '2021', title: 'Safe Travel Promise', description: 'Introduced verified stays and 24×7 on-trip support.' },
      { year: '2024', title: '50,000 travellers', description: 'Crossed 50k happy travellers from every corner of India.' },
      { year: '2026', title: 'Online booking', description: 'Launched instant booking, secure payments and e-invoices.' },
    ],
    team: [
      { name: 'Ananya Rao', role: 'Founder & CEO', bio: 'Former trekking guide who has crossed 40 Himalayan passes.' },
      { name: 'Rohit Mehra', role: 'Head of Operations', bio: 'Makes sure every hotel, cab and guide shows up on time.' },
      { name: 'Fatima Sheikh', role: 'Lead Travel Designer', bio: 'Crafts heritage trails across Rajasthan and Uttar Pradesh.' },
      { name: 'Arjun Nair', role: 'Customer Experience', bio: 'Leads our 24×7 support team from Kochi.' },
    ],
    ctaTitle: 'Ready to explore India with us?',
    ctaSubtitle: 'Browse our handpicked tours or talk to a travel expert who will plan every detail for you.',
  },
}
