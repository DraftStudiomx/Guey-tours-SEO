import type { Metadata } from 'next'
import GuidedToursContent from './GuidedToursContent'

export const metadata: Metadata = {
  title: 'Guided Tours in San Miguel de Allende | Guey Tours',
  description: 'Guided tours in San Miguel de Allende with local experts. Explore nature trails, rural roads, and private experiences. Book your adventure today!',
  keywords: ['Guided Tours'],
  alternates: {
    canonical: 'https://www.gueytours.com/guided-tours',
    languages: {
      'en': 'https://www.gueytours.com/guided-tours',
      'es': 'https://www.gueytours.com/es/tours-guiados',
      'x-default': 'https://www.gueytours.com/guided-tours',
    },
  },
}

export default function Page() {
  return <GuidedToursContent />
}
