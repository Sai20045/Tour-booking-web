import type { Destination } from '../types'

// Dummy destinations for Phase 2 UI development (India-focused).
// In Phase 6 this data will come from GET /api/v1/destinations.
// Photos: Unsplash (free to use under the Unsplash License).

export const unsplash = (id: string, width = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`

export const destinations: Destination[] = [
  {
    id: 'dest-1',
    slug: 'kerala',
    name: 'Kerala',
    state: 'Kerala',
    country: 'India',
    description: 'Palm-lined backwaters, misty tea hills and slow houseboat days.',
    imageUrl: unsplash('1593693397690-362cb9666fc2'),
    tourCount: 14,
  },
  {
    id: 'dest-2',
    slug: 'agra',
    name: 'Agra',
    state: 'Uttar Pradesh',
    country: 'India',
    description: 'Home of the Taj Mahal and grand Mughal-era forts.',
    imageUrl: unsplash('1564507592333-c60657eea523'),
    tourCount: 9,
  },
  {
    id: 'dest-3',
    slug: 'jaipur',
    name: 'Jaipur',
    state: 'Rajasthan',
    country: 'India',
    description: 'The Pink City of royal palaces, hilltop forts and bustling bazaars.',
    imageUrl: unsplash('1477587458883-47145ed94245'),
    tourCount: 12,
  },
  {
    id: 'dest-4',
    slug: 'ladakh',
    name: 'Ladakh',
    state: 'Ladakh',
    country: 'India',
    description: 'High-altitude passes, blue lakes and ancient Buddhist monasteries.',
    imageUrl: unsplash('1581793745862-99fde7fa73d2'),
    tourCount: 8,
  },
  {
    id: 'dest-5',
    slug: 'goa',
    name: 'Goa',
    state: 'Goa',
    country: 'India',
    description: 'Golden beaches, Portuguese heritage and laid-back coastal life.',
    imageUrl: unsplash('1512343879784-a960bf40e7f2'),
    tourCount: 11,
  },
  {
    id: 'dest-6',
    slug: 'kashmir',
    name: 'Kashmir',
    state: 'Jammu & Kashmir',
    country: 'India',
    description: 'Shikara rides on Dal Lake and meadows ringed by snowy peaks.',
    imageUrl: unsplash('1595815771614-ade9d652a65d'),
    tourCount: 10,
  },
  {
    id: 'dest-7',
    slug: 'varanasi',
    name: 'Varanasi',
    state: 'Uttar Pradesh',
    country: 'India',
    description: 'Sunrise boat rides and the evening Ganga aarti on ancient ghats.',
    imageUrl: unsplash('1561359313-0639aad49ca6'),
    tourCount: 6,
  },
  {
    id: 'dest-8',
    slug: 'andaman',
    name: 'Andaman Islands',
    state: 'Andaman & Nicobar',
    country: 'India',
    description: 'Turquoise water, white-sand beaches and world-class snorkelling.',
    imageUrl: unsplash('1586500036706-41963de24d8b'),
    tourCount: 7,
  },
]
