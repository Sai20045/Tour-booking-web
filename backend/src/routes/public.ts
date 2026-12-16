import { randomInt } from 'node:crypto'
import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { Prisma } from '../generated/prisma/client.ts'
import { HttpError, notFound } from '../lib/httpError.ts'
import { calculateBookingPrice } from '../lib/pricing.ts'
import { prisma } from '../lib/prisma.ts'
import { toDateOnly, toDestination, toTourDetails, toTourSummary } from '../lib/serializers.ts'
import { readAllSiteContent } from '../lib/siteContentStore.ts'
import { createBookingSchema } from '../lib/validation.ts'

// Read-only catalogue for the website, plus the booking request form.
// Only Published tours are ever visible here.

export const publicRouter = Router()

const published = { status: 'Published' } as const

// Editable website text (homepage hero, footer, About page...).
publicRouter.get('/content', async (_req, res) => {
  res.json(await readAllSiteContent())
})

publicRouter.get('/destinations', async (_req, res) => {
  const destinations = await prisma.destination.findMany({
    orderBy: { name: 'asc' },
    include: { _count: { select: { tours: { where: published } } } },
  })
  res.json(destinations.map((d) => ({ ...toDestination(d), tourCount: d._count.tours })))
})

publicRouter.get('/tours', async (_req, res) => {
  // The catalogue is small, so the website gets every published tour and filters in the browser.
  const tours = await prisma.tour.findMany({
    where: published,
    include: { destination: true },
    orderBy: { reviewCount: 'desc' },
  })
  res.json(tours.map(toTourSummary))
})

publicRouter.get('/tours/:slug', async (req, res) => {
  const tour = await prisma.tour.findFirst({
    where: { slug: req.params.slug, ...published },
    include: { destination: true },
  })
  if (!tour) throw notFound('Tour')

  // "You might also like": same category first, then same region, then best rated.
  const others = await prisma.tour.findMany({
    where: { ...published, id: { not: tour.id } },
    include: { destination: true },
  })
  const score = (other: (typeof others)[number]) =>
    (other.category === tour.category ? 2 : 0) + (other.destination.region === tour.destination.region ? 1 : 0)
  const similar = others.sort((a, b) => score(b) - score(a) || b.rating - a.rating).slice(0, 3)

  res.json({ ...toTourDetails(tour), similarTours: similar.map(toTourSummary) })
})

// ---------- Booking requests ----------

// Stops a script from flooding the bookings table.
const bookingLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Too many booking requests. Please try again in a few minutes.' },
})

// Today's date in India, as "YYYY-MM-DD"
const todayInIndia = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())

publicRouter.post('/bookings', bookingLimiter, async (req, res) => {
  const input = createBookingSchema.parse(req.body)

  const tour = await prisma.tour.findFirst({ where: { slug: input.tourSlug, ...published } })
  if (!tour) throw new HttpError(404, 'This tour is no longer available.')
  if (input.travelDate < todayInIndia()) {
    throw new HttpError(400, 'Please choose a departure date that is not in the past.')
  }
  if (input.travellers > tour.maxGroupSize) {
    throw new HttpError(400, `This tour takes at most ${tour.maxGroupSize} guests per booking.`)
  }

  // The price always comes from the database, never from the browser.
  const price = calculateBookingPrice(tour.price, input.travellers)

  // Random reference like "YT-483920"; retry on the rare clash.
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const booking = await prisma.booking.create({
        data: {
          reference: `YT-${randomInt(100000, 1000000)}`,
          customerName: input.customerName,
          customerEmail: input.customerEmail,
          customerPhone: input.customerPhone,
          notes: input.notes || null,
          tourId: tour.id,
          travelDate: new Date(`${input.travelDate}T00:00:00Z`),
          travellers: input.travellers,
          pricePerPerson: tour.price,
          subtotal: price.subtotal,
          gst: price.gst,
          totalAmount: price.total,
        },
      })
      res.status(201).json({
        reference: booking.reference,
        tourTitle: tour.title,
        travelDate: toDateOnly(booking.travelDate),
        travellers: booking.travellers,
        subtotal: booking.subtotal,
        gst: booking.gst,
        total: booking.totalAmount,
        status: booking.status,
      })
      return
    } catch (error) {
      const isClash = error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002'
      if (!isClash) throw error
    }
  }
  throw new HttpError(503, 'Could not create the booking. Please try again.')
})
