import type { Destination, Region } from '../types'

// Dummy destinations for Phase 2 UI development (India-focused).
// In Phase 6 this data will come from GET /api/v1/destinations.
// Photos: Unsplash (free to use under the Unsplash License).

export const unsplash = (id: string, width = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`

export const regions: Region[] = ['North India', 'South India', 'West India', 'Himalayas', 'Islands']

export const destinations: Destination[] = [
  {
    id: 'dest-1',
    slug: 'kerala',
    name: 'Kerala',
    state: 'Kerala',
    country: 'India',
    region: 'South India',
    description: 'Palm-lined backwaters, misty tea hills and slow houseboat days.',
    imageUrl: unsplash('1593693397690-362cb9666fc2'),
  },
  {
    id: 'dest-2',
    slug: 'agra',
    name: 'Agra',
    state: 'Uttar Pradesh',
    country: 'India',
    region: 'North India',
    description: 'Home of the Taj Mahal and grand Mughal-era forts.',
    imageUrl: unsplash('1564507592333-c60657eea523'),
  },
  {
    id: 'dest-3',
    slug: 'jaipur',
    name: 'Jaipur',
    state: 'Rajasthan',
    country: 'India',
    region: 'North India',
    description: 'The Pink City of royal palaces, hilltop forts and bustling bazaars.',
    imageUrl: unsplash('1477587458883-47145ed94245'),
  },
  {
    id: 'dest-4',
    slug: 'ladakh',
    name: 'Ladakh',
    state: 'Ladakh',
    country: 'India',
    region: 'Himalayas',
    description: 'High-altitude passes, blue lakes and ancient Buddhist monasteries.',
    imageUrl: unsplash('1581793745862-99fde7fa73d2'),
  },
  {
    id: 'dest-5',
    slug: 'goa',
    name: 'Goa',
    state: 'Goa',
    country: 'India',
    region: 'West India',
    description: 'Golden beaches, Portuguese heritage and laid-back coastal life.',
    imageUrl: unsplash('1512343879784-a960bf40e7f2'),
  },
  {
    id: 'dest-6',
    slug: 'kashmir',
    name: 'Kashmir',
    state: 'Jammu & Kashmir',
    country: 'India',
    region: 'Himalayas',
    description: 'Shikara rides on Dal Lake and meadows ringed by snowy peaks.',
    imageUrl: unsplash('1595815771614-ade9d652a65d'),
  },
  {
    id: 'dest-7',
    slug: 'varanasi',
    name: 'Varanasi',
    state: 'Uttar Pradesh',
    country: 'India',
    region: 'North India',
    description: 'Sunrise boat rides and the evening Ganga aarti on ancient ghats.',
    imageUrl: unsplash('1561359313-0639aad49ca6'),
  },
  {
    id: 'dest-8',
    slug: 'andaman',
    name: 'Andaman Islands',
    state: 'Andaman & Nicobar',
    country: 'India',
    region: 'Islands',
    description: 'Turquoise water, white-sand beaches and world-class snorkelling.',
    imageUrl: unsplash('1586500036706-41963de24d8b'),
  },
  {
    id: 'dest-9',
    slug: 'manali-shimla',
    name: 'Manali & Shimla',
    state: 'Himachal Pradesh',
    country: 'India',
    region: 'Himalayas',
    description: 'Pine forests, rushing rivers, snow points and colonial hill towns.',
    imageUrl: unsplash('1609920658906-8223bd289001'),
  },
  {
    id: 'dest-10',
    slug: 'amritsar',
    name: 'Amritsar',
    state: 'Punjab',
    country: 'India',
    region: 'North India',
    description: 'The shimmering Golden Temple, langar and legendary Punjabi food.',
    imageUrl: unsplash('1514222134-b57cbb8ce073'),
  },
  {
    id: 'dest-11',
    slug: 'hampi',
    name: 'Hampi',
    state: 'Karnataka',
    country: 'India',
    region: 'South India',
    description: 'Boulder-strewn ruins of the mighty Vijayanagara empire.',
    imageUrl: unsplash('1620766182966-c6eb5ed2b788'),
  },
  {
    id: 'dest-12',
    slug: 'mysuru',
    name: 'Mysuru',
    state: 'Karnataka',
    country: 'India',
    region: 'South India',
    description: 'A glittering royal palace, silk, sandalwood and nearby Coorg coffee hills.',
    imageUrl: unsplash('1590766940554-634a7ed41450'),
  },
]

export function getDestinationById(id: string): Destination | undefined {
  return destinations.find((destination) => destination.id === id)
}
