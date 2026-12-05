// Content for the About page. Wanderly is a fictional company for this
// portfolio project — names, numbers and history below are dummy data.

export const companyStats = [
  { value: '2016', label: 'Founded in Bengaluru' },
  { value: '50k+', label: 'Happy travellers' },
  { value: '28', label: 'States covered' },
  { value: '300+', label: 'Local partners' },
]

export const companyValues = [
  {
    icon: 'compass',
    title: 'Local expertise',
    description:
      'Every itinerary is designed with guides who live there — so you see the real place, not just the postcard.',
  },
  {
    icon: 'rupee',
    title: 'Transparent pricing',
    description:
      'One clear per-person price in ₹ with GST shown upfront. No hidden charges, no surprise add-ons.',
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
] as const

export type ValueIcon = (typeof companyValues)[number]['icon']

export const milestones = [
  { year: '2016', title: 'A small idea', description: 'Started as weekend trips from Bengaluru to Coorg and Hampi.' },
  { year: '2018', title: '100 packages', description: 'Expanded across Kerala, Rajasthan and the Himalayas.' },
  { year: '2021', title: 'Safe Travel Promise', description: 'Introduced verified stays and 24×7 on-trip support.' },
  { year: '2024', title: '50,000 travellers', description: 'Crossed 50k happy travellers from every corner of India.' },
  { year: '2026', title: 'Online booking', description: 'Launched instant booking, secure payments and e-invoices.' },
]

export const teamMembers = [
  { name: 'Ananya Rao', role: 'Founder & CEO', bio: 'Former trekking guide who has crossed 40 Himalayan passes.' },
  { name: 'Rohit Mehra', role: 'Head of Operations', bio: 'Makes sure every hotel, cab and guide shows up on time.' },
  { name: 'Fatima Sheikh', role: 'Lead Travel Designer', bio: 'Crafts heritage trails across Rajasthan and Uttar Pradesh.' },
  { name: 'Arjun Nair', role: 'Customer Experience', bio: 'Leads our 24×7 support team from Kochi.' },
]
