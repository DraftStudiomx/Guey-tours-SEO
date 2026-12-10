import type { Metadata } from 'next'
import Offroad from './Offroad'

export const metadata: Metadata = {
  title: 'Off-Road Tours in San Miguel de Allende | Guey Tours',
  description: 'Off-road adventure: Experience Guanajuato. Rent ATVs and Side-by-Sides with Guey Tours and explore hidden trails. Book your tour today!',
  keywords: ['off-road'],
  alternates: {
    canonical: 'https://gueytours.com/off-road',
    languages: {
      'en': 'https://gueytours.com/off-road',
      'es': 'https://gueytours.com/es/aventura-todoterreno',
      'x-default': 'https://gueytours.com/off-road',
    },
  },
}

export default function Page() {
  return <Offroad />
}
