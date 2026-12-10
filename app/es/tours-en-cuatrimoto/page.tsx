import type { Metadata } from 'next'
import ToursCuatrimotoContent from './ToursCuatrimotoContent'

export const metadata: Metadata = {
  title: 'Tours en cuatrimoto en San Miguel de Allende | Guey Tours',
  description: 'Tours en cuatrimoto y renta de ATV en San Miguel de Allende con Guey Tours. Recorridos guiados, equipo de seguridad y guías bilingües. ¡Contáctanos hoy!',
  keywords: ['tours en cuatrimoto'],
  alternates: {
    canonical: 'https://gueytours.com/es/tours-en-cuatrimoto',
    languages: {
      'en': 'https://gueytours.com/tours-in-cuatrimoto',
      'es': 'https://gueytours.com/es/tours-en-cuatrimoto',
      'x-default': 'https://gueytours.com/tours-in-cuatrimoto',
    },
  },
}

export default function Page() {
  return <ToursCuatrimotoContent />
}
