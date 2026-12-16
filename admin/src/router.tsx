import { createBrowserRouter } from 'react-router-dom'
import RequireAuth from './auth/RequireAuth'
import AdminLayout from './components/layout/AdminLayout'
import ComingSoon from './components/ui/ComingSoon'
import BookingsPage from './pages/BookingsPage'
import CustomersPage from './pages/CustomersPage'
import DashboardPage from './pages/DashboardPage'
import DestinationsPage from './pages/DestinationsPage'
import LoginPage from './pages/LoginPage'
import NotFoundPage from './pages/NotFoundPage'
import SiteContentPage from './pages/SiteContentPage'
import TourFormPage from './pages/TourFormPage'
import ToursPage from './pages/ToursPage'

// All admin routes. Everything except /login is wrapped in <RequireAuth>,
// so a signed-out visitor is always sent to the sign-in page.
// (The backend checks the session on every admin API call too: hiding pages
// in the browser is for convenience, the server is what actually protects data.)

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  {
    path: '/',
    element: (
      <RequireAuth>
        <AdminLayout />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'bookings', element: <BookingsPage /> },
      { path: 'tours', element: <ToursPage /> },
      { path: 'tours/new', element: <TourFormPage /> },
      { path: 'tours/:id/edit', element: <TourFormPage /> },
      { path: 'destinations', element: <DestinationsPage /> },
      { path: 'customers', element: <CustomersPage /> },
      { path: 'content', element: <SiteContentPage /> },
      { path: 'reviews', element: <ComingSoon title="Reviews" /> },
      { path: 'settings', element: <ComingSoon title="Settings" /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
