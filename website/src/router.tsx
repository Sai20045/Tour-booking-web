import { createBrowserRouter } from 'react-router-dom'
import { fetchCatalog, fetchTourBySlug } from './api/catalog'
import Layout from './components/layout/Layout'
import ComingSoon from './components/ui/ComingSoon'
import { PageError, PageLoading } from './components/ui/PageStatus'
import HomePage from './pages/HomePage'
import DestinationsPage from './pages/DestinationsPage'
import ToursPage from './pages/ToursPage'
import TourDetailsPage from './pages/TourDetailsPage'
import CheckoutPage from './pages/CheckoutPage'
import AboutPage from './pages/AboutPage'
import NotFoundPage from './pages/NotFoundPage'

// All website routes live here. Every route is a child of <Layout>,
// so every page gets the Navbar and Footer automatically.
//
// Data comes from the backend API:
// - the root loader fetches all published tours + destinations once
//   (read anywhere with useCatalog());
// - the tour page's loader fetches that tour's full details.

// Pages that open with a full-bleed photo header: the navbar floats
// transparently over the photo until the visitor scrolls.
const overlayNav = { overlayNav: true }

export const router = createBrowserRouter([
  {
    id: 'root',
    path: '/',
    element: <Layout />,
    loader: fetchCatalog,
    // The catalogue is loaded once per visit; don't refetch it every time a
    // filter changes the URL.
    shouldRevalidate: () => false,
    HydrateFallback: PageLoading,
    errorElement: <PageError />,
    children: [
      { index: true, element: <HomePage />, handle: overlayNav },
      { path: 'destinations', element: <DestinationsPage />, handle: overlayNav },
      { path: 'tours', element: <ToursPage />, handle: overlayNav },
      {
        path: 'tours/:slug',
        element: <TourDetailsPage />,
        loader: ({ params }) => fetchTourBySlug(params.slug ?? ''),
        errorElement: <PageError />,
      },
      { path: 'checkout', element: <CheckoutPage /> },
      { path: 'about', element: <AboutPage />, handle: overlayNav },
      { path: 'contact', element: <ComingSoon title="Contact Us" /> },
      { path: 'login', element: <ComingSoon title="Login" /> },
      { path: 'register', element: <ComingSoon title="Sign Up" /> },
      { path: 'privacy', element: <ComingSoon title="Privacy Policy" /> },
      { path: 'terms', element: <ComingSoon title="Terms of Service" /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
