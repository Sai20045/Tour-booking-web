import {
  CalendarCheck,
  FileText,
  LayoutGrid,
  Map,
  MapPin,
  MessageSquareText,
  Settings,
  Users,
} from 'lucide-react'
import type { AdminNavItem } from '../types'

// Sidebar links, grouped under section headings (like the SaveYoo HR portal).
// Routes not built yet show a "Coming soon" page.
export const adminNavSections: { heading: string; items: AdminNavItem[] }[] = [
  {
    heading: 'Overview',
    items: [{ label: 'Dashboard', to: '/', icon: LayoutGrid }],
  },
  {
    heading: 'Operations',
    items: [
      { label: 'Bookings', to: '/bookings', icon: CalendarCheck },
      { label: 'Customers', to: '/customers', icon: Users },
      { label: 'Reviews', to: '/reviews', icon: MessageSquareText },
    ],
  },
  {
    heading: 'Catalogue',
    items: [
      { label: 'Tours', to: '/tours', icon: Map },
      { label: 'Destinations', to: '/destinations', icon: MapPin },
    ],
  },
  {
    heading: 'Website',
    items: [{ label: 'Site content', to: '/content', icon: FileText }],
  },
  {
    heading: 'Settings',
    items: [{ label: 'Settings', to: '/settings', icon: Settings }],
  },
]

// Flat list, used by the quick search in the top bar.
export const adminNav: AdminNavItem[] = adminNavSections.flatMap((section) => section.items)
