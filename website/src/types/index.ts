// Shared TypeScript types for the customer website.
// In Phase 6 these will mirror the shapes returned by the backend API.

export interface NavItem {
  label: string
  to: string
}

export interface FooterLinkGroup {
  title: string
  links: NavItem[]
}

// ---------- Destinations ----------

export type Region = 'North India' | 'South India' | 'West India' | 'Himalayas' | 'Islands'

export interface Destination {
  id: string
  slug: string
  name: string
  state: string // Indian state / union territory, e.g. "Rajasthan"
  country: string
  region: Region
  description: string
  imageUrl: string
}

// ---------- Tour packages ----------

export type Difficulty = 'Easy' | 'Moderate' | 'Challenging'

export type TourCategory =
  | 'Heritage'
  | 'Adventure'
  | 'Beach'
  | 'Nature'
  | 'Spiritual'
  | 'Honeymoon'
  | 'Family'

export interface TourPackage {
  id: string
  slug: string
  title: string
  destinationId: string
  destinationName: string
  location: string // human-friendly route, e.g. "Alleppey & Munnar, Kerala"
  category: TourCategory
  imageUrl: string
  durationDays: number
  price: number // per person, in INR (₹)
  originalPrice?: number // shown struck-through when discounted
  rating: number
  reviewCount: number
  maxGroupSize: number
  difficulty: Difficulty
  highlights: string[]
  isFeatured: boolean
}

// ---------- Tour details (shown on /tours/:slug) ----------

export interface ItineraryDay {
  day: number
  title: string
  description: string
  meals?: string[] // e.g. ['Breakfast', 'Dinner']
  stay?: string // where you sleep that night
}

export interface TourDetails {
  overview: string
  startCity: string
  endCity: string
  bestTime: string
  gallery: string[] // image URLs, first one is the main photo
  itinerary: ItineraryDay[]
  inclusions: string[]
  exclusions: string[]
}

// ---------- Homepage content (used in later steps) ----------

export interface Testimonial {
  id: string
  name: string
  location: string
  avatarUrl: string
  rating: number
  comment: string
  tourTitle: string
}

export interface Offer {
  id: string
  title: string
  description: string
  discountPercent: number
  imageUrl: string
  validUntil: string
}
