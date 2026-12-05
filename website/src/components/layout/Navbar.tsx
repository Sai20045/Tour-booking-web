import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { mainNavItems } from '../../data/navigation'
import { cn } from '../../utils/cn'
import Container from '../ui/Container'
import ButtonLink from '../ui/ButtonLink'
import Logo from './Logo'

// Sticky top navigation.
// - Desktop (lg and up): links in the middle, auth + "Book Now" on the right.
// - Mobile/tablet: hamburger button that slides a menu panel open.

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  // Add a border + shadow once the user scrolls, so the bar separates from content.
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close the mobile menu with the Escape key (accessibility).
  useEffect(() => {
    if (!isMenuOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'text-sm font-medium transition-colors',
      isActive ? 'text-forest-700' : 'text-muted hover:text-ink',
    )

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b bg-white/85 backdrop-blur-md transition-shadow duration-300',
        isScrolled ? 'border-sand-200 shadow-soft' : 'border-transparent',
      )}
    >
      <Container as="nav" className="flex h-18 items-center justify-between" aria-label="Main">
        <Logo onClick={closeMenu} />

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {mainNavItems.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.to === '/'} className={navLinkClass}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <ButtonLink to="/login" variant="ghost">
            Login
          </ButtonLink>
          <ButtonLink to="/register" variant="outline">
            Sign Up
          </ButtonLink>
          <ButtonLink to="/tours">Book Now</ButtonLink>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="rounded-full p-2 text-ink transition-colors hover:bg-sand-100 lg:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {isMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </Container>

      {/* Mobile menu panel — animates height using the CSS grid-rows trick */}
      <div
        id="mobile-menu"
        className={cn(
          'grid transition-[grid-template-rows] duration-300 ease-out lg:hidden',
          isMenuOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="overflow-hidden">
          <Container className="border-t border-sand-200 pt-4 pb-6">
            <ul className="flex flex-col gap-1">
              {mainNavItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={closeMenu}
                    tabIndex={isMenuOpen ? 0 : -1}
                    className={({ isActive }) =>
                      cn(
                        'block rounded-xl px-4 py-3 text-base font-medium transition-colors',
                        isActive ? 'bg-forest-50 text-forest-700' : 'text-ink hover:bg-sand-100',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <ButtonLink to="/login" variant="secondary" onClick={closeMenu} tabIndex={isMenuOpen ? 0 : -1}>
                Login
              </ButtonLink>
              <ButtonLink to="/register" variant="outline" onClick={closeMenu} tabIndex={isMenuOpen ? 0 : -1}>
                Sign Up
              </ButtonLink>
              <ButtonLink to="/tours" onClick={closeMenu} className="col-span-2" tabIndex={isMenuOpen ? 0 : -1}>
                Book Now
              </ButtonLink>
            </div>
          </Container>
        </div>
      </div>
    </header>
  )
}
