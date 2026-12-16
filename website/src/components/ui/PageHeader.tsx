import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import Container from './Container'
import AnimatedHeadline from './AnimatedHeadline'

// Full-width photo banner at the top of inner pages (Destinations, Tours, About):
// breadcrumb, title and subtitle. The navbar floats over it (see router.tsx).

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
    <section className="relative isolate overflow-hidden bg-slate-950">
      <img
        src={imageUrl}
        alt={imageAlt}
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover motion-safe:animate-slow-zoom"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-slate-950/90 via-slate-950/60 to-slate-950/30" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-linear-to-t from-slate-950/60 to-transparent" />

      <Container className="pt-36 pb-16 sm:pt-44 sm:pb-24">
        <nav aria-label="Breadcrumb">
          <ol className="inline-flex items-center gap-1.5 rounded-full motion-safe:animate-fade-up border border-white/15 bg-white/10 px-4 py-1.5 text-sm text-slate-200 backdrop-blur-md">
            <li>
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-4" />
            </li>
            <li aria-current="page" className="font-semibold text-white">
              {breadcrumb}
            </li>
          </ol>
        </nav>

        <div className="mt-6 max-w-3xl">
          {eyebrow && <p className="text-sm font-bold tracking-widest text-brand-300 uppercase motion-safe:animate-fade-up">{eyebrow}</p>}
          <AnimatedHeadline text={title} className="mt-3 text-4xl font-extrabold text-white sm:text-6xl" delay={120} />
          {subtitle && <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 motion-safe:animate-fade-up motion-safe:[animation-delay:450ms] sm:text-lg">{subtitle}</p>}
          {children}
        </div>
      </Container>
    </section>
  )
}
