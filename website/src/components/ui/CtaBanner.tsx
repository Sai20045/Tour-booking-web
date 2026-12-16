import { ArrowRight } from 'lucide-react'
import Container from './Container'
import ButtonLink from './ButtonLink'
import Reveal from './Reveal'

// Closing "call to action" band used at the bottom of the homepage and content pages.

interface CtaBannerProps {
  title: string
  subtitle: string
}

export default function CtaBanner({ title, subtitle }: CtaBannerProps) {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-linear-to-br from-brand-500 via-brand-600 to-brand-800 px-6 py-16 text-center shadow-lifted sm:px-12 sm:py-20">
          {/* Decorative rings and glow */}
          <div aria-hidden="true" className="absolute -top-32 -left-32 -z-10 size-96 rounded-full border-[40px] border-white/10" />
          <div aria-hidden="true" className="absolute -right-24 -bottom-40 -z-10 size-[28rem] rounded-full border-[48px] border-white/10" />
          <div aria-hidden="true" className="absolute top-1/2 left-1/2 -z-10 size-96 -translate-1/2 rounded-full bg-amber-300/30 blur-3xl" />

          <div className="mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold text-white sm:text-5xl">{title}</h2>
            <p className="mt-4 text-base text-brand-50/90 sm:text-lg">{subtitle}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <ButtonLink to="/tours" size="lg" variant="dark">
                Browse tours
                <ArrowRight className="size-5" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink to="/contact" size="lg" variant="light">
                Talk to an expert
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
