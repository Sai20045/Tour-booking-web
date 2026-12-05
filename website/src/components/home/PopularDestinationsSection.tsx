import { ArrowRight } from 'lucide-react'
import { destinations } from '../../data/destinations'
import { countToursByDestination } from '../../data/tours'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import ButtonLink from '../ui/ButtonLink'
import DestinationCard from '../destinations/DestinationCard'

// Homepage: 8 popular destinations in a responsive photo grid.

const POPULAR_COUNT = 8

export default function PopularDestinationsSection() {
  const popular = destinations.slice(0, POPULAR_COUNT)

  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Popular destinations"
            title="Where will India take you next?"
            subtitle="Snowy passes, royal cities, sacred rivers and island beaches — our travellers' favourite places."
          />
          <ButtonLink to="/destinations" variant="outline" className="shrink-0">
            All destinations
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {popular.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              tourCount={countToursByDestination(destination.id)}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
