import type { Metadata } from 'next'
import UtvContent from './UtvContent'

export const metadata: Metadata = {
  title: 'UTV Tours in San Miguel de Allende | Guey Tours',
  description: 'UTV tour: Explore San Miguel de Allende with Guey Tours. Rent 4x4 side-by-sides, conquer off-road routes, and book your ultimate outdoor adventure!',
  keywords: ['UTV'],
  alternates: {
    canonical: 'https://gueytours.com/utv',
    languages: {
      'en': 'https://gueytours.com/utv',
      'es': 'https://gueytours.com/es/utv',
      'x-default': 'https://gueytours.com/utv',
    },
  },
}

export default function Page() {
  return <UtvContent />
}
