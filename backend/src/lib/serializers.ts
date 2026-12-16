import type { Booking, Destination, Tour } from '../generated/prisma/client.ts'

// Shapes the API sends to the front ends. Keeping them here means a database
// column can change without breaking the website.

type TourWithDestination = Tour & { destination: Destination }

// Card-level info, used for lists (matches the website's TourPackage type)
export function toTourSummary(tour: TourWithDestination) {
  return {
    id: tour.id,
    slug: tour.slug,
    title: tour.title,
    destinationId: tour.destinationId,
    destinationName: tour.destination.name,
    location: tour.location,
    category: tour.category,
    imageUrl: tour.imageUrl,
    durationDays: tour.durationDays,
    price: tour.price,
    originalPrice: tour.originalPrice ?? undefined,
    rating: tour.rating,
    reviewCount: tour.reviewCount,
    maxGroupSize: tour.maxGroupSize,
    difficulty: tour.difficulty,
    highlights: tour.highlights,
    isFeatured: tour.isFeatured,
  }
}

// Everything the tour page needs
export function toTourDetails(tour: TourWithDestination) {
  return {
    ...toTourSummary(tour),
    details: {
      overview: tour.overview,
      startCity: tour.startCity,
      endCity: tour.endCity,
      bestTime: tour.bestTime,
      gallery: tour.gallery,
      itinerary: tour.itinerary,
      inclusions: tour.inclusions,
      exclusions: tour.exclusions,
    },
  }
}

export function toDestination(destination: Destination) {
  return {
    id: destination.id,
    slug: destination.slug,
    name: destination.name,
    state: destination.state,
    country: destination.country,
    region: destination.region,
    description: destination.description,
    imageUrl: destination.imageUrl,
  }
}

// Dates as "YYYY-MM-DD" (travelDate is a calendar date with no time zone)
export const toDateOnly = (date: Date) => date.toISOString().slice(0, 10)

export function toAdminBooking(booking: Booking & { tour: Pick<Tour, 'id' | 'title' | 'slug'> }) {
  return {
    id: booking.id,
    reference: booking.reference,
    customerName: booking.customerName,
    customerEmail: booking.customerEmail,
    customerPhone: booking.customerPhone,
    tourId: booking.tour.id,
    tourSlug: booking.tour.slug,
    tourTitle: booking.tour.title,
    travelDate: toDateOnly(booking.travelDate),
    travellers: booking.travellers,
    pricePerPerson: booking.pricePerPerson,
    subtotal: booking.subtotal,
    gst: booking.gst,
    amount: booking.totalAmount,
    status: booking.status,
    paymentStatus: booking.paymentStatus,
    notes: booking.notes,
    bookedOn: booking.createdAt.toISOString(),
  }
}
