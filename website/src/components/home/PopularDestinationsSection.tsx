import { ArrowRight } from 'lucide-react'
import { useCatalog } from '../../hooks/useCatalog'
import { cn } from '../../utils/cn'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import ButtonLink from '../ui/ButtonLink'
import Reveal from '../ui/Reveal'
import DestinationCard from '../destinations/DestinationCard'

// Homepage: the 8 destinations with the most tours, in a "bento" grid —
// one big tile, small tiles around it and a wide tile at the end.

const POPULAR_COUNT = 8

// Grid spans by position (desktop: 4 columns; mobile: 2 columns).
function tileClass(index: number, count: number): string {
  if (index === 0) return 'col-span-2 row-span-2'
  if (index === count - 1 && count === POPULAR_COUNT) return 'col-span-2'
  return ''
}

export default function PopularDestinationsSection() {
  const popular = [...useCatalog().destinations]
    .sort((a, b) => b.tourCount - a.tourCount)
    .slice(0, POPULAR_COUNT)
  if (popular.length === 0) return null

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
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
        </Reveal>

        <div className="mt-12 grid auto-rows-[200px] grid-cols-2 gap-4 sm:auto-rows-[240px] sm:gap-5 lg:grid-cols-4">
          {popular.map((destination, index) => (
            <Reveal key={destination.id} delay={(index % 4) * 80} className={cn('min-h-0', tileClass(index, popular.length))}>
              <DestinationCard
                destination={destination}
                tourCount={destination.tourCount}
                showDescription={index === 0}
                className="aspect-auto h-full"
                large={index === 0}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
