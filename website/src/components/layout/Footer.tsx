import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { contactInfo, footerLinkGroups } from '../../data/navigation'
import Container from '../ui/Container'
import Logo from './Logo'

// Site-wide footer: brand + contact details, link columns, copyright bar.

// Computed once when the module loads (keeps the component render "pure").
const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-forest-900 text-sand-200">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
        {/* Brand + contact */}
        <div className="lg:col-span-2">
          <Logo variant="light" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-sand-300">
            Curated holidays across India — from Himalayan passes to Kerala backwaters. Travel
            slower, see more, and leave only footprints.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <MapPin className="size-4 shrink-0 text-forest-200" aria-hidden="true" />
              {contactInfo.address}
            </li>
            <li className="flex items-center gap-3">
              <Phone className="size-4 shrink-0 text-forest-200" aria-hidden="true" />
              <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} className="transition-colors hover:text-white">
                {contactInfo.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="size-4 shrink-0 text-forest-200" aria-hidden="true" />
              <a href={`mailto:${contactInfo.email}`} className="transition-colors hover:text-white">
                {contactInfo.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Link columns */}
        {footerLinkGroups.map((group) => (
          <div key={group.title}>
            <h3 className="font-sans text-sm font-semibold tracking-wider text-white uppercase">
              {group.title}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-xs text-sand-300 sm:flex-row">
          <p>&copy; {currentYear} Wanderly. All rights reserved.</p>
          <p>A portfolio project — not a real travel agency.</p>
        </Container>
      </div>
    </footer>
  )
}
