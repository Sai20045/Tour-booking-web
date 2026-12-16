import { Router } from 'express'
import type { Prisma } from '../generated/prisma/client.ts'
import { HttpError, notFound } from '../lib/httpError.ts'
import { prisma } from '../lib/prisma.ts'
import { toAdminBooking, toDestination, toTourDetails } from '../lib/serializers.ts'
import { isSiteContentKey } from '../lib/siteContent.ts'
import { readAllSiteContent, saveSiteContent } from '../lib/siteContentStore.ts'
import {
  BOOKING_STATUSES,
  destinationSchema,
  listQuerySchema,
  tourQuickUpdateSchema,
  tourSchema,
  updateBookingSchema,
} from '../lib/validation.ts'
import { requireAdmin } from '../middleware/requireAdmin.ts'

// Everything under /api/v1/admin needs a signed-in admin.
export const adminRouter = Router()
adminRouter.use(requireAdmin)

// ---------- Dashboard ----------

// "2026-12" for a date, in Indian time
const monthKey = (date: Date) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit' })
    .format(date)
    .slice(0, 7)

const percentChange = (current: number, previous: number) =>
  previous === 0 ? null : Math.round(((current - previous) / previous) * 1000) / 10

adminRouter.get('/stats', async (_req, res) => {
  // Fine for thousands of bookings; switch to SQL GROUP BY if this grows large.
  const bookings = await prisma.booking.findMany({
    select: { customerEmail: true, totalAmount: true, status: true, createdAt: true, tourId: true },
    orderBy: { createdAt: 'asc' },
  })

  // Last 12 months, oldest first
  const now = new Date()
  const months: { key: string; month: string; year: number }[] = []
  for (let i = 11; i >= 0; i--) {
    const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 15))
    months.push({
      key: monthKey(date),
      month: date.toLocaleString('en-IN', { month: 'short', timeZone: 'UTC' }),
      year: date.getUTCFullYear(),
    })
  }
  const byMonth = new Map(months.map((m) => [m.key, { revenue: 0, bookings: 0 }]))
  const firstBookingMonth = new Map<string, string>() // customer email -> month of first booking
  const statusCounts = Object.fromEntries(BOOKING_STATUSES.map((s) => [s, 0])) as Record<string, number>

  for (const booking of bookings) {
    const key = monthKey(booking.createdAt)
    statusCounts[booking.status] += 1
    if (!firstBookingMonth.has(booking.customerEmail)) firstBookingMonth.set(booking.customerEmail, key)
    const bucket = byMonth.get(key)
    if (bucket) {
      bucket.bookings += 1
      // Cancelled bookings don't count as revenue.
      if (booking.status !== 'Cancelled') bucket.revenue += booking.totalAmount
    }
  }

  const monthly = months.map((m) => ({ month: m.month, year: m.year, ...byMonth.get(m.key)! }))
  const thisMonth = monthly[11]
  const lastMonth = monthly[10]
  const thisKey = months[11].key
  const newCustomers = [...firstBookingMonth.values()].filter((key) => key === thisKey).length

  // Best sellers by number of (non-cancelled) bookings
  const topGroups = await prisma.booking.groupBy({
    by: ['tourId'],
    where: { status: { not: 'Cancelled' } },
    _count: { _all: true },
    orderBy: { _count: { tourId: 'desc' } },
    take: 5,
  })
  const topTourRows = await prisma.tour.findMany({ where: { id: { in: topGroups.map((g) => g.tourId) } } })
  const topTours = topGroups.flatMap((group) => {
    const tour = topTourRows.find((t) => t.id === group.tourId)
    return tour
      ? [{ id: tour.id, title: tour.title, imageUrl: tour.imageUrl, price: tour.price, rating: tour.rating, bookingsCount: group._count._all }]
      : []
  })

  const recent = await prisma.booking.findMany({
    orderBy: { createdAt: 'desc' },
    take: 6,
    include: { tour: { select: { id: true, title: true, slug: true } } },
  })

  res.json({
    revenueThisMonth: thisMonth.revenue,
    revenueChange: percentChange(thisMonth.revenue, lastMonth.revenue),
    bookingsThisMonth: thisMonth.bookings,
    bookingsChange: percentChange(thisMonth.bookings, lastMonth.bookings),
    totalCustomers: firstBookingMonth.size,
    newCustomersThisMonth: newCustomers,
    pendingBookings: statusCounts.Pending,
    totalBookings: bookings.length,
    statusCounts,
    monthly,
    topTours,
    recentBookings: recent.map(toAdminBooking),
  })
})

// ---------- Bookings ----------

adminRouter.get('/bookings', async (req, res) => {
  const { q, status } = listQuerySchema.parse(req.query)
  const where: Prisma.BookingWhereInput = {}
  if (status && (BOOKING_STATUSES as readonly string[]).includes(status)) {
    where.status = status as (typeof BOOKING_STATUSES)[number]
  }
  if (q) {
    where.OR = [
      { reference: { contains: q, mode: 'insensitive' } },
      { customerName: { contains: q, mode: 'insensitive' } },
      { customerEmail: { contains: q, mode: 'insensitive' } },
      { customerPhone: { contains: q.replace(/[\s-]/g, '') } },
      { tour: { title: { contains: q, mode: 'insensitive' } } },
    ]
  }
  const [bookings, grouped] = await Promise.all([
    prisma.booking.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: { tour: { select: { id: true, title: true, slug: true } } },
      take: 500,
    }),
    prisma.booking.groupBy({ by: ['status'], _count: { _all: true } }),
  ])
  const counts: Record<string, number> = { All: 0 }
  for (const group of grouped) {
    counts[group.status] = group._count._all
    counts.All += group._count._all
  }
  res.json({ bookings: bookings.map(toAdminBooking), counts })
})

adminRouter.patch('/bookings/:id', async (req, res) => {
  const data = updateBookingSchema.parse(req.body)
  const booking = await prisma.booking.update({
    where: { id: req.params.id },
    data,
    include: { tour: { select: { id: true, title: true, slug: true } } },
  })
  res.json(toAdminBooking(booking))
})

// ---------- Customers (everyone who has booked, grouped by email) ----------

adminRouter.get('/customers', async (_req, res) => {
  const bookings = await prisma.booking.findMany({
    orderBy: { createdAt: 'desc' },
    select: { customerName: true, customerEmail: true, customerPhone: true, totalAmount: true, status: true, createdAt: true },
  })
  const customers = new Map<
    string,
    { name: string; email: string; phone: string; bookings: number; totalSpent: number; lastBookedOn: string }
  >()
  for (const b of bookings) {
    const existing = customers.get(b.customerEmail)
    const spent = b.status === 'Cancelled' ? 0 : b.totalAmount
    if (existing) {
      existing.bookings += 1
      existing.totalSpent += spent
    } else {
      // Newest booking first, so the latest name/phone wins.
      customers.set(b.customerEmail, {
        name: b.customerName,
        email: b.customerEmail,
        phone: b.customerPhone,
        bookings: 1,
        totalSpent: spent,
        lastBookedOn: b.createdAt.toISOString(),
      })
    }
  }
  res.json([...customers.values()])
})

// ---------- Tours ----------

adminRouter.get('/tours', async (_req, res) => {
  const tours = await prisma.tour.findMany({
    orderBy: { createdAt: 'asc' },
    include: { destination: true, _count: { select: { bookings: true } } },
  })
  res.json(
    tours.map((tour) => ({
      id: tour.id,
      slug: tour.slug,
      title: tour.title,
      destinationName: tour.destination.name,
      category: tour.category,
      imageUrl: tour.imageUrl,
      durationDays: tour.durationDays,
      price: tour.price,
      rating: tour.rating,
      bookingsCount: tour._count.bookings,
      status: tour.status,
      isFeatured: tour.isFeatured,
    })),
  )
})

adminRouter.get('/tours/:id', async (req, res) => {
  const tour = await prisma.tour.findUnique({ where: { id: req.params.id }, include: { destination: true } })
  if (!tour) throw notFound('Tour')
  res.json({ ...toTourDetails(tour), status: tour.status })
})

const tourData = (input: ReturnType<typeof tourSchema.parse>) => {
  const { destinationId, ...rest } = input
  return { ...rest, originalPrice: rest.originalPrice ?? null, destination: { connect: { id: destinationId } } }
}

adminRouter.post('/tours', async (req, res) => {
  const tour = await prisma.tour.create({ data: tourData(tourSchema.parse(req.body)) })
  res.status(201).json({ id: tour.id })
})

adminRouter.put('/tours/:id', async (req, res) => {
  const tour = await prisma.tour.update({ where: { id: req.params.id }, data: tourData(tourSchema.parse(req.body)) })
  res.json({ id: tour.id })
})

adminRouter.patch('/tours/:id', async (req, res) => {
  const tour = await prisma.tour.update({ where: { id: req.params.id }, data: tourQuickUpdateSchema.parse(req.body) })
  res.json({ id: tour.id, status: tour.status, isFeatured: tour.isFeatured })
})

// Tours with bookings can't be deleted (that would lose booking history): archive them instead.
adminRouter.delete('/tours/:id', async (req, res) => {
  const count = await prisma.booking.count({ where: { tourId: req.params.id } })
  if (count > 0) throw new HttpError(409, `This tour has ${count} booking(s). Archive it instead of deleting.`)
  await prisma.tour.delete({ where: { id: req.params.id } })
  res.status(204).end()
})

// ---------- Website text ----------

adminRouter.get('/content', async (_req, res) => {
  res.json(await readAllSiteContent())
})

adminRouter.put('/content/:key', async (req, res) => {
  const { key } = req.params
  if (!isSiteContentKey(key)) throw notFound('Content section')
  res.json(await saveSiteContent(key, req.body))
})

// ---------- Destinations ----------

adminRouter.get('/destinations', async (_req, res) => {
  const destinations = await prisma.destination.findMany({
    orderBy: { name: 'asc' },
    include: { _count: { select: { tours: true } } },
  })
  res.json(destinations.map((d) => ({ ...toDestination(d), tourCount: d._count.tours })))
})

adminRouter.post('/destinations', async (req, res) => {
  const destination = await prisma.destination.create({ data: destinationSchema.parse(req.body) })
  res.status(201).json(toDestination(destination))
})

adminRouter.put('/destinations/:id', async (req, res) => {
  const destination = await prisma.destination.update({
    where: { id: req.params.id },
    data: destinationSchema.parse(req.body),
  })
  res.json(toDestination(destination))
})

adminRouter.delete('/destinations/:id', async (req, res) => {
  const count = await prisma.tour.count({ where: { destinationId: req.params.id } })
  if (count > 0) throw new HttpError(409, `${count} tour(s) use this destination. Move or delete them first.`)
  await prisma.destination.delete({ where: { id: req.params.id } })
  res.status(204).end()
})
