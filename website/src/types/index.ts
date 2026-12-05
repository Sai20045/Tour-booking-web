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

export interface Destination {
  id: string
  slug: string
  name: string
  state: string // Indian state / union territory, e.g. "Rajasthan"
  country: string
  description: string
  imageUrl: string
  tourCount: number
}

export type Difficulty = 'Easy' | 'Moderate' | 'Challenging'

export interface TourPackage {
  id: string
  slug: string
  title: string
  destinationId: string
  destinationName: string
  imageUrl: string
  durationDays: number
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  maxGroupSize: number
  difficulty: Difficulty
  highlights: string[]
  isFeatured: boolean
}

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
