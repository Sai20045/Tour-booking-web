import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Pause, Play, Sparkles } from 'lucide-react'
import { useCatalog, useSiteContent } from '../../hooks/useCatalog'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { cn } from '../../utils/cn'
import Container from '../ui/Container'
import ButtonLink from '../ui/ButtonLink'
import AnimatedHeadline from '../ui/AnimatedHeadline'
import TourSearchForm from './TourSearchForm'

// Homepage hero: full-screen photo slideshow with the navbar floating over it,
// a word-by-word animated headline, glass stat cards and the tour search bar.
// Slides = the hero photo (Site content → Homepage) + the featured tours' photos.

const SLIDE_MS = 6500
const MAX_TOUR_SLIDES = 4

// Unsplash photos can be requested at any width, so offer the browser several
// sizes. Other image hosts just get the URL as-is.
function responsiveImage(url: string) {
  if (!url.startsWith('https://images.unsplash.com/')) return { src: url }
  const base = new URL(url)
  base.searchParams.delete('w')
  const at = (width: number) => {
    const sized = new URL(base)
    sized.searchParams.set('w', String(width))
    return sized.toString()
  }
  return { src: at(1920), srcSet: `${at(800)} 800w, ${at(1280)} 1280w, ${at(1920)} 1920w, ${at(2560)} 2560w` }
}

interface Slide {
  imageUrl: string
  alt: string
  caption?: string
  link?: string
}

export default function HeroSection() {
  const { home } = useSiteContent()
  const { tours } = useCatalog()
  const reducedMotion = usePrefersReducedMotion()

  const slides: Slide[] = [
    { imageUrl: home.heroImageUrl, alt: home.heroImageAlt },
    ...tours
      .filter((tour) => tour.isFeatured && tour.imageUrl !== home.heroImageUrl)
      .slice(0, MAX_TOUR_SLIDES)
      .map((tour) => ({ imageUrl: tour.imageUrl, alt: '', caption: tour.title, link: `/tours/${tour.slug}` })),
  ]

  const [index, setIndex] = useState(0)
  const [previous, setPrevious] = useState<number | null>(null)
  const [isPaused, setIsPaused] = useState(false)
  const isPlaying = !isPaused && !reducedMotion && slides.length > 1

  const goTo = (next: number) => {
    setPrevious(index)
    setIndex((next + slides.length) % slides.length)
  }

  // Advance automatically. Restarts whenever the slide changes (also after a manual pick).
  useEffect(() => {
    if (!isPlaying) return
    const timer = window.setTimeout(() => {
      setPrevious(index)
      setIndex((index + 1) % slides.length)
    }, SLIDE_MS)
    return () => window.clearTimeout(timer)
  }, [index, isPlaying, slides.length])

  const current = slides[index] ?? slides[0]

  return (
    <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-slate-950">
      {/* Photos, stacked; the current one fades in with a slow zoom ("Ken Burns"). */}
      {slides.map((slide, i) => {
        const image = responsiveImage(slide.imageUrl)
        const isActive = i === index
        return (
          <img
            key={slide.imageUrl}
            src={image.src}
            srcSet={image.srcSet}
            sizes={image.srcSet ? '100vw' : undefined}
            alt={isActive ? slide.alt : ''}
            aria-hidden={!isActive || undefined}
            fetchPriority={i === 0 ? 'high' : 'low'}
            decoding="async"
            className={cn(
              'absolute inset-0 -z-20 size-full object-cover transition-opacity duration-[1600ms] ease-in-out',
              isActive ? 'opacity-100' : 'opacity-0',
              (isActive || i === previous) && 'motion-safe:animate-ken-burns',
            )}
          />
        )
      })}
      {/* Dark gradients so white text stays readable on any photo */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-slate-950 via-slate-950/45 to-slate-950/50" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-slate-950/70 via-slate-950/20 to-transparent" />

      <Container className="pt-36 pb-10 sm:pb-14">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-md motion-safe:animate-fade-up">
              <Sparkles className="size-4 text-brand-300 motion-safe:animate-pulse" aria-hidden="true" />
              {home.heroBadge}
            </p>

            <AnimatedHeadline
              text={home.heroTitle}
              highlight={home.heroHighlight}
              className="mt-6 text-5xl leading-[1.05] font-extrabold text-white sm:text-6xl lg:text-7xl"
            />

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 motion-safe:animate-fade-up motion-safe:[animation-delay:700ms] sm:text-lg">
              {home.heroSubtitle}
            </p>

            <div className="mt-9 flex flex-wrap gap-3 motion-safe:animate-fade-up motion-safe:[animation-delay:850ms]">
              <ButtonLink to="/tours" size="lg" className="btn-shine group">
                Explore tours
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink to="/destinations" size="lg" variant="light">
                View destinations
              </ButtonLink>
            </div>
          </div>

          {/* Glass stat cards (flex-col-reverse shows the number above its label
              while keeping <dt> before <dd> for screen readers) */}
          {home.stats.length > 0 && (
            <dl className="grid grid-cols-3 gap-3 lg:grid-cols-1">
              {home.stats.map((stat, i) => (
                <div
                  key={stat.label}
                  style={{ animationDelay: `${1000 + i * 120}ms` }}
                  className="flex flex-col-reverse rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/50 hover:bg-white/15 motion-safe:animate-fade-up lg:min-w-48 lg:px-5 lg:py-4"
                >
                  <dt className="mt-0.5 text-xs font-medium text-slate-300 sm:text-sm">{stat.label}</dt>
                  <dd className="text-2xl font-extrabold text-white sm:text-3xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        {/* Slideshow caption + controls */}
        {slides.length > 1 && (
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 motion-safe:animate-fade-in motion-safe:[animation-delay:1200ms]">
            <div className="min-h-8" aria-live="polite">
              {current.link && current.caption && (
                <Link
                  key={current.link}
                  to={current.link}
                  className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-slate-950/30 py-1.5 pr-4 pl-1.5 text-sm text-white backdrop-blur-md transition-colors hover:border-brand-400/60 motion-safe:animate-fade-up"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-600">
                    <MapPin className="size-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-slate-300">Now showing</span>
                  <span className="truncate font-semibold">{current.caption}</span>
                </Link>
              )}
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                {slides.map((slide, i) => (
                  <button
                    key={slide.imageUrl}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Show photo ${i + 1} of ${slides.length}`}
                    aria-current={i === index || undefined}
                    className="group cursor-pointer py-2"
                  >
                    <span
                      className={cn(
                        'block h-1 overflow-hidden rounded-full bg-white/25 transition-all duration-500 group-hover:bg-white/40',
                        i === index ? 'w-12' : 'w-6',
                      )}
                    >
                      {i === index && (
                        <span
                          key={`${index}-${isPlaying}`}
                          className={cn(
                            'block h-full origin-left rounded-full bg-brand-400',
                            isPlaying && 'animate-progress',
                          )}
                          style={isPlaying ? { animationDuration: `${SLIDE_MS}ms` } : undefined}
                        />
                      )}
                      {i < index && <span className="block h-full rounded-full bg-white/70" />}
                    </span>
                  </button>
                ))}
              </div>
              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() => setIsPaused((paused) => !paused)}
                  aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                  className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20"
                >
                  {isPaused ? <Play className="size-3.5" aria-hidden="true" /> : <Pause className="size-3.5" aria-hidden="true" />}
                </button>
              )}
            </div>
          </div>
        )}

        <div className={cn(slides.length > 1 ? 'mt-4' : 'mt-10', 'motion-safe:animate-fade-up motion-safe:[animation-delay:1100ms]')}>
          <TourSearchForm />
        </div>
      </Container>
    </section>
  )
}
