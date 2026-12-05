import { ArrowRight } from 'lucide-react'
import { getFeaturedTours } from '../../data/tours'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import ButtonLink from '../ui/ButtonLink'
import TourCard from '../tours/TourCard'

// Homepage: featured tour packages (tours marked isFeatured in the data).

export default function FeaturedToursSection() {
  const featured = getFeaturedTours()

  return (
    <section className="bg-sand-50 py-20 sm:py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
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
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </Container>
    </section>
  )
}
