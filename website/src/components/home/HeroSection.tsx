import { Leaf } from 'lucide-react'
import Container from '../ui/Container'
import ButtonLink from '../ui/ButtonLink'

// Homepage hero: full-width photo, dark-green gradient for readable text,
// headline, two calls to action and a few trust-building stats.
// The search bar (TourSearchSection) overlaps the bottom edge of this section.

const heroImageBase =
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80'

const stats = [
  { value: '120+', label: 'Destinations' },
  { value: '15k+', label: 'Happy travellers' },
  { value: '4.9', label: 'Average rating' },
]

export default function HeroSection() {
  return (
    <section className="pt-4 sm:pt-6">
      <Container>
        <div className="relative isolate flex min-h-[620px] items-center overflow-hidden rounded-3xl bg-forest-900 sm:min-h-[660px]">
          {/* Background photo. srcSet lets the browser download a size that fits the screen. */}
          <img
            src={`${heroImageBase}&w=1600`}
            srcSet={`${heroImageBase}&w=800 800w, ${heroImageBase}&w=1600 1600w, ${heroImageBase}&w=2400 2400w`}
            sizes="(min-width: 1280px) 1216px, 100vw"
            alt="Turquoise alpine lake with a wooden rowing boat, surrounded by forested mountains"
            fetchPriority="high"
            className="absolute inset-0 -z-20 size-full object-cover motion-safe:animate-slow-zoom"
          />
          {/* Gradient overlay: bottom-up on mobile, left-to-right on larger screens */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-t from-forest-900/90 via-forest-900/50 to-forest-900/20 sm:bg-linear-to-r sm:from-forest-900/85 sm:via-forest-900/60 sm:to-transparent"
          />

          <div className="w-full px-6 pt-20 pb-36 sm:px-12 sm:pb-40 lg:px-16">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm motion-safe:animate-fade-up">
                <Leaf className="size-4 text-forest-200" aria-hidden="true" />
                Sustainable travel, thoughtfully planned
              </p>

              <h1 className="mt-6 text-4xl leading-[1.1] font-semibold text-white motion-safe:animate-fade-up motion-safe:[animation-delay:120ms] sm:text-5xl lg:text-6xl">
                Discover the world&apos;s most{' '}
                <span className="text-forest-200 italic">breathtaking</span> places
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-sand-100/90 motion-safe:animate-fade-up motion-safe:[animation-delay:240ms] sm:text-lg">
                Handpicked tours to hidden lakes, ancient cities and untouched coastlines —
                with small groups, local guides and everything taken care of.
              </p>

              <div className="mt-10 flex flex-wrap gap-3 motion-safe:animate-fade-up motion-safe:[animation-delay:360ms]">
                <ButtonLink to="/tours" size="lg">
                  Explore Tours
                </ButtonLink>
                <ButtonLink to="/destinations" size="lg" variant="light">
                  View Destinations
                </ButtonLink>
              </div>

              <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4 motion-safe:animate-fade-up motion-safe:[animation-delay:480ms]">
                {stats.map((stat) => (
                  <div key={stat.label} className="border-l-2 border-forest-200/60 pl-4">
                    <dt className="text-sm text-sand-200/80">{stat.label}</dt>
                    <dd className="font-display text-2xl font-semibold text-white sm:text-3xl">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
