import { Outlet, ScrollRestoration } from 'react-router-dom'
import { useOverlayNav } from '../../hooks/useOverlayNav'
import { cn } from '../../utils/cn'
import Navbar from './Navbar'
import Footer from './Footer'

// The shell shared by every page. <Outlet /> is where React Router
// renders the current page. <ScrollRestoration /> scrolls to the top
// when you navigate to a new page.
// The navbar is fixed; pages without a photo header get top padding so
// their content starts below it.

export default function Layout() {
  const overlayNav = useOverlayNav()
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className={cn('flex-1', !overlayNav && 'pt-20')}>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  )
}
