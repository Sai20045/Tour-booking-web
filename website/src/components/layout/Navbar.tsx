import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { mainNavItems } from '../../data/navigation'
import { useOverlayNav } from '../../hooks/useOverlayNav'
import { cn } from '../../utils/cn'
import Container from '../ui/Container'
import ButtonLink from '../ui/ButtonLink'
import Logo from './Logo'

// Fixed top navigation.
// - On pages that open with a photo it starts transparent (white text) and
//   turns into frosted glass once the visitor scrolls.
// - Desktop (lg and up): links in a pill in the middle, Login + "Book a trip" right.
// - Mobile/tablet: hamburger button that slides a menu panel open.

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const overlayNav = useOverlayNav()
  const { pathname } = useLocation()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)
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

  // Close the menu after navigating (e.g. browser back button).
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setIsMenuOpen(false)
  }

  const closeMenu = () => setIsMenuOpen(false)
  // Transparent only at the top of a photo page, and never while the mobile menu is open.
  const isTransparent = overlayNav && !isScrolled && !isMenuOpen

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300 motion-safe:animate-slide-down',
        isTransparent
          ? 'border-b border-transparent bg-transparent'
          : 'border-b border-slate-200/70 bg-white/80 shadow-soft backdrop-blur-xl',
      )}
    >
      <Container as="nav" className="flex h-20 items-center justify-between gap-4" aria-label="Main">
        <Logo variant={isTransparent ? 'light' : 'dark'} onClick={closeMenu} />

        {/* Desktop links, with a pill that glides to the hovered / current link */}
        <NavPill isTransparent={isTransparent} />

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <ButtonLink
            to="/login"
            variant="ghost"
            className={cn(isTransparent && 'text-white hover:bg-white/10')}
          >
            Login
          </ButtonLink>
          <ButtonLink to="/tours" className="btn-shine shadow-none hover:shadow-glow">
            Book a trip
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className={cn(
            'rounded-full p-2 transition-colors lg:hidden',
            isTransparent ? 'text-white hover:bg-white/10' : 'text-ink hover:bg-slate-100',
          )}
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
          <Container className="border-t border-slate-200 pt-4 pb-6">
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
                        'block rounded-2xl px-4 py-3 text-base font-semibold transition-colors',
                        isActive ? 'bg-brand-50 text-brand-700' : 'text-ink hover:bg-slate-100',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <ButtonLink to="/login" variant="outline" onClick={closeMenu} tabIndex={isMenuOpen ? 0 : -1}>
                Login
              </ButtonLink>
              <ButtonLink to="/tours" onClick={closeMenu} tabIndex={isMenuOpen ? 0 : -1}>
                Book a trip
              </ButtonLink>
            </div>
          </Container>
        </div>
      </div>
    </header>
  )
}

// ---------- Desktop links with a gliding pill ----------

function NavPill({ isTransparent }: { isTransparent: boolean }) {
  const { pathname } = useLocation()
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const [hovered, setHovered] = useState<number | null>(null)
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null)

  const activeIndex = mainNavItems.findIndex((item) =>
    item.to === '/' ? pathname === '/' : pathname === item.to || pathname.startsWith(`${item.to}/`),
  )
  const target = hovered ?? (activeIndex >= 0 ? activeIndex : null)

  // Measure the target link so the pill can slide to it.
  const measure = useCallback(() => {
    const link = target === null ? null : linkRefs.current[target]
    setPill(link ? { left: link.offsetLeft, width: link.offsetWidth } : null)
  }, [target])

  useLayoutEffect(measure, [measure])

  // Re-measure when the window resizes or the web font finishes loading.
  useEffect(() => {
    window.addEventListener('resize', measure)
    void document.fonts?.ready.then(measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure])

  return (
    <ul
      onMouseLeave={() => setHovered(null)}
      className={cn(
        'relative hidden items-center gap-1 rounded-full p-1 transition-colors duration-300 lg:flex',
        isTransparent ? 'border border-white/15 bg-white/5 backdrop-blur-md' : 'border border-slate-200 bg-white/60',
      )}
    >
      {/* The gliding pill */}
      <span
        aria-hidden="true"
        className={cn(
          'absolute inset-y-1 rounded-full transition-[left,width,opacity,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
          isTransparent ? 'bg-white/20' : hovered !== null && hovered !== activeIndex ? 'bg-slate-100' : 'bg-brand-50',
          pill ? 'opacity-100' : 'opacity-0',
        )}
        style={pill ? { left: pill.left, width: pill.width } : undefined}
      />
      {mainNavItems.map((item, i) => (
        <li key={item.to}>
          <NavLink
            ref={(element) => {
              linkRefs.current[i] = element
            }}
            to={item.to}
            end={item.to === '/'}
            onMouseEnter={() => setHovered(i)}
            onFocus={() => setHovered(i)}
            onBlur={() => setHovered(null)}
            className={({ isActive }) =>
              cn(
                'relative block rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300',
                isTransparent
                  ? isActive
                    ? 'text-white'
                    : 'text-white/80 hover:text-white'
                  : isActive
                    ? 'text-brand-700'
                    : 'text-slate-700 hover:text-ink',
              )
            }
          >
            {item.label}
          </NavLink>
        </li>
      ))}
    </ul>
  )
}
