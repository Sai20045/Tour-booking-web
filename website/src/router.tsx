import { createBrowserRouter } from 'react-router-dom'
import Layout from './components/layout/Layout'
import ComingSoon from './components/ui/ComingSoon'
import HomePage from './pages/HomePage'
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
      { path: 'destinations', element: <ComingSoon title="Destinations" /> },
      { path: 'tours', element: <ComingSoon title="Tour Packages" /> },
      { path: 'about', element: <ComingSoon title="About Us" /> },
      { path: 'contact', element: <ComingSoon title="Contact Us" /> },
      { path: 'login', element: <ComingSoon title="Login" /> },
      { path: 'register', element: <ComingSoon title="Sign Up" /> },
      { path: 'privacy', element: <ComingSoon title="Privacy Policy" /> },
      { path: 'terms', element: <ComingSoon title="Terms of Service" /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
