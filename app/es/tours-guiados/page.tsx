import type { Metadata } from 'next'
import GuidedToursContent from './GuidedToursContent'

export const metadata: Metadata = {
  title: 'Tours guiados en San Miguel de Allende | Guey Tours',
  description: 'Tours guiados en San Miguel de Allende con expertos locales. Explora rutas naturales, caminos rurales y experiencias privadas. ¡Reserva tu aventura hoy!',
  keywords: ['Tours guiados'],
  alternates: {
    canonical: 'https://www.gueytours.com/tours-guiados',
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
