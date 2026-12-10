import type { Metadata } from 'next'
import UtvContent from './UtvContent'

export const metadata: Metadata = {
  title: 'UTV tours todoterreno en San Miguel de Allende | Guey Tours',
  description: 'UTV en San Miguel de Allende con Guey Tours. Vive rutas todoterreno, renta de ATV y RZR con guías expertos y equipo incluido. ¡Reserva tu tour hoy mismo!',
  keywords: ['utv'],
  alternates: {
    canonical: 'https://gueytours.com/es/utv',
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
