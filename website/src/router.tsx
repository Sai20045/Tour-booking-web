import { createBrowserRouter } from 'react-router-dom'
import Layout from './components/layout/Layout'
import ComingSoon from './components/ui/ComingSoon'
import HomePage from './pages/HomePage'
import DestinationsPage from './pages/DestinationsPage'
import ToursPage from './pages/ToursPage'
import TourDetailsPage from './pages/TourDetailsPage'
import AboutPage from './pages/AboutPage'
import NotFoundPage from './pages/NotFoundPage'

// All website routes live here. Every route is a child of <Layout>,
// so every page gets the Navbar and Footer automatically.
// <ComingSoon> entries get swapped for real pages as we build them.

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'destinations', element: <DestinationsPage /> },
      { path: 'tours', element: <ToursPage /> },
      { path: 'tours/:slug', element: <TourDetailsPage /> },
      { path: 'checkout', element: <ComingSoon title="Checkout" /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'contact', element: <ComingSoon title="Contact Us" /> },
      { path: 'login', element: <ComingSoon title="Login" /> },
      { path: 'register', element: <ComingSoon title="Sign Up" /> },
      { path: 'privacy', element: <ComingSoon title="Privacy Policy" /> },
      { path: 'terms', element: <ComingSoon title="Terms of Service" /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
