// Fills the database with the starting content: destinations, tours, demo
// bookings, website text and the first admin account. Safe to run more than
// once: existing records are kept as they are (only the admin password is
// updated, from ADMIN_PASSWORD in .env, if it is set).
// Run with: npm run db:seed

import 'dotenv/config'
import { readFileSync } from 'node:fs'
import { PrismaPg } from '@prisma/adapter-pg'
import bcrypt from 'bcryptjs'
import { PrismaClient, type BookingStatus, type PaymentStatus, type Prisma, type TourStatus } from '../src/generated/prisma/client.ts'
import { calculateBookingPrice } from '../src/lib/pricing.ts'
import { SITE_CONTENT_KEYS, siteContentDefaults } from '../src/lib/siteContent.ts'

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) })

const readJson = <T>(file: string): T =>
  JSON.parse(readFileSync(new URL(`./seed-data/${file}`, import.meta.url), 'utf8')) as T

interface DestinationSeed {
  slug: string
  name: string
  state: string
  country: string
  region: string
  description: string
  imageUrl: string
}

interface TourSeed extends Omit<Prisma.TourCreateInput, 'destination' | 'status'> {
  destinationSlug: string
  status: TourStatus
}

interface BookingSeed {
  reference: string
  tourSlug: string
  customerName: string
  customerEmail: string
  customerPhone: string
  travelDate: string
  travellers: number
  status: BookingStatus
  paymentStatus: PaymentStatus
  bookedOn: string
}

async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  const password = process.env.ADMIN_PASSWORD
  const name = process.env.ADMIN_NAME?.trim() || 'Admin'

  if (!email) throw new Error('ADMIN_EMAIL is missing from backend/.env')

  const existing = await prisma.admin.findUnique({ where: { email } })
  if (!password) {
    // Password already removed from .env after a previous seed: keep the stored hash.
    if (existing) return console.log(`Admin ${email}: kept (no ADMIN_PASSWORD in .env)`)
    throw new Error('ADMIN_PASSWORD is missing from backend/.env, so the first admin cannot be created')
  }
  if (password.length < 8) throw new Error('ADMIN_PASSWORD must be at least 8 characters')

  // Cost 12: slow enough to resist guessing, fast enough for a login request.
  const passwordHash = await bcrypt.hash(password, 12)
  await prisma.admin.upsert({
    where: { email },
    update: { passwordHash, name },
    create: { email, name, passwordHash },
  })
  console.log(`Admin ${email}: ${existing ? 'password updated' : 'created'}`)
}

// Only adds what is missing: re-seeding never overwrites edits made in the admin.
async function seedCatalogue() {
  const destinations = readJson<DestinationSeed[]>('destinations.json')
  for (const destination of destinations) {
    await prisma.destination.upsert({ where: { slug: destination.slug }, update: {}, create: destination })
  }

  const tours = readJson<TourSeed[]>('tours.json')
  for (const { destinationSlug, ...tour } of tours) {
    const data = { ...tour, destination: { connect: { slug: destinationSlug } } }
    await prisma.tour.upsert({ where: { slug: tour.slug }, update: {}, create: data })
  }
  console.log(`Catalogue: ${destinations.length} destinations, ${tours.length} tours`)
}

async function seedDemoBookings() {
  const bookings = readJson<BookingSeed[]>('bookings.json')
  for (const { tourSlug, bookedOn, travelDate, ...booking } of bookings) {
    const tour = await prisma.tour.findUniqueOrThrow({ where: { slug: tourSlug } })
    const price = calculateBookingPrice(tour.price, booking.travellers)
    const data = {
      ...booking,
      travelDate: new Date(`${travelDate}T00:00:00Z`),
      createdAt: new Date(`${bookedOn}T10:00:00Z`),
      pricePerPerson: tour.price,
      subtotal: price.subtotal,
      gst: price.gst,
      totalAmount: price.total,
      tour: { connect: { id: tour.id } },
    }
    await prisma.booking.upsert({ where: { reference: booking.reference }, update: {}, create: data })
  }
  console.log(`Demo bookings: ${bookings.length}`)
}

// Website text: only created if missing, so re-seeding never overwrites edits made in the admin.
async function seedSiteContent() {
  let created = 0
  for (const key of SITE_CONTENT_KEYS) {
    const exists = await prisma.siteContent.findUnique({ where: { key } })
    if (exists) continue
    await prisma.siteContent.create({ data: { key, data: siteContentDefaults[key] as Prisma.InputJsonValue } })
    created += 1
  }
  console.log(`Site content: ${created} section(s) created, ${SITE_CONTENT_KEYS.length - created} kept`)
}

try {
  await seedAdmin()
  await seedCatalogue()
  await seedDemoBookings()
  await seedSiteContent()
} finally {
  await prisma.$disconnect()
}
