import type { Metadata } from 'next'
import SanMiguelContent from './Offroad'

export const metadata: Metadata = {
  title: 'Aventura todoterreno en Guanajuato y más rutas | Guey Tours',
  description: 'Aventura todoterreno en San Miguel de Allende, Guanajuato. Tours guiados, renta de cuatrimoto y vehículos lado a lado con equipo incluido. ¡Reserva aquí!',
  keywords: ['aventura todoterreno'],
  alternates: {
    canonical: 'https://gueytours.com/es/aventura-todoterreno',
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