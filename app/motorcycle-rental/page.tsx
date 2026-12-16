import type { Metadata } from 'next'
import motorcycleRental from './motorcycleRental'

export const metadata: Metadata = {
  title: 'Motorcycle Rentals in San Miguel de Allende | Guey Tours',
  description: 'Motorcycle rentals in San Miguel de Allende with a helmet, insurance, and flexible rates. Explore the city at your own pace on a Honda 150. Reserve your motorcycle today!',
  keywords: ['Motorcycle Rental'],
  alternates: {
    canonical: 'https://www.gueytours.com/motorcycle-rental',
    languages: {
      'en': 'https://www.gueytours.com/motorcycle-rental',
      'es': 'https://www.gueytours.com/es/renta-de-motocicletas',
      'x-default': 'https://www.gueytours.com/motorcycle-rental',
    },
  },
}

export default function Page() {
  return <motorcycleRental />
}
