import type { Metadata } from 'next'
import ToursGuanajuatoContent from './ToursGuanajuatoContent'

export const metadata: Metadata = {
  title: 'Tours en Guanajuato y rutas de aventura | Guey Tours',
  description: 'Tours en Guanajuato llenos de adrenalina en San Miguel de Allende. Recorridos guiados en cuatrimotos, UTV y todoterreno con equipo incluido. ¡Contáctanos!',
  keywords: ['tours en guanajuato'],
  alternates: {
    canonical: 'https://gueytours.com/es/tours-en-guanajuato',
    languages: {
      'en': 'https://gueytours.com/tours-guanajuato',
      'es': 'https://gueytours.com/es/tours-en-guanajuato',
      'x-default': 'https://gueytours.com/tours-guanajuato',
    },
  },
}

export default function Page() {
  return <ToursGuanajuatoContent />
}
