import HeroSection from '../components/home/HeroSection'
import TourSearchSection from '../components/home/TourSearchSection'
import PopularDestinationsSection from '../components/home/PopularDestinationsSection'
import FeaturedToursSection from '../components/home/FeaturedToursSection'

// The homepage is just a list of sections, top to bottom.
// Each section is its own component in components/home/.
// Still to come: Why Choose Us, Special Offers, Testimonials, Newsletter.

export default function HomePage() {
  return (
    <>
      <title>Wanderly – Tours &amp; Holiday Packages Across India</title>
      <HeroSection />
      <TourSearchSection />
      <PopularDestinationsSection />
      <FeaturedToursSection />
    </>
  )
}
