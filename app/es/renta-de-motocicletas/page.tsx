import type { Metadata } from 'next'
import MotorcycleRental from './MotorcycleRental'

export const metadata: Metadata = {
  title: 'Renta de motocicletas en San Miguel de Allende | Guey Tours',
  description: 'Renta de motocicletas en San Miguel de Allende con casco, seguro y tarifas flexibles. Recorre la ciudad a tu ritmo con Honda 150. ¡Reserva tu moto hoy!',
  keywords: ['Renta de motocicletas'],
  alternates: {
    canonical: 'https://www.gueytours.com/es/renta-de-motocicletas',
    languages: {
      'en': 'https://www.gueytours.com/motorcycle-rental',
      'es': 'https://www.gueytours.com/es/renta-de-motocicletas',
      'x-default': 'https://www.gueytours.com/motorcycle-rental',
    },
  },
}

export default function Page() {
  return <MotorcycleRental />
}
