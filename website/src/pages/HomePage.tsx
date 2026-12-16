import { useSiteContent } from '../hooks/useCatalog'
import HeroSection from '../components/home/HeroSection'
import DestinationMarquee from '../components/home/DestinationMarquee'
import PopularDestinationsSection from '../components/home/PopularDestinationsSection'
import FeaturedToursSection from '../components/home/FeaturedToursSection'
import WhyChooseUsSection from '../components/home/WhyChooseUsSection'
import CtaBanner from '../components/ui/CtaBanner'
import PageTitle from '../components/ui/PageTitle'

// The homepage is just a list of sections, top to bottom.
// Each section is its own component in components/home/.

export default function HomePage() {
  const { about } = useSiteContent()
  return (
    <>
      <PageTitle />
      <HeroSection />
      <DestinationMarquee />
      <PopularDestinationsSection />
      <WhyChooseUsSection />
      <FeaturedToursSection />
      <CtaBanner title={about.ctaTitle} subtitle={about.ctaSubtitle} />
    </>
  )
}
