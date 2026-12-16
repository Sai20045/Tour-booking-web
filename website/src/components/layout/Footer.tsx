import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { footerLinkGroups } from '../../data/navigation'
import { useSiteContent } from '../../hooks/useCatalog'
import Container from '../ui/Container'
import ButtonLink from '../ui/ButtonLink'
import Logo from './Logo'

// Site-wide footer: brand + contact details, link columns, a big faded
// wordmark and the copyright bar.

// Computed once when the module loads (keeps the component render "pure").
const currentYear = new Date().getFullYear()

export default function Footer() {
  const { general } = useSiteContent()
  const { contact } = general

  return (
    <footer className="relative isolate overflow-hidden bg-slate-950 text-slate-300">
      <div aria-hidden="true" className="absolute -top-48 right-0 -z-10 size-[520px] rounded-full bg-brand-600/15 blur-3xl" />

      <Container className="grid gap-12 pt-20 pb-12 md:grid-cols-2 lg:grid-cols-12">
        {/* Brand + contact */}
        <div className="lg:col-span-5">
          <Logo variant="light" />
          <p className="mt-4 text-sm font-semibold text-brand-300">{general.tagline}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">{general.footerText}</p>
          <ButtonLink to="/tours" className="mt-7">
            Plan your trip
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-4">
          {footerLinkGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-xs font-bold tracking-wider text-white uppercase">{group.title}</h3>
              <ul className="mt-4 space-y-3 text-sm">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="transition-colors hover:text-brand-300">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact card */}
        <div className="lg:col-span-3">
          <h3 className="text-xs font-bold tracking-wider text-white uppercase">Get in touch</h3>
          <ul className="mt-4 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden="true" />
              <span className="leading-relaxed">{contact.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="size-4 shrink-0 text-brand-400" aria-hidden="true" />
              <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="transition-colors hover:text-white">
                {contact.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="size-4 shrink-0 text-brand-400" aria-hidden="true" />
              <a href={`mailto:${contact.email}`} className="transition-colors hover:text-white">
                {contact.email}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      {/* Big faded wordmark */}
      <Container aria-hidden="true">
        <p className="bg-linear-to-b from-white/15 to-transparent bg-clip-text text-center text-[clamp(4rem,16vw,13rem)] leading-none font-extrabold tracking-tighter text-transparent select-none">
          {general.siteName}
        </p>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {currentYear} {general.siteName}. All rights reserved.</p>
          <p>A portfolio project — not a real travel agency.</p>
        </Container>
      </div>
    </footer>
  )
}
