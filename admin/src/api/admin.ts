import type {
  AdminTour,
  AdminTourDetails,
  AdminUser,
  Booking,
  BookingsResponse,
  BookingStatus,
  Customer,
  DashboardStats,
  Destination,
  DestinationInput,
  PaymentStatus,
  SiteContent,
  SiteContentKey,
  TourInput,
  TourStatus,
} from '../types'
import { apiRequest } from './client'

// Every call the admin app makes to the backend.

export const authApi = {
  login: (email: string, password: string) =>
    apiRequest<{ admin: AdminUser }>('/auth/login', { method: 'POST', body: { email, password } }),
  logout: () => apiRequest<void>('/auth/logout', { method: 'POST' }),
  me: () => apiRequest<{ admin: AdminUser }>('/auth/me'),
}

export const statsApi = {
  get: () => apiRequest<DashboardStats>('/admin/stats'),
}

export const bookingsApi = {
  list: (params: { q?: string; status?: string }) => {
    const search = new URLSearchParams()
    if (params.q) search.set('q', params.q)
    if (params.status && params.status !== 'All') search.set('status', params.status)
    const query = search.toString()
    return apiRequest<BookingsResponse>(`/admin/bookings${query ? `?${query}` : ''}`)
  },
  update: (id: string, data: { status?: BookingStatus; paymentStatus?: PaymentStatus }) =>
    apiRequest<Booking>(`/admin/bookings/${id}`, { method: 'PATCH', body: data }),
}

export const customersApi = {
  list: () => apiRequest<Customer[]>('/admin/customers'),
}

export const toursApi = {
  list: () => apiRequest<AdminTour[]>('/admin/tours'),
  get: (id: string) => apiRequest<AdminTourDetails>(`/admin/tours/${id}`),
  create: (data: TourInput) => apiRequest<{ id: string }>('/admin/tours', { method: 'POST', body: data }),
  update: (id: string, data: TourInput) => apiRequest<{ id: string }>(`/admin/tours/${id}`, { method: 'PUT', body: data }),
  quickUpdate: (id: string, data: { status?: TourStatus; isFeatured?: boolean }) =>
    apiRequest<{ id: string }>(`/admin/tours/${id}`, { method: 'PATCH', body: data }),
  remove: (id: string) => apiRequest<void>(`/admin/tours/${id}`, { method: 'DELETE' }),
}

export const destinationsApi = {
  list: () => apiRequest<Destination[]>('/admin/destinations'),
  create: (data: DestinationInput) => apiRequest<Destination>('/admin/destinations', { method: 'POST', body: data }),
  update: (id: string, data: DestinationInput) =>
    apiRequest<Destination>(`/admin/destinations/${id}`, { method: 'PUT', body: data }),
  remove: (id: string) => apiRequest<void>(`/admin/destinations/${id}`, { method: 'DELETE' }),
}

export const contentApi = {
  get: () => apiRequest<SiteContent>('/admin/content'),
  save: <K extends SiteContentKey>(key: K, data: SiteContent[K]) =>
    apiRequest<SiteContent[K]>(`/admin/content/${key}`, { method: 'PUT', body: data }),
}
