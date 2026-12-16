import axios from 'axios'
import type { BookingConfirmation, BookingRequest, Destination, SiteContent, TourPackage, TourWithDetails } from '../types'
import { api } from './client'

// Everything the website reads from or sends to the backend.

export interface Catalog {
  tours: TourPackage[] // published tours only, most popular first
  destinations: Destination[]
  content: SiteContent // editable website text
}

export async function fetchCatalog(): Promise<Catalog> {
  const [tours, destinations, content] = await Promise.all([
    api.get<TourPackage[]>('/tours'),
    api.get<Destination[]>('/destinations'),
    api.get<SiteContent>('/content'),
  ])
  return { tours: tours.data, destinations: destinations.data, content: content.data }
}

// Returns null when the tour doesn't exist (or isn't published), so the page can show "not found".
export async function fetchTourBySlug(slug: string): Promise<TourWithDetails | null> {
  try {
    const { data } = await api.get<TourWithDetails>(`/tours/${encodeURIComponent(slug)}`)
    return data
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) return null
    throw error
  }
}

export async function createBooking(request: BookingRequest): Promise<BookingConfirmation> {
  const { data } = await api.post<BookingConfirmation>('/bookings', request)
  return data
}
