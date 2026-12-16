import { z } from 'zod'

// Allowed values, shared by validation and the API responses.
export const REGIONS = ['North India', 'South India', 'West India', 'Himalayas', 'Islands'] as const
export const CATEGORIES = ['Heritage', 'Adventure', 'Beach', 'Nature', 'Spiritual', 'Honeymoon', 'Family'] as const
export const DIFFICULTIES = ['Easy', 'Moderate', 'Challenging'] as const
export const TOUR_STATUSES = ['Published', 'Draft', 'Archived'] as const
export const BOOKING_STATUSES = ['Pending', 'Confirmed', 'Completed', 'Cancelled'] as const
export const PAYMENT_STATUSES = ['Unpaid', 'Paid', 'Refunded'] as const

const trimmed = (max: number) => z.string().trim().min(1, 'Required').max(max)
const slug = z
  .string()
  .trim()
  .min(2)
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and hyphens only')
const httpsUrl = z.url({ protocol: /^https?$/, message: 'Must be a web address starting with https://' }).max(1000)
const textList = (maxItems: number) => z.array(trimmed(300)).max(maxItems)

// "YYYY-MM-DD" that is a real calendar date
const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Use the format YYYY-MM-DD')
  .refine((value) => !Number.isNaN(Date.parse(`${value}T00:00:00Z`)), 'Not a valid date')

// ---------- Auth ----------

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email('Enter a valid email')),
  password: z.string().min(1, 'Enter your password').max(200),
})

// ---------- Public booking request (from the website checkout) ----------

export const createBookingSchema = z.object({
  tourSlug: slug,
  travelDate: isoDate,
  travellers: z.coerce.number().int().min(1).max(50),
  customerName: trimmed(100),
  customerEmail: z.string().trim().toLowerCase().pipe(z.email('Enter a valid email')),
  // Indian mobile: optional +91 / 0, then 10 digits starting 6–9. Spaces and hyphens allowed.
  customerPhone: z
    .string()
    .trim()
    .transform((value) => value.replace(/[\s-]/g, ''))
    .pipe(z.string().regex(/^(?:\+91|0)?[6-9]\d{9}$/, 'Enter a valid Indian mobile number')),
  notes: z.string().trim().max(1000).optional(),
})

// ---------- Admin: bookings ----------

export const updateBookingSchema = z
  .object({
    status: z.enum(BOOKING_STATUSES).optional(),
    paymentStatus: z.enum(PAYMENT_STATUSES).optional(),
  })
  .refine((value) => value.status || value.paymentStatus, 'Nothing to update')

// ---------- Admin: destinations ----------

export const destinationSchema = z.object({
  slug,
  name: trimmed(80),
  state: trimmed(80),
  country: trimmed(80).default('India'),
  region: z.enum(REGIONS),
  description: trimmed(1000),
  imageUrl: httpsUrl,
})

// ---------- Admin: tours ----------

const itineraryDay = z.object({
  day: z.number().int().min(1),
  title: trimmed(150),
  description: trimmed(2000),
  meals: z.array(trimmed(40)).max(3).optional(),
  stay: z.string().trim().max(150).optional(),
})

export const tourSchema = z
  .object({
    slug,
    title: trimmed(150),
    destinationId: z.string().min(1, 'Choose a destination'),
    location: trimmed(150),
    category: z.enum(CATEGORIES),
    difficulty: z.enum(DIFFICULTIES),
    imageUrl: httpsUrl,
    durationDays: z.number().int().min(1).max(60),
    price: z.number().int().min(1).max(10_000_000),
    originalPrice: z.number().int().min(1).max(10_000_000).nullable().optional(),
    rating: z.number().min(0).max(5).default(0),
    reviewCount: z.number().int().min(0).default(0),
    maxGroupSize: z.number().int().min(1).max(200),
    highlights: textList(20),
    isFeatured: z.boolean().default(false),
    status: z.enum(TOUR_STATUSES).default('Draft'),
    overview: trimmed(3000),
    startCity: trimmed(80),
    endCity: trimmed(80),
    bestTime: trimmed(80),
    gallery: z.array(httpsUrl).max(12),
    itinerary: z.array(itineraryDay).max(60),
    inclusions: textList(30),
    exclusions: textList(30),
  })
  .refine((tour) => tour.originalPrice == null || tour.originalPrice > tour.price, {
    message: 'Original price must be higher than the price (or left empty)',
    path: ['originalPrice'],
  })

// Quick edits from the tours table (publish/unpublish, feature)
export const tourQuickUpdateSchema = z
  .object({
    status: z.enum(TOUR_STATUSES).optional(),
    isFeatured: z.boolean().optional(),
  })
  .refine((value) => value.status !== undefined || value.isFeatured !== undefined, 'Nothing to update')

export const listQuerySchema = z.object({
  q: z.string().trim().max(100).optional(),
  status: z.string().optional(),
})
