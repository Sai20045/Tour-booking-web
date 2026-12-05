import type { ItineraryDay, TourDetails, TourPackage } from '../types'
import { getDestinationById, unsplash } from './destinations'

// Detailed content for the Tour Details page.
// Featured tours have hand-written itineraries; the rest get a sensible
// itinerary generated from their highlights. In Phase 4 all of this moves
// into the database (an ItineraryDay table linked to TourPackage).

const defaultInclusions = [
  'Hotel stays on twin-sharing basis',
  'Daily breakfast',
  'All transfers & sightseeing by private AC vehicle',
  'English/Hindi-speaking local guide',
  'Toll, parking & driver charges',
  '24×7 on-trip support',
]

const defaultExclusions = [
  'Flights or train tickets to the start city',
  'Monument entry fees & camera charges',
  'Lunch and dinner unless mentioned',
  'Personal expenses, tips & laundry',
  'Travel insurance',
]

type DetailOverrides = Partial<TourDetails> & Pick<TourDetails, 'overview' | 'itinerary'>

// ---------- Hand-written details for featured tours ----------

const handWritten: Record<string, DetailOverrides> = {
  'golden-triangle-delhi-agra-jaipur': {
    overview:
      "India's most famous circuit in six unhurried days. Wander Old Delhi's spice lanes, watch the Taj Mahal turn gold at sunrise, and climb the ramparts of Amber Fort — with comfortable hotels and an expert guide throughout.",
    startCity: 'New Delhi',
    endCity: 'Jaipur',
    bestTime: 'October to March',
    gallery: [
      unsplash('1548013146-72479768bada', 1400),
      unsplash('1564507592333-c60657eea523', 1400),
      unsplash('1477587458883-47145ed94245', 1400),
      unsplash('1599661046289-e31897846e41', 1400),
      unsplash('1532664189809-02133fee698d', 1400),
    ],
    itinerary: [
      { day: 1, title: 'Arrive in Delhi', description: 'Airport pickup and check-in. Evening walk at India Gate followed by a welcome dinner.', meals: ['Dinner'], stay: 'New Delhi' },
      { day: 2, title: 'Old & New Delhi', description: 'Rickshaw ride through Chandni Chowk, Jama Masjid and a guided food walk. Afternoon at Humayun’s Tomb and Qutub Minar.', meals: ['Breakfast'], stay: 'New Delhi' },
      { day: 3, title: 'Drive to Agra', description: 'Expressway drive to Agra. Visit Agra Fort and watch sunset over the Taj from Mehtab Bagh.', meals: ['Breakfast'], stay: 'Agra' },
      { day: 4, title: 'Taj Mahal sunrise & Fatehpur Sikri', description: 'Early-morning Taj Mahal visit, then on to the abandoned Mughal city of Fatehpur Sikri before driving to Jaipur.', meals: ['Breakfast'], stay: 'Jaipur' },
      { day: 5, title: 'The Pink City', description: 'Amber Fort, Hawa Mahal, City Palace and Jantar Mantar, with free time in the Johari Bazaar.', meals: ['Breakfast', 'Dinner'], stay: 'Jaipur' },
      { day: 6, title: 'Departure', description: 'Breakfast and transfer to Jaipur airport or railway station.', meals: ['Breakfast'] },
    ],
  },
  'kerala-backwaters-munnar': {
    overview:
      "Tea-carpeted hills, spice gardens and a night drifting on the backwaters. This trip shows Kerala's green heart at a gentle pace — perfect for couples, families and first-timers to South India.",
    startCity: 'Kochi',
    endCity: 'Kochi',
    bestTime: 'September to March',
    gallery: [
      unsplash('1602216056096-3b40cc0c9944', 1400),
      unsplash('1593693397690-362cb9666fc2', 1400),
      unsplash('1506461883276-594a12b11cf3', 1400),
      unsplash('1590050752117-238cb0fb12b1', 1400),
    ],
    itinerary: [
      { day: 1, title: 'Arrive in Kochi', description: 'Pickup from Kochi airport. Evening stroll past the Chinese fishing nets and a Kathakali performance.', meals: ['Dinner'], stay: 'Fort Kochi' },
      { day: 2, title: 'Drive to Munnar', description: 'Scenic drive past waterfalls and spice plantations into the tea hills.', meals: ['Breakfast'], stay: 'Munnar' },
      { day: 3, title: 'Tea estates & Eravikulam', description: 'Guided tea-estate walk and factory visit, then Eravikulam National Park, home of the Nilgiri tahr.', meals: ['Breakfast'], stay: 'Munnar' },
      { day: 4, title: 'Thekkady spice country', description: 'Spice-garden tour and an optional bamboo-rafting trip on Periyar Lake.', meals: ['Breakfast'], stay: 'Thekkady' },
      { day: 5, title: 'Alleppey houseboat', description: 'Board a private houseboat and cruise the backwaters past villages and paddy fields. Kerala lunch and dinner on board.', meals: ['Breakfast', 'Lunch', 'Dinner'], stay: 'Houseboat' },
      { day: 6, title: 'Departure', description: 'Disembark after breakfast and transfer to Kochi airport.', meals: ['Breakfast'] },
    ],
  },
  'royal-rajasthan-forts-palaces': {
    overview:
      'Eight days through the land of maharajas: the Pink City, the Blue City and the City of Lakes, plus a night under the stars in the Thar desert.',
    startCity: 'Jaipur',
    endCity: 'Udaipur',
    bestTime: 'October to March',
    gallery: [
      unsplash('1599661046289-e31897846e41', 1400),
      unsplash('1477587458883-47145ed94245', 1400),
      unsplash('1602643163983-ed0babc39797', 1400),
    ],
    itinerary: [
      { day: 1, title: 'Arrive in Jaipur', description: 'Check in to a heritage haveli. Evening at Nahargarh Fort for city views.', meals: ['Dinner'], stay: 'Jaipur' },
      { day: 2, title: 'Jaipur forts & palaces', description: 'Amber Fort, City Palace, Hawa Mahal and a block-printing workshop.', meals: ['Breakfast'], stay: 'Jaipur' },
      { day: 3, title: 'To Pushkar', description: 'Drive to holy Pushkar; sunset aarti at the lake ghats.', meals: ['Breakfast'], stay: 'Pushkar' },
      { day: 4, title: 'Jodhpur, the Blue City', description: 'Mehrangarh Fort, Jaswant Thada and the old blue lanes.', meals: ['Breakfast'], stay: 'Jodhpur' },
      { day: 5, title: 'Thar desert camp', description: 'Jeep safari to the dunes, camel ride at sunset and folk music by the campfire.', meals: ['Breakfast', 'Dinner'], stay: 'Desert camp' },
      { day: 6, title: 'Ranakpur to Udaipur', description: 'Visit the marble Jain temples of Ranakpur en route to Udaipur.', meals: ['Breakfast'], stay: 'Udaipur' },
      { day: 7, title: 'City of Lakes', description: 'City Palace, Saheliyon ki Bari and a sunset boat ride on Lake Pichola.', meals: ['Breakfast', 'Dinner'], stay: 'Udaipur' },
      { day: 8, title: 'Departure', description: 'Transfer to Udaipur airport.', meals: ['Breakfast'] },
    ],
  },
  'leh-ladakh-bike-expedition': {
    overview:
      "Ride some of the world's highest motorable roads on a Royal Enfield, with a backup vehicle, mechanic and acclimatisation days built in. Challenging, unforgettable and fully supported.",
    startCity: 'Leh',
    endCity: 'Leh',
    bestTime: 'June to September',
    gallery: [
      unsplash('1581793745862-99fde7fa73d2', 1400),
      unsplash('1605649487212-47bdab064df7', 1400),
    ],
    inclusions: [
      'Royal Enfield 350cc with fuel',
      'Backup vehicle & on-road mechanic',
      'Camps and guesthouses on twin-sharing basis',
      'Breakfast and dinner daily',
      'Inner Line permits',
      'Experienced ride captain',
      'Oxygen cylinder & first-aid kit',
    ],
    exclusions: [
      'Flights to and from Leh',
      'Riding gear (helmet & jacket available on rent)',
      'Damage to motorcycle',
      'Lunch and personal expenses',
      'Travel insurance (strongly recommended)',
    ],
    itinerary: [
      { day: 1, title: 'Arrive in Leh', description: 'Airport pickup. Complete rest to acclimatise at 3,500 m.', meals: ['Dinner'], stay: 'Leh' },
      { day: 2, title: 'Acclimatisation & bike check', description: 'Short walk to Shanti Stupa, then collect bikes and take a test ride.', meals: ['Breakfast', 'Dinner'], stay: 'Leh' },
      { day: 3, title: 'Monasteries ride', description: 'Ride to Thiksey and Hemis monasteries along the Indus.', meals: ['Breakfast', 'Dinner'], stay: 'Leh' },
      { day: 4, title: 'Khardung La to Nubra', description: 'Cross Khardung La (5,359 m) to the sand dunes of Nubra Valley.', meals: ['Breakfast', 'Dinner'], stay: 'Nubra camp' },
      { day: 5, title: 'Nubra to Pangong', description: 'Off-road route via Shyok to the blue waters of Pangong Lake.', meals: ['Breakfast', 'Dinner'], stay: 'Pangong camp' },
      { day: 6, title: 'Pangong to Leh', description: 'Sunrise at the lake, then ride back over Chang La.', meals: ['Breakfast', 'Dinner'], stay: 'Leh' },
      { day: 7, title: 'Tso Moriri excursion', description: 'Long ride to the remote high-altitude lake of Tso Moriri.', meals: ['Breakfast', 'Dinner'], stay: 'Tso Moriri camp' },
      { day: 8, title: 'Return to Leh', description: 'Ride back to Leh; farewell dinner with the crew.', meals: ['Breakfast', 'Dinner'], stay: 'Leh' },
      { day: 9, title: 'Departure', description: 'Hand back the bikes and transfer to Leh airport.', meals: ['Breakfast'] },
    ],
  },
  'kashmir-paradise': {
    overview:
      'Shikara rides on Dal Lake, a night on a carved-wood houseboat, the Gulmarg gondola and the pine valleys of Pahalgam — Kashmir at its most romantic.',
    startCity: 'Srinagar',
    endCity: 'Srinagar',
    bestTime: 'March to October',
    gallery: [
      unsplash('1566837497312-7be7830ae9b1', 1400),
      unsplash('1595815771614-ade9d652a65d', 1400),
      unsplash('1598091383021-15ddea10925d', 1400),
    ],
    itinerary: [
      { day: 1, title: 'Arrive in Srinagar', description: 'Check in to a deluxe houseboat; sunset shikara ride on Dal Lake.', meals: ['Dinner'], stay: 'Houseboat' },
      { day: 2, title: 'Mughal gardens', description: 'Nishat Bagh, Shalimar Bagh and the Tulip Garden (in season).', meals: ['Breakfast', 'Dinner'], stay: 'Srinagar' },
      { day: 3, title: 'Gulmarg', description: 'Day trip to Gulmarg and the Gondola ride to Kongdoori.', meals: ['Breakfast', 'Dinner'], stay: 'Srinagar' },
      { day: 4, title: 'Pahalgam', description: 'Drive through saffron fields to Pahalgam in the Lidder valley.', meals: ['Breakfast', 'Dinner'], stay: 'Pahalgam' },
      { day: 5, title: 'Betaab & Aru valleys', description: 'Explore the meadows of Betaab Valley and Aru, then return to Srinagar.', meals: ['Breakfast', 'Dinner'], stay: 'Srinagar' },
      { day: 6, title: 'Departure', description: 'Transfer to Srinagar airport.', meals: ['Breakfast'] },
    ],
  },
  'andaman-island-hopper': {
    overview:
      "White sand, turquoise water and some of India's best snorkelling. Hop between Port Blair, Havelock and Neil Island by fast ferry, with beach time built into every day.",
    startCity: 'Port Blair',
    endCity: 'Port Blair',
    bestTime: 'October to May',
    gallery: [
      unsplash('1589979481223-deb893043163', 1400),
      unsplash('1586500036706-41963de24d8b', 1400),
    ],
    itinerary: [
      { day: 1, title: 'Arrive in Port Blair', description: 'Visit Corbyn’s Cove and the Cellular Jail light-and-sound show.', meals: ['Dinner'], stay: 'Port Blair' },
      { day: 2, title: 'Ferry to Havelock', description: 'Fast ferry to Havelock; afternoon at Radhanagar Beach, one of Asia’s best.', meals: ['Breakfast'], stay: 'Havelock' },
      { day: 3, title: 'Elephant Beach snorkelling', description: 'Boat to Elephant Beach for guided snorkelling over coral reefs.', meals: ['Breakfast'], stay: 'Havelock' },
      { day: 4, title: 'Neil Island', description: 'Ferry to Neil Island: Natural Bridge and Bharatpur Beach.', meals: ['Breakfast'], stay: 'Neil Island' },
      { day: 5, title: 'Back to Port Blair', description: 'Sunrise at Laxmanpur Beach, then ferry back to Port Blair.', meals: ['Breakfast', 'Dinner'], stay: 'Port Blair' },
      { day: 6, title: 'Departure', description: 'Transfer to Port Blair airport.', meals: ['Breakfast'] },
    ],
  },
}

// ---------- Generated details for the other tours ----------

function buildItinerary(tour: TourPackage, startCity: string): ItineraryDay[] {
  const { durationDays: days, highlights } = tour
  const highlightAt = (index: number) => highlights[index % highlights.length]

  return Array.from({ length: days }, (_, index): ItineraryDay => {
    const day = index + 1
    if (day === 1) {
      return {
        day,
        title: days <= 2 ? `Arrival & ${highlightAt(0)}` : `Arrive in ${startCity}`,
        description: `Meet your guide in ${startCity}, check in and settle in${days <= 2 ? `, then head out for ${highlightAt(0)}` : ' with a relaxed evening'}.`,
        meals: ['Dinner'],
        stay: startCity,
      }
    }
    if (day === days) {
      return {
        day,
        title: days <= 2 ? `${highlightAt(1)} & departure` : 'Departure',
        description: `After breakfast${days <= 2 ? ` and a final visit to ${highlightAt(1)}` : ''}, transfer to your onward station or airport.`,
        meals: ['Breakfast'],
      }
    }
    const highlight = highlightAt(day - 2)
    return {
      day,
      title: highlight,
      description: `A guided day centred on ${highlight}, with free time to explore at your own pace.`,
      meals: ['Breakfast'],
      stay: startCity,
    }
  })
}

export function getTourDetails(tour: TourPackage): TourDetails {
  const override = handWritten[tour.slug]
  const destination = getDestinationById(tour.destinationId)
  const startCity = override?.startCity ?? tour.location.split(/,|&/)[0].trim()

  // Use a Set to drop duplicate images (tour photo may equal destination photo).
  const fallbackGallery = [...new Set([tour.imageUrl, destination?.imageUrl].filter(Boolean) as string[])]

  return {
    overview:
      override?.overview ??
      `${tour.title} is a ${tour.durationDays}-day ${tour.category.toLowerCase()} trip covering ${tour.highlights.join(', ')}. Small groups, comfortable stays and a local guide make it easy to enjoy.`,
    startCity,
    endCity: override?.endCity ?? startCity,
    bestTime: override?.bestTime ?? 'October to March',
    gallery: override?.gallery ?? fallbackGallery,
    itinerary: override?.itinerary ?? buildItinerary(tour, startCity),
    inclusions: override?.inclusions ?? defaultInclusions,
    exclusions: override?.exclusions ?? defaultExclusions,
  }
}
