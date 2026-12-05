import type { Destination } from '../types'

// Dummy destinations for Phase 2 UI development.
// In Phase 6 this data will come from GET /api/v1/destinations.
// Photos: Unsplash (free to use under the Unsplash License).

const unsplash = (id: string, width = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`

export const destinations: Destination[] = [
  {
    id: 'dest-1',
    slug: 'bali-indonesia',
    name: 'Bali',
    country: 'Indonesia',
    description: 'Lakeside temples, emerald rice terraces and slow island mornings.',
    imageUrl: unsplash('1537996194471-e657df975ab4'),
    tourCount: 12,
  },
  {
    id: 'dest-2',
    slug: 'santorini-greece',
    name: 'Santorini',
    country: 'Greece',
    description: 'Whitewashed villages perched above the deep-blue Aegean.',
    imageUrl: unsplash('1570077188670-e3a8d69ac5ff'),
    tourCount: 8,
  },
  {
    id: 'dest-3',
    slug: 'swiss-alps-switzerland',
    name: 'Swiss Alps',
    country: 'Switzerland',
    description: 'Waterfall valleys, alpine villages and crisp mountain air.',
    imageUrl: unsplash('1530122037265-a5f1f91d3b99'),
    tourCount: 10,
  },
  {
    id: 'dest-4',
    slug: 'kyoto-japan',
    name: 'Kyoto',
    country: 'Japan',
    description: 'Lantern-lit lanes, ancient pagodas and quiet tea houses.',
    imageUrl: unsplash('1493976040374-85c8e12f0c0e'),
    tourCount: 9,
  },
  {
    id: 'dest-5',
    slug: 'banff-canada',
    name: 'Banff',
    country: 'Canada',
    description: 'Glacier-fed lakes framed by the jagged Canadian Rockies.',
    imageUrl: unsplash('1503614472-8c93d56e92ce'),
    tourCount: 7,
  },
  {
    id: 'dest-6',
    slug: 'iceland',
    name: 'Iceland',
    country: 'Iceland',
    description: 'Moss-green canyons, black-sand beaches and the northern lights.',
    imageUrl: unsplash('1504893524553-b855bce32c67'),
    tourCount: 6,
  },
  {
    id: 'dest-7',
    slug: 'machu-picchu-peru',
    name: 'Machu Picchu',
    country: 'Peru',
    description: 'The lost Inca citadel high in the Andean cloud forest.',
    imageUrl: unsplash('1587595431973-160d0d94add1'),
    tourCount: 5,
  },
  {
    id: 'dest-8',
    slug: 'kerala-india',
    name: 'Kerala',
    country: 'India',
    description: 'Palm-lined backwaters explored by traditional houseboat.',
    imageUrl: unsplash('1602216056096-3b40cc0c9944'),
    tourCount: 11,
  },
]
