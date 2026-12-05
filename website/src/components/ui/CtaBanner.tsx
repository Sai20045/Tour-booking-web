import Container from './Container'
import ButtonLink from './ButtonLink'

// Closing "call to action" band used at the bottom of content pages.

interface CtaBannerProps {
  title: string
  subtitle: string
}

export default function CtaBanner({ title, subtitle }: CtaBannerProps) {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-forest-700 px-6 py-14 text-center sm:px-12 sm:py-16">
          {/* Decorative soft circles */}
          <div aria-hidden="true" className="absolute -top-24 -left-24 size-72 rounded-full bg-forest-500/40 blur-3xl" />
          <div aria-hidden="true" className="absolute -right-16 -bottom-24 size-72 rounded-full bg-forest-200/20 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
            <p className="mt-4 text-base text-forest-100 sm:text-lg">{subtitle}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink to="/tours" size="lg" variant="secondary">
                Browse Tours
              </ButtonLink>
              <ButtonLink to="/contact" size="lg" variant="light">
                Talk to an Expert
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
