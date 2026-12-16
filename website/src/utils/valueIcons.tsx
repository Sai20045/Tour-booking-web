import type { ReactNode } from 'react'
import { Compass, Heart, IndianRupee, Leaf, Map, ShieldCheck, Star, Users } from 'lucide-react'
import type { ValueIcon } from '../types'

// Maps the icon name stored with each company value (edited in the admin)
// to the icon that is shown on the website.
export const valueIcons: Record<ValueIcon, ReactNode> = {
  compass: <Compass />,
  rupee: <IndianRupee />,
  shield: <ShieldCheck />,
  leaf: <Leaf />,
  heart: <Heart />,
  star: <Star />,
  users: <Users />,
  map: <Map />,
}
