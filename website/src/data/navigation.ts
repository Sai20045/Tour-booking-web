import type { FooterLinkGroup, NavItem } from '../types'

// Main navigation links shown in the Navbar.
export const mainNavItems: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Tours', to: '/tours' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

// Link columns shown in the Footer.
export const footerLinkGroups: FooterLinkGroup[] = [
  {
    title: 'Explore',
    links: [
      { label: 'Destinations', to: '/destinations' },
      { label: 'Tour Packages', to: '/tours' },
      { label: 'Special Offers', to: '/tours' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Service', to: '/terms' },
    ],
  },
]

// Placeholder contact details (dummy data — not a real business or phone number).
export const contactInfo = {
  address: '12 MG Road, Bengaluru, Karnataka 560001',
  phone: '+91 98765 43210',
  email: 'hello@wanderly.example',
}
