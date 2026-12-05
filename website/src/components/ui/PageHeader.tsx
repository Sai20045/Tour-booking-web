import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import Container from './Container'

// Banner at the top of inner pages (Destinations, Tours, About):
// background photo, breadcrumb, title and subtitle. A shorter cousin of the hero.

interface PageHeaderProps {
  title: string
  subtitle?: string
  eyebrow?: string
  breadcrumb: string
  imageUrl: string
  imageAlt: string
  children?: ReactNode
}

export default function PageHeader({
  title,
  subtitle,
  eyebrow,
  breadcrumb,
  imageUrl,
  imageAlt,
  children,
}: PageHeaderProps) {
  return (
    <section className="pt-4 sm:pt-6">
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl bg-forest-900 px-6 py-16 sm:px-12 sm:py-20 lg:px-16 lg:py-24">
          <img
            src={imageUrl}
            alt={imageAlt}
            fetchPriority="high"
            className="absolute inset-0 -z-20 size-full object-cover motion-safe:animate-fade-in"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-r from-forest-900/90 via-forest-900/70 to-forest-900/40"
          />

          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-sm text-sand-200">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-4" />
              </li>
              <li aria-current="page" className="font-medium text-white">
                {breadcrumb}
              </li>
            </ol>
          </nav>

          <div className="mt-6 max-w-2xl motion-safe:animate-fade-up">
            {eyebrow && (
              <p className="text-sm font-semibold tracking-widest text-forest-200 uppercase">{eyebrow}</p>
            )}
            <h1 className="mt-2 text-4xl font-semibold text-white sm:text-5xl">{title}</h1>
            {subtitle && <p className="mt-4 text-base leading-relaxed text-sand-100/90 sm:text-lg">{subtitle}</p>}
            {children}
          </div>
        </div>
      </Container>
    </section>
  )
}
