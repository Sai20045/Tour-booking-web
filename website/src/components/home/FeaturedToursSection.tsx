import { ArrowRight } from 'lucide-react'
import { useCatalog } from '../../hooks/useCatalog'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import ButtonLink from '../ui/ButtonLink'
import Reveal from '../ui/Reveal'
import TourCard from '../tours/TourCard'

// Homepage: featured tour packages (tours marked "featured" in the admin).

export default function FeaturedToursSection() {
  const featured = useCatalog().tours.filter((tour) => tour.isFeatured)
  if (featured.length === 0) return null

  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <Container>
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Featured packages"
            title="Handpicked tours our travellers love"
            subtitle="Best-selling itineraries with verified stays, local guides and all-inclusive ₹ pricing."
          />
          <ButtonLink to="/tours" variant="outline" className="shrink-0">
            Browse all tours
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((tour, index) => (
            <Reveal key={tour.id} delay={(index % 3) * 100}>
              <TourCard tour={tour} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
