// Shared TypeScript types for the customer website.
// They mirror the shapes returned by the backend API (backend/src/lib/serializers.ts).

export interface NavItem {
  label: string
  to: string
}

export interface FooterLinkGroup {
  title: string
  links: NavItem[]
}

// ---------- Destinations ----------

export const regions = ['North India', 'South India', 'West India', 'Himalayas', 'Islands'] as const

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
  tourCount: number // published tours in this destination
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

// GET /tours/:slug
export interface TourWithDetails extends TourPackage {
  details: TourDetails
  similarTours: TourPackage[]
}

// ---------- Booking requests ----------

export interface BookingRequest {
  tourSlug: string
  travelDate: string // "YYYY-MM-DD"
  travellers: number
  customerName: string
  customerEmail: string
  customerPhone: string
  notes?: string
}

export interface BookingConfirmation {
  reference: string
  tourTitle: string
  travelDate: string
  travellers: number
  subtotal: number
  gst: number
  total: number
  status: string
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

// ---------- Editable website text (GET /content, edited in the admin) ----------

export interface Stat {
  value: string
  label: string
}

export type ValueIcon = 'compass' | 'rupee' | 'shield' | 'leaf' | 'heart' | 'star' | 'users' | 'map'

export interface SiteContent {
  general: {
    siteName: string
    tagline: string
    footerText: string
    contact: { address: string; phone: string; email: string }
  }
  home: {
    heroBadge: string
    heroTitle: string
    heroHighlight: string // part of heroTitle shown in green italics
    heroSubtitle: string
    heroImageUrl: string
    heroImageAlt: string
    stats: Stat[]
  }
  about: {
    headerTitle: string
    headerSubtitle: string
    headerImageUrl: string
    storyTitle: string
    storyParagraphs: string[]
    storyPoints: string[]
    badgeValue: string
    badgeLabel: string
    stats: Stat[]
    values: { icon: ValueIcon; title: string; description: string }[]
    milestones: { year: string; title: string; description: string }[]
    team: { name: string; role: string; bio: string }[]
    ctaTitle: string
    ctaSubtitle: string
  }
}
