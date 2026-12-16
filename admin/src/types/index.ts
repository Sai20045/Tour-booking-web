import type { LucideIcon } from 'lucide-react'

// Shared TypeScript types for the admin dashboard.
// They mirror the backend's admin API responses (backend/src/routes/admin.ts).

export const tourCategories = ['Heritage', 'Adventure', 'Beach', 'Nature', 'Spiritual', 'Honeymoon', 'Family'] as const
export type TourCategory = (typeof tourCategories)[number]

export const tourStatuses = ['Published', 'Draft', 'Archived'] as const
export type TourStatus = (typeof tourStatuses)[number]

export const difficulties = ['Easy', 'Moderate', 'Challenging'] as const
export type Difficulty = (typeof difficulties)[number]

export const regions = ['North India', 'South India', 'West India', 'Himalayas', 'Islands'] as const
export type Region = (typeof regions)[number]

export const bookingStatuses = ['Pending', 'Confirmed', 'Completed', 'Cancelled'] as const
export type BookingStatus = (typeof bookingStatuses)[number]

export const paymentStatuses = ['Unpaid', 'Paid', 'Refunded'] as const
export type PaymentStatus = (typeof paymentStatuses)[number]

export interface AdminUser {
  id: string
  email: string
  name: string
}

// Row in the Tours table
export interface AdminTour {
  id: string
  slug: string
  title: string
  destinationName: string
  category: TourCategory
  imageUrl: string
  durationDays: number
  price: number // per person, in INR (₹)
  rating: number
  bookingsCount: number
  status: TourStatus
  isFeatured: boolean
}

export interface ItineraryDay {
  day: number
  title: string
  description: string
  meals?: string[]
  stay?: string
}

// Everything the tour form edits (POST/PUT /admin/tours)
export interface TourInput {
  slug: string
  title: string
  destinationId: string
  location: string
  category: TourCategory
  difficulty: Difficulty
  imageUrl: string
  durationDays: number
  price: number
  originalPrice: number | null
  rating: number
  reviewCount: number
  maxGroupSize: number
  highlights: string[]
  isFeatured: boolean
  status: TourStatus
  overview: string
  startCity: string
  endCity: string
  bestTime: string
  gallery: string[]
  itinerary: ItineraryDay[]
  inclusions: string[]
  exclusions: string[]
}

// GET /admin/tours/:id
export interface AdminTourDetails extends Omit<TourInput, 'originalPrice'> {
  id: string
  destinationName: string
  originalPrice?: number
  details: Pick<TourInput, 'overview' | 'startCity' | 'endCity' | 'bestTime' | 'gallery' | 'itinerary' | 'inclusions' | 'exclusions'>
}

export interface Destination {
  id: string
  slug: string
  name: string
  state: string
  country: string
  region: Region
  description: string
  imageUrl: string
  tourCount: number
}

export type DestinationInput = Omit<Destination, 'id' | 'tourCount'>

export interface Booking {
  id: string
  reference: string // e.g. "YT-24051"
  customerName: string
  customerEmail: string
  customerPhone: string
  tourId: string
  tourSlug: string
  tourTitle: string
  travelDate: string // "YYYY-MM-DD"
  travellers: number
  pricePerPerson: number
  subtotal: number
  gst: number
  amount: number // total incl. GST, in INR (₹)
  status: BookingStatus
  paymentStatus: PaymentStatus
  notes: string | null
  bookedOn: string // ISO timestamp
}

export interface BookingsResponse {
  bookings: Booking[]
  counts: Partial<Record<BookingStatus | 'All', number>>
}

export interface Customer {
  name: string
  email: string
  phone: string
  bookings: number
  totalSpent: number
  lastBookedOn: string
}

export interface MonthlyRevenue {
  month: string // "Jan", "Feb", ...
  year: number
  revenue: number // INR
  bookings: number
}

export interface TopTour {
  id: string
  title: string
  imageUrl: string
  price: number
  rating: number
  bookingsCount: number
}

export interface DashboardStats {
  revenueThisMonth: number
  revenueChange: number | null
  bookingsThisMonth: number
  bookingsChange: number | null
  totalCustomers: number
  newCustomersThisMonth: number
  pendingBookings: number
  totalBookings: number
  statusCounts: Record<BookingStatus, number>
  monthly: MonthlyRevenue[]
  topTours: TopTour[]
  recentBookings: Booking[]
}

export interface AdminNavItem {
  label: string
  to: string
  icon: LucideIcon
}

// ---------- Editable website text (GET /admin/content, PUT /admin/content/:key) ----------

export interface Stat {
  value: string
  label: string
}

export const valueIcons = ['compass', 'rupee', 'shield', 'leaf', 'heart', 'star', 'users', 'map'] as const
export type ValueIcon = (typeof valueIcons)[number]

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
    heroHighlight: string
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

export type SiteContentKey = keyof SiteContent
