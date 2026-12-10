'use client'

import { useLang } from '@/lib/i18n'
import { useState } from 'react'
import { MapPin, Mail, Phone, ExternalLink } from 'lucide-react'
import Image from 'next/image'
import Navbares from '@/components/Navbares'   // <-- NUEVO: Menú multilenguaje
import FooterEs from '@/components/FooterEs' // <-- NUEVO: Footer en español

export default function ToursCuatrimotoContent() {
  const { lang } = useLang()

  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 5000)
  }

const [openIndex, setOpenIndex] = useState<number | null>(null)
  const toggle = (i: number) => setOpenIndex(prev => prev === i ? null : i)

  
  return (
    <>
      <Navbares 
        esHref="/es/tours-en-cuatrimoto" 
        enHref="/tours-in-cuatrimoto" 
        lang="es"
      />
      <main style={{
        background: 'var(--dark, #0b0b0b)',
        minHeight: '100vh',
        paddingTop: '11rem',
        paddingBottom: '5rem'
      }}>
        {/* Contenido principal con ancho equilibrado */}
        <div style={{
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '0 2rem',
          color: '#fff',
          fontFamily: 'sans-serif',
          textAlign: 'left'
        }}>

          <div style={{
  position: 'relative',
  width: '100vw',
  left: '50%',
  right: '50%',
  marginLeft: '-50vw',
  marginRight: '-50vw',
  height: '75vh',
  minHeight: '450px',
  marginBottom: '4rem',
  overflow: 'hidden'
}}>
  <img 
    src="/images/SEO-ES/Tours en cuatrimoto para vivir la aventura en San Miguel de Allende.webp" 
    alt="Foto de turista disfrutando tours en cuatrimoto para vivir la aventura en San Miguel de Allende" 
    title=" Tours en cuatrimoto para vivir la aventura en San Miguel de Allende"
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }}
  />
  <div style={{
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%)',
    zIndex: 1
  }} />
</div>
         {/* Encabezado estilo galería */}
<div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
  <div style={{
    color: 'var(--orange, #d97736)',
    fontFamily: 'var(--font-heading)',
    fontSize: '0.9rem',
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    marginBottom: '0.5rem'
  }}>
    --- Aventura en San Miguel de Allende ---
  </div>
  
  <h1 style={{
    fontFamily: 'var(--font-heading)',
    fontSize: 'clamp(1.8rem, 4vw, 3rem)',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: '#fff',
    margin: '0 0 0.8rem 0',
    wordBreak: 'break-word',
  }}>
    Tours en cuatrimoto | Aventura en San Miguel de Allende
  </h1>

  <div style={{
    width: '120px',
    height: '2px',
    background: 'var(--orange, #d97736)',
    margin: '0 auto',
    boxShadow: '0 0 10px var(--orange, #d97736)'
  }} />
</div>

{/* Sección de texto unificada y optimizada para móviles */}
<div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', lineHeight: 1.7, fontSize: '1.1rem', color: 'rgba(255,255,255,0.85)' }}>
  <p style={{ margin: 0, wordBreak: 'break-word' }}>
    Si buscas salir de lo convencional en tu próxima escapada, nuestros tours en cuatrimoto son la mejor manera de sentir la adrenalina en San Miguel de Allende. 
  </p>

  <p style={{ margin: 0, wordBreak: 'break-word' }}>
    En <a href="https://www.gueytours.com/" style={{ color: 'var(--orange, #d97736)', textDecoration: 'none', fontWeight: 'bold' }}>Guey Tours</a> diseñamos rutas llenas de emoción para que explores caminos rurales, cañadas y paisajes naturales que no aparecen en las guías tradicionales, combinando diversión, historia y contacto directo con el entorno.
  </p>
</div>

{/* Botón de contacto */}
<div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
  <a 
    href="https://www.gueytours.com/contact" 
    style={{
      display: 'inline-block',
      background: 'transparent',
      color: 'var(--orange, #d97736)',
      border: '2px solid var(--orange, #d97736)',
      padding: '0.75rem 2.5rem',
      borderRadius: '50px',
      fontWeight: 'bold',
      fontFamily: 'var(--font-heading)',
      textDecoration: 'none',
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      transition: 'all 0.3s ease',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.background = 'var(--orange, #d97736)';
      e.currentTarget.style.color = '#fff';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = 'transparent';
      e.currentTarget.style.color = 'var(--orange, #d97736)';
    }}
  >
    Reserva tu aventura ahora
  </a>
</div>




          
 {/* Segunda sección: Dos columnas responsivas (Texto H2 + Imagen) */}
<div style={{
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '2.5rem',
  marginTop: '5rem',
  background: 'rgba(255, 255, 255, 0.02)',
  padding: 'clamp(1.5rem, 4vw, 3rem)', // Se adapta en móviles para no desbordar
  borderRadius: '16px',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  boxSizing: 'border-box',
  width: '100%',
  overflow: 'hidden'
}}>
  {/* Columna de Texto H2 y Párrafos */}
  <div style={{ 
    flex: '1 1 280px', 
    minWidth: 0, // Evita desbordamientos en grid/flex con textos largos
    display: 'flex', 
    flexDirection: 'column', 
    gap: '1.2rem' 
  }}>
    <h2 style={{
      fontFamily: 'var(--font-heading)',
      fontSize: 'clamp(1.5rem, 3vw, 1.8rem)',
      color: 'var(--orange, #d97736)',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      margin: 0,
      wordBreak: 'break-word'
    }}>
      Vive San Miguel de Allende en cuatrimoto
    </h2>

    {/* NUEVO PÁRRAFO ABAJO DEL H2 */}
    <p style={{ margin: 0, lineHeight: 1.7, color: 'rgba(255,255,255,0.85)', fontSize: '1.05rem', wordBreak: 'break-word' }}>
      Subirte a una de nuestras cuatrimotos en San Miguel de Allende transforma por completo tu visita. Lejos de los recorridos turísticos habituales por el centro, nuestros recorridos en cuatrimoto te llevan por miradores naturales, los alrededores de la Presa Allende y antiguos vestigios históricos donde el aire fresco y la naturaleza son protagonistas.
    </p>

    {/* TUS 3 PÁRRAFOS ORIGINALES */}
    <p style={{ margin: 0, lineHeight: 1.7, color: 'rgba(255,255,255,0.85)', fontSize: '1.05rem', wordBreak: 'break-word' }}>
     Es una aventura en cuatrimoto diseñada para que disfrutes cada kilómetro con libertad, emoción y vistas inigualables.
    </p>
  </div>

  {/* Columna de la Imagen (Adaptada y fluida para móviles) */}
  <div style={{ flex: '1 1 280px', minWidth: 0, width: '100%' }}>
    <div style={{
      width: '100%',
      height: '320px',
      position: 'relative',
      borderRadius: '12px',
      overflow: 'hidden',
      border: '1px solid rgba(255,255,255,0.1)',
      boxShadow: '0 8px 24px rgba(0,0,0,0.5)'
    }}>
      <Image
        src="/images/SEO-ES/Amigos disfrutando tours en cuatrimoto por San Miguel de Allende.webp" 
        alt=" Foto de un grupo de amigos disfrutando tours en cuatrimoto por San Miguel de Allende"
        title="Amigos disfrutando tours en cuatrimoto por San Miguel de Allende"
        fill
        style={{ objectFit: 'cover' }}
      />
    </div>
  </div>
</div>


        
      {/* INICIO SECTION - TOUR EN CUATRIMOTO EN SAN MIGUEL DE ALLENDE (BENTO COMPACTO) */}
<section
  style={{
    padding: 'clamp(3rem, 5vw, 4.5rem) clamp(1rem, 3vw, 2rem)',
    background: '#0b0b0b',
    color: '#fff',
    fontFamily: 'sans-serif',
    position: 'relative',
    boxSizing: 'border-box',
    overflow: 'hidden',
    width: '100%'
  }}
>
  <style>{`
    .atv_bento_grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 1.25rem;
      max-width: 1160px;
      margin: 0 auto;
      box-sizing: border-box;
      width: 100%;
    }
    @media (min-width: 768px) {
      .atv_bento_grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @media (min-width: 1024px) {
      .atv_bento_grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
      .atv_bento_wide {
        grid-column: span 2;
      }
    }
  `}</style>

  <div style={{ maxWidth: '1160px', margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
    {/* Título H2 y Párrafo Introductorio */}
    <div style={{ textAlign: 'center', marginBottom: '2.5rem', boxSizing: 'border-box' }}>
      <h2
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(2.2rem, 4vw, 3rem)',
          color: 'var(--orange, #d97736)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          margin: '0 0 0.85rem 0',
          lineHeight: 1.2,
          wordBreak: 'break-word'
        }}
      >
        Tour en cuatrimoto en San Miguel de Allende
      </h2>
      <div
        style={{
          width: '80px',
          height: '3px',
          background: 'var(--orange, #d97736)',
          margin: '0 auto 1.5rem auto',
          boxShadow: '0 0 12px var(--orange, #d97736)'
        }}
      />
      <p
        style={{
          fontFamily: 'sans-serif',
          fontStyle: 'normal',
          fontWeight: '400',
          color: 'rgba(255, 255, 255, 0.85)',
          fontSize: '18px',
          lineHeight: '30px',
          maxWidth: '860px',
          margin: '0 auto',
          wordBreak: 'break-word'
        }}
      >
        Cada tour en cuatrimotos en San Miguel de Allende está pensado para brindarte una experiencia completa, cómoda y segura dentro de nuestra oferta de tours en San Miguel de Allende:
      </p>
    </div>

    {/* Imagen Superior Panorámica Compacta */}
    <div
      style={{
        maxWidth: '1160px',
        margin: '0 auto 2rem auto',
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(217, 119, 54, 0.08) 100%)',
        border: '1px solid rgba(217, 119, 54, 0.35)',
        borderRadius: '16px',
        padding: '0.75rem',
        boxShadow: '0 14px 32px rgba(0,0,0,0.5)',
        boxSizing: 'border-box',
        width: '100%'
      }}
    >
      <div
        style={{
          borderRadius: '11px',
          overflow: 'hidden',
          background: '#000',
          width: '100%',
          boxSizing: 'border-box'
        }}
      >
        <img
          src="/images/SEO-ES/Familia recorriendo San Miguel de Allende gracias a los tours en cuatrimoto.webp"
          alt="Foto de una familia recorriendo San Miguel de Allende gracias a los tours en cuatrimoto"
          title="Familia recorriendo San Miguel de Allende gracias a los tours en cuatrimoto"
          style={{
            display: 'block',
            width: '100%',
            height: 'clamp(190px, 24vw, 290px)',
            objectFit: 'cover',
            objectPosition: 'center',
            boxSizing: 'border-box'
          }}
        />
      </div>
    </div>

    {/* Cuadrícula Bento Compacta de 5 Puntos (Reduce el scroll vertical) */}
    <div className="atv_bento_grid">
      {/* 1. ¿Qué incluye? (Ocupa 2 columnas en escritorio para equilibrar la fila) */}
      <div
        className="atv_bento_wide"
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(217, 119, 54, 0.07) 100%)',
          borderRadius: '14px',
          border: '1px solid rgba(217, 119, 54, 0.35)',
          padding: '1.35rem 1.5rem',
          boxShadow: '0 10px 24px rgba(0,0,0,0.45)',
          boxSizing: 'border-box',
          minWidth: 0
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.2rem',
            fontWeight: '400',
            color: 'var(--orange, #d97736)',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            margin: '0 0 0.45rem 0',
            lineHeight: 1.3,
            wordBreak: 'break-word'
          }}
        >
          ¿Qué incluye?
        </h3>
        <p
          style={{
            fontFamily: 'sans-serif',
            fontStyle: 'normal',
            fontWeight: '400',
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: '17px',
            lineHeight: '30px',
            margin: 0,
            wordBreak: 'break-word'
          }}
        >
          Cuatrimoto de último modelo, casco certificado, equipo de protección, seguro de gastos médicos, agua y fotografías de cortesía tomadas por tu guía.
        </p>
      </div>

      {/* 2. Duración */}
      <div
        style={{
          background: '#161616',
          borderRadius: '14px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          padding: '1.35rem 1.5rem',
          boxShadow: '0 10px 24px rgba(0,0,0,0.45)',
          boxSizing: 'border-box',
          minWidth: 0
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.2rem',
            fontWeight: '400',
            color: '#fff',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            margin: '0 0 0.45rem 0',
            lineHeight: 1.3,
            wordBreak: 'break-word'
          }}
        >
          Duración
        </h3>
        <p
          style={{
            fontFamily: 'sans-serif',
            fontStyle: 'normal',
            fontWeight: '400',
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: '17px',
            lineHeight: '30px',
            margin: 0,
            wordBreak: 'break-word'
          }}
        >
          Contamos con salidas de 2 a 3 horas según la ruta elegida.
        </p>
      </div>

      {/* 3. Tipo de recorrido */}
      <div
        style={{
          background: '#161616',
          borderRadius: '14px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          padding: '1.35rem 1.5rem',
          boxShadow: '0 10px 24px rgba(0,0,0,0.45)',
          boxSizing: 'border-box',
          minWidth: 0
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.2rem',
            fontWeight: '400',
            color: '#fff',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            margin: '0 0 0.45rem 0',
            lineHeight: 1.3,
            wordBreak: 'break-word'
          }}
        >
          Tipo de recorrido
        </h3>
        <p
          style={{
            fontFamily: 'sans-serif',
            fontStyle: 'normal',
            fontWeight: '400',
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: '17px',
            lineHeight: '30px',
            margin: 0,
            wordBreak: 'break-word'
          }}
        >
          Travesías dinámicas por caminos de terracería, veredas rocosas, cruces de arroyo y tramos con lodo en temporada de lluvias.
        </p>
      </div>

      {/* 4. Acompañamiento */}
      <div
        style={{
          background: '#161616',
          borderRadius: '14px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          padding: '1.35rem 1.5rem',
          boxShadow: '0 10px 24px rgba(0,0,0,0.45)',
          boxSizing: 'border-box',
          minWidth: 0
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.2rem',
            fontWeight: '400',
            color: '#fff',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            margin: '0 0 0.45rem 0',
            lineHeight: 1.3,
            wordBreak: 'break-word'
          }}
        >
          Acompañamiento
        </h3>
        <p
          style={{
            fontFamily: 'sans-serif',
            fontStyle: 'normal',
            fontWeight: '400',
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: '17px',
            lineHeight: '30px',
            margin: 0,
            wordBreak: 'break-word'
          }}
        >
          Un guía local bilingüe lidera todo el paseo en cuatrimoto, ajustando el ritmo del grupo y brindando asistencia constante.
        </p>
      </div>

      {/* 5. Requisitos */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(217, 119, 54, 0.07) 100%)',
          borderRadius: '14px',
          border: '1px solid rgba(217, 119, 54, 0.35)',
          padding: '1.35rem 1.5rem',
          boxShadow: '0 10px 24px rgba(0,0,0,0.45)',
          boxSizing: 'border-box',
          minWidth: 0
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.2rem',
            fontWeight: '400',
            color: 'var(--orange, #d97736)',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            margin: '0 0 0.45rem 0',
            lineHeight: 1.3,
            wordBreak: 'break-word'
          }}
        >
          Requisitos
        </h3>
        <p
          style={{
            fontFamily: 'sans-serif',
            fontStyle: 'normal',
            fontWeight: '400',
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: '17px',
            lineHeight: '30px',
            margin: 0,
            wordBreak: 'break-word'
          }}
        >
          Seguir las indicaciones de seguridad y recibir nuestra inducción básica previa a la salida.
        </p>
      </div>
    </div>
  </div>
</section>
{/* FIN SECTION - TOUR EN CUATRIMOTO EN SAN MIGUEL DE ALLENDE */}


          

          
          
          
          
{/* Inicio de section rent (Renta de cuatrimotos en San Miguel de Allende) */}
<section
  style={{
    padding: 'clamp(3.5rem, 6vw, 6.5rem) clamp(0.85rem, 3vw, 1.5rem)',
    marginTop: '3rem',
    background: 'linear-gradient(180deg, rgba(217, 119, 54, 0.03) 0%, #0b0b0b 100%)',
    color: '#fff',
    fontFamily: 'sans-serif',
    position: 'relative',
    boxSizing: 'border-box',
    overflow: 'hidden',
    width: '100%'
  }}
>
  <style>{`
    .rent_container {
      max-width: 1100px;
      margin: 0 auto;
      box-sizing: border-box;
      width: 100%;
    }
    .rent_card_main {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(217, 119, 54, 0.05) 100%);
      border: 1px solid rgba(217, 119, 54, 0.25);
      border-radius: 18px;
      padding: clamp(1.35rem, 4vw, 3.5rem);
      box-shadow: 0 20px 40px rgba(0,0,0,0.6);
      box-sizing: border-box;
      width: 100%;
      min-width: 0;
    }
    .rent_points_stack {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
      margin-top: 1.75rem;
      width: 100%;
      box-sizing: border-box;
    }
    .rent_point_box {
      background: rgba(0, 0, 0, 0.45);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-left: 4px solid var(--orange, #d97736);
      border-radius: 12px;
      padding: clamp(1.15rem, 3vw, 1.65rem);
      box-sizing: border-box;
      width: 100%;
      min-width: 0;
    }
    @media (min-width: 768px) {
      .rent_card_main {
        border-radius: 24px;
      }
      .rent_point_box {
        border-radius: 14px;
      }
    }
  `}</style>

  <div className="rent_container">
    {/* Título H2 */}
    <div style={{ textAlign: 'center', marginBottom: 'clamp(2.25rem, 5vw, 3.5rem)', boxSizing: 'border-box' }}>
      <h2
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(1.85rem, 4vw, 3rem)',
          color: 'var(--orange, #d97736)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          margin: '0 0 1rem 0',
          lineHeight: 1.2,
          wordBreak: 'break-word'
        }}
      >
        Renta de cuatrimotos en San Miguel de Allende
      </h2>
      <div
        style={{
          width: '80px',
          height: '3px',
          background: 'var(--orange, #d97736)',
          margin: '0 auto',
          boxShadow: '0 0 12px var(--orange, #d97736)'
        }}
      />
    </div>

    {/* Contenedor Principal */}
    <div className="rent_card_main">
      {/* Párrafo Introductorio */}
      <p
        style={{
          fontFamily: 'sans-serif',
          fontStyle: 'normal',
          fontWeight: '400',
          color: 'rgba(255, 255, 255, 0.9)',
          fontSize: '17px',
          lineHeight: '30px',
          margin: 0,
          wordBreak: 'break-word',
          textAlign: 'left'
        }}
      >
        Si ya conoces la región y prefieres marcar tu propio ritmo sin itinerario fijo, también ponemos a tu alcance nuestro servicio de renta cuatrimotos San Miguel de allende (modalidad de  <a href="https://www.gueytours.com/atv-rentals" style={{ color: 'var(--orange, #d97736)', textDecoration: 'none', fontWeight: 'bold' }}>renta de ATV</a>).
      </p>

      {/* Bloques de Contenido */}
      <div className="rent_points_stack">
        <div className="rent_point_box">
          <p
            style={{
              fontFamily: 'sans-serif',
              fontStyle: 'normal',
              fontWeight: '400',
              color: 'rgba(255, 255, 255, 0.85)',
              fontSize: '17px',
              lineHeight: '30px',
              margin: 0,
              wordBreak: 'break-word'
            }}
          >
            A diferencia de una excursión en cuatrimoto guiada (donde nosotros planificamos la ruta y te acompañamos paso a paso), la renta te permite explorar de manera independiente por el tiempo contratado.
          </p>
        </div>

        <div className="rent_point_box">
          <p
            style={{
              fontFamily: 'sans-serif',
              fontStyle: 'normal',
              fontWeight: '400',
              color: 'rgba(255, 255, 255, 0.85)',
              fontSize: '17px',
              lineHeight: '30px',
              margin: 0,
              wordBreak: 'break-word'
            }}
          >
            Solo debes considerar el respeto a las zonas permitidas, el cuidado responsable de la unidad y el uso obligatorio del equipo de seguridad que te entregamos al iniciar.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
{/* Fin de section rent */}

          
    
   {/* Inicio de section exp (¿Qué necesitas para hacer un tour en cuatrimoto?) */}
<section
  style={{
    padding: 'clamp(3.5rem, 6vw, 6rem) clamp(1rem, 3vw, 1.5rem)',
    marginTop: '3rem',
    backgroundColor: '#0b0b0b',
    backgroundImage:
      'linear-gradient(180deg, rgba(11, 11, 11, 0.84) 0%, rgba(11, 11, 11, 0.9) 100%), url("/images/SEO-ES/Joven disfrutando de tours en cuatrimoto por San Miguel de Allende.webp")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    color: '#fff',
    fontFamily: 'sans-serif',
    position: 'relative',
    boxSizing: 'border-box',
    overflow: 'hidden',
    width: '100%'
  }}
>
  <style>{`
    .exp_grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 1.5rem;
      max-width: 1120px;
      margin: 0 auto;
      box-sizing: border-box;
      width: 100%;
    }
    @media (min-width: 768px) {
      .exp_grid {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
      }
    }
    @media (min-width: 1024px) {
      .exp_grid {
        grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
      }
    }
    .exp_card {
      background: linear-gradient(135deg, rgba(20, 20, 20, 0.86) 0%, rgba(217, 119, 54, 0.14) 100%);
      border: 1px solid rgba(217, 119, 54, 0.35);
      border-radius: 16px;
      padding: clamp(1.5rem, 3vw, 2rem);
      box-shadow: 0 12px 30px rgba(0,0,0,0.55);
      backdrop-filter: blur(6px);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      box-sizing: border-box;
      width: 100%;
      min-width: 0;
      transition: transform 0.3s ease, border-color 0.3s ease;
    }
    .exp_card:hover {
      transform: translateY(-4px);
      border-color: rgba(217, 119, 54, 0.65);
    }
  `}</style>

  <div
    style={{
      maxWidth: '1120px',
      margin: '0 auto',
      width: '100%',
      boxSizing: 'border-box',
      position: 'relative',
      zIndex: 1
    }}
  >
    {/* Título H2 y Párrafo Introductorio */}
    <div style={{ textAlign: 'center', marginBottom: '3.5rem', boxSizing: 'border-box' }}>
      <h2
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          color: 'var(--orange, #d97736)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          margin: '0 0 1rem 0',
          lineHeight: 1.2,
          wordBreak: 'break-word'
        }}
      >
        ¿Qué necesitas para hacer un tour en cuatrimoto?
      </h2>
      <div
        style={{
          width: '80px',
          height: '3px',
          background: 'var(--orange, #d97736)',
          margin: '0 auto 2rem auto',
          boxShadow: '0 0 12px var(--orange, #d97736)'
        }}
      />
      <p
        style={{
          fontFamily: 'sans-serif',
          fontStyle: 'normal',
          fontWeight: '400',
          color: 'rgba(255, 255, 255, 0.9)',
          fontSize: '18px',
          lineHeight: '30px',
          maxWidth: '860px',
          margin: '0 auto',
          wordBreak: 'break-word'
        }}
      >
        Para disfrutar nuestras experiencias al aire libre y actividades de aventura con total tranquilidad, toma en cuenta las siguientes recomendaciones antes de iniciar:
      </p>
    </div>

    {/* Cuadrícula de 5 Recomendaciones */}
    <div className="exp_grid">
      {/* Tarjeta 1: Edad mínima */}
      <div className="exp_card">
        <div>
          <span
            style={{
              display: 'inline-block',
              padding: '0.3rem 0.8rem',
              background: 'rgba(217, 119, 54, 0.18)',
              color: 'var(--orange, #d97736)',
              borderRadius: '20px',
              fontSize: '0.8rem',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '1rem',
              border: '1px solid rgba(217, 119, 54, 0.4)'
            }}
          >
            Edad
          </span>
          <h3
            style={{
              color: '#fff',
              fontSize: '1.3rem',
              fontWeight: '400',
              margin: '0 0 0.85rem 0',
              fontFamily: 'var(--font-heading)',
              wordBreak: 'break-word',
              textTransform: 'uppercase',
              lineHeight: 1.3
            }}
          >
            Edad mínima
          </h3>
          <p
            style={{
              fontFamily: 'sans-serif',
              fontStyle: 'normal',
              fontWeight: '400',
              color: 'rgba(255, 255, 255, 0.88)',
              fontSize: '17px',
              lineHeight: '30px',
              margin: 0,
              wordBreak: 'break-word'
            }}
          >
            16 años para conducir (menores de edad pueden participar como acompañantes supervisados según la unidad).
          </p>
        </div>
      </div>

      {/* Tarjeta 2: Licencia de conducir */}
      <div className="exp_card">
        <div>
          <span
            style={{
              display: 'inline-block',
              padding: '0.3rem 0.8rem',
              background: 'rgba(217, 119, 54, 0.18)',
              color: 'var(--orange, #d97736)',
              borderRadius: '20px',
              fontSize: '0.8rem',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '1rem',
              border: '1px solid rgba(217, 119, 54, 0.4)'
            }}
          >
            Requisitos
          </span>
          <h3
            style={{
              color: '#fff',
              fontSize: '1.3rem',
              fontWeight: '400',
              margin: '0 0 0.85rem 0',
              fontFamily: 'var(--font-heading)',
              wordBreak: 'break-word',
              textTransform: 'uppercase',
              lineHeight: 1.3
            }}
          >
            Licencia de conducir
          </h3>
          <p
            style={{
              fontFamily: 'sans-serif',
              fontStyle: 'normal',
              fontWeight: '400',
              color: 'rgba(255, 255, 255, 0.88)',
              fontSize: '17px',
              lineHeight: '30px',
              margin: 0,
              wordBreak: 'break-word'
            }}
          >
            Contar con licencia vigente o identificación oficial y firmar la responsiva correspondiente.
          </p>
        </div>
      </div>

      {/* Tarjeta 3: Equipo de seguridad */}
      <div className="exp_card">
        <div>
          <span
            style={{
              display: 'inline-block',
              padding: '0.3rem 0.8rem',
              background: 'rgba(217, 119, 54, 0.18)',
              color: 'var(--orange, #d97736)',
              borderRadius: '20px',
              fontSize: '0.8rem',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '1rem',
              border: '1px solid rgba(217, 119, 54, 0.4)'
            }}
          >
            Protección
          </span>
          <h3
            style={{
              color: '#fff',
              fontSize: '1.3rem',
              fontWeight: '400',
              margin: '0 0 0.85rem 0',
              fontFamily: 'var(--font-heading)',
              wordBreak: 'break-word',
              textTransform: 'uppercase',
              lineHeight: 1.3
            }}
          >
            Equipo de seguridad
          </h3>
          <p
            style={{
              fontFamily: 'sans-serif',
              fontStyle: 'normal',
              fontWeight: '400',
              color: 'rgba(255, 255, 255, 0.88)',
              fontSize: '17px',
              lineHeight: '30px',
              margin: 0,
              wordBreak: 'break-word'
            }}
          >
            Nosotros te proporcionamos casco, lentes protectores y equipo certificado obligatorio.
          </p>
        </div>
      </div>

      {/* Tarjeta 4: Vestimenta recomendada */}
      <div className="exp_card">
        <div>
          <span
            style={{
              display: 'inline-block',
              padding: '0.3rem 0.8rem',
              background: 'rgba(217, 119, 54, 0.18)',
              color: 'var(--orange, #d97736)',
              borderRadius: '20px',
              fontSize: '0.8rem',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '1rem',
              border: '1px solid rgba(217, 119, 54, 0.4)'
            }}
          >
            Ropa
          </span>
          <h3
            style={{
              color: '#fff',
              fontSize: '1.3rem',
              fontWeight: '400',
              margin: '0 0 0.85rem 0',
              fontFamily: 'var(--font-heading)',
              wordBreak: 'break-word',
              textTransform: 'uppercase',
              lineHeight: 1.3
            }}
          >
            Vestimenta recomendada
          </h3>
          <p
            style={{
              fontFamily: 'sans-serif',
              fontStyle: 'normal',
              fontWeight: '400',
              color: 'rgba(255, 255, 255, 0.88)',
              fontSize: '17px',
              lineHeight: '30px',
              margin: 0,
              wordBreak: 'break-word'
            }}
          >
            Ropa cómoda que puedas ensuciar, calzado cerrado (tenis o botas), bloqueador solar y chamarra ligera según el clima.
          </p>
        </div>
      </div>

      {/* Tarjeta 5: Consideraciones previas */}
      <div className="exp_card">
        <div>
          <span
            style={{
              display: 'inline-block',
              padding: '0.3rem 0.8rem',
              background: 'rgba(217, 119, 54, 0.18)',
              color: 'var(--orange, #d97736)',
              borderRadius: '20px',
              fontSize: '0.8rem',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '1rem',
              border: '1px solid rgba(217, 119, 54, 0.4)'
            }}
          >
            Llegada
          </span>
          <h3
            style={{
              color: '#fff',
              fontSize: '1.3rem',
              fontWeight: '400',
              margin: '0 0 0.85rem 0',
              fontFamily: 'var(--font-heading)',
              wordBreak: 'break-word',
              textTransform: 'uppercase',
              lineHeight: 1.3
            }}
          >
            Consideraciones previas
          </h3>
          <p
            style={{
              fontFamily: 'sans-serif',
              fontStyle: 'normal',
              fontWeight: '400',
              color: 'rgba(255, 255, 255, 0.88)',
              fontSize: '17px',
              lineHeight: '30px',
              margin: 0,
              wordBreak: 'break-word'
            }}
          >
            Llegar 15 minutos antes para realizar el registro y la prueba práctica de manejo.
          </p>
        </div>
      </div>
    </div>

    {/* Metadatos accesibles de la imagen de fondo */}
    <span
      title="Joven disfrutando de tours en cuatrimoto por San Miguel de Allende"
      aria-label="Fotografía de una joven disfrutando de tours en cuatrimoto por San Miguel de Allende"
      style={{
        position: 'absolute',
        width: '1px',
        height: '1px',
        padding: 0,
        margin: '-1px',
        overflow: 'hidden',
        clip: 'rect(0, 0, 0, 0)',
        whiteSpace: 'nowrap',
        border: 0
      }}
    >
      Fotografía de una joven disfrutando de tours en cuatrimoto por San Miguel de Allende
    </span>
  </div>
</section>
{/* Fin de section exp */}


          

          

          

      {/* INICIO SECTION 5 */}
<section
  style={{
    padding: 'clamp(3.5rem, 6vw, 6rem) clamp(1rem, 3vw, 2rem)',
    background: '#0b0b0b',
    color: '#fff',
    fontFamily: 'sans-serif',
    position: 'relative',
    boxSizing: 'border-box',
    overflow: 'hidden',
    width: '100%'
  }}
>
  <style>{`
    .s5_grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 1.5rem;
      max-width: 1100px;
      margin: 0 auto 3.5rem auto;
      box-sizing: border-box;
      width: 100%;
    }
    @media (min-width: 768px) {
      .s5_grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 2rem;
      }
    }
    @media (min-width: 1024px) {
      .s5_grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
    .s5_card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(217, 119, 54, 0.08) 100%);
      border: 1px solid rgba(217, 119, 54, 0.35);
      border-radius: 16px;
      padding: clamp(1.4rem, 3.5vw, 2.25rem);
      display: flex;
      flex-direction: column;
      gap: 1rem;
      box-shadow: 0 15px 35px rgba(0,0,0,0.6);
      box-sizing: border-box;
      width: 100%;
      min-width: 0;
    }
    .s5_card_dark {
      background: #000;
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 16px;
      padding: clamp(1.4rem, 3.5vw, 2.25rem);
      display: flex;
      flex-direction: column;
      gap: 1rem;
      box-shadow: 0 15px 35px rgba(0,0,0,0.6);
      box-sizing: border-box;
      width: 100%;
      min-width: 0;
    }
    .s5_cta_btn {
      display: inline-block;
      background: var(--orange, #d97736);
      color: #ffffff;
      font-family: var(--font-heading);
      font-size: 1.05rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      font-weight: 700;
      padding: 0.95rem 2rem;
      border-radius: 50px;
      text-decoration: none;
      box-shadow: 0 8px 20px rgba(217, 119, 54, 0.4);
      transition: all 0.3s ease;
      max-width: 100%;
      box-sizing: border-box;
      word-break: break-word;
    }
    .s5_cta_btn:hover {
      opacity: 0.92;
      transform: translateY(-2px);
    }
  `}</style>

  <div style={{ maxWidth: '1100px', margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
    {/* Título H2 y Párrafo Introductorio */}
    <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 5vw, 4rem)', boxSizing: 'border-box' }}>
      <h2
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          color: 'var(--orange, #d97736)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          margin: '0 0 1rem 0',
          lineHeight: 1.2,
          wordBreak: 'break-word'
        }}
      >
        ¿Por qué hacer un tour en cuatrimoto con Guey Tours?
      </h2>
      <div
        style={{
          width: '80px',
          height: '3px',
          background: 'var(--orange, #d97736)',
          margin: '0 auto 2rem auto',
          boxShadow: '0 0 12px var(--orange, #d97736)'
        }}
      />
      <p
        style={{
          fontFamily: 'sans-serif',
          fontStyle: 'normal',
          fontWeight: '400',
          color: 'rgba(255, 255, 255, 0.85)',
          fontSize: '18px',
          lineHeight: '30px',
          maxWidth: '800px',
          margin: '0 auto',
          wordBreak: 'break-word'
        }}
      >
        En{' '}
        <a
          href="https://www.gueytours.com/"
          style={{ color: 'var(--orange, #d97736)', textDecoration: 'none' }}
        >
          Guey Tours,
        </a>{' '}
        te ofrecemos la mejor experiencia todoterreno:
      </p>
    </div>

    {/* Cuadrícula de 5 Razones */}
    <div className="s5_grid">
      {/* 1. Conocimiento de las rutas */}
      <div className="s5_card">
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.3rem',
            fontWeight: '400',
            color: 'var(--orange, #d97736)',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            margin: 0,
            lineHeight: 1.3,
            borderBottom: '1px solid rgba(217, 119, 54, 0.25)',
            paddingBottom: '0.75rem',
            wordBreak: 'break-word'
          }}
        >
          Conocimiento de las rutas
        </h3>
        <p
          style={{
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: '17px',
            lineHeight: '30px',
            margin: 0,
            wordBreak: 'break-word'
          }}
        >
          Operamos hasta 6 rutas en cuatrimoto distintas para mostrarte rincones exclusivos de San Miguel de Allende.
        </p>
      </div>

      {/* 2. Experiencia en aventura */}
      <div className="s5_card_dark">
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.3rem',
            fontWeight: '400',
            color: '#fff',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            margin: 0,
            lineHeight: 1.3,
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            paddingBottom: '0.75rem',
            wordBreak: 'break-word'
          }}
        >
          Experiencia en aventura
        </h3>
        <p
          style={{
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: '17px',
            lineHeight: '30px',
            margin: 0,
            wordBreak: 'break-word'
          }}
        >
          Nuestro equipo local bilingüe convierte cada salida en una vivencia auténtica y divertida.
        </p>
      </div>

      {/* 3. Seguridad garantizada */}
      <div className="s5_card">
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.3rem',
            fontWeight: '400',
            color: 'var(--orange, #d97736)',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            margin: 0,
            lineHeight: 1.3,
            borderBottom: '1px solid rgba(217, 119, 54, 0.25)',
            paddingBottom: '0.75rem',
            wordBreak: 'break-word'
          }}
        >
          Seguridad garantizada
        </h3>
        <p
          style={{
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: '17px',
            lineHeight: '30px',
            margin: 0,
            wordBreak: 'break-word'
          }}
        >
          Seguro médico incluido, capacitación previa y protocolos estrictos en cada trayecto.
        </p>
      </div>

      {/* 4. Flota de última generación */}
      <div className="s5_card_dark">
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.3rem',
            fontWeight: '400',
            color: '#fff',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            margin: 0,
            lineHeight: 1.3,
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            paddingBottom: '0.75rem',
            wordBreak: 'break-word'
          }}
        >
          Flota de última generación
        </h3>
        <p
          style={{
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: '17px',
            lineHeight: '30px',
            margin: 0,
            wordBreak: 'break-word'
          }}
        >
          Contamos con vehículos todo terreno constantemente renovados y con mantenimiento riguroso.
        </p>
      </div>

      {/* 5. Atención personalizada */}
      <div className="s5_card">
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.3rem',
            fontWeight: '400',
            color: 'var(--orange, #d97736)',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            margin: 0,
            lineHeight: 1.3,
            borderBottom: '1px solid rgba(217, 119, 54, 0.25)',
            paddingBottom: '0.75rem',
            wordBreak: 'break-word'
          }}
        >
          Atención personalizada
        </h3>
        <p
          style={{
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: '17px',
            lineHeight: '30px',
            margin: 0,
            wordBreak: 'break-word'
          }}
        >
          Nos adaptamos a parejas, grupos de amigos o familias para que vivas una jornada inolvidable.
        </p>
      </div>
    </div>

    {/* Botón de Llamado a la Acción (CTA) */}
    <div style={{ textAlign: 'center', boxSizing: 'border-box' }}>
      <a
        href="https://api.whatsapp.com/send/?phone=5214151090021&text=Hi%21+I%27d+like+to+reserve+an+ATV+tour.+Could+you+let+me+know+availability%3F&type=phone_number&app_absent=0"
        target="_blank"
        rel="noopener noreferrer"
        className="s5_cta_btn"
      >
        Reserva tu tour en ATV
      </a>
    </div>
  </div>
</section>
{/* FIN SECTION 5 */}


          {/* INICIO SECTION CTA - RESERVA TU TOUR EN CUATRIMOTO */}
<section
  style={{
    padding: 'clamp(3.5rem, 6vw, 6rem) clamp(1rem, 3vw, 2rem)',
    marginTop: '3rem',
    background: 'linear-gradient(180deg, #0b0b0b 0%, rgba(217, 119, 54, 0.08) 100%)',
    color: '#fff',
    fontFamily: 'sans-serif',
    position: 'relative',
    boxSizing: 'border-box',
    overflow: 'hidden',
    width: '100%'
  }}
>
  <style>{`
    .cta_atv_card {
      max-width: 960px;
      margin: 0 auto;
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(217, 119, 54, 0.1) 100%);
      border: 1px solid rgba(217, 119, 54, 0.35);
      border-radius: 20px;
      padding: clamp(2rem, 5vw, 3.75rem) clamp(1.25rem, 4vw, 3rem);
      box-shadow: 0 20px 45px rgba(0, 0, 0, 0.65);
      text-align: center;
      box-sizing: border-box;
      width: 100%;
      min-width: 0;
    }
    .cta_atv_btn {
      display: inline-block;
      background: var(--orange, #d97736);
      color: #ffffff;
      font-family: var(--font-heading);
      font-size: clamp(0.95rem, 2.5vw, 1.1rem);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      font-weight: 700;
      padding: 1rem 2.25rem;
      border-radius: 50px;
      text-decoration: none;
      box-shadow: 0 10px 24px rgba(217, 119, 54, 0.4);
      transition: transform 0.3s ease, opacity 0.3s ease;
      max-width: 100%;
      box-sizing: border-box;
      word-break: break-word;
    }
    .cta_atv_btn:hover {
      opacity: 0.92;
      transform: translateY(-2px);
    }
  `}</style>

  <div className="cta_atv_card">
    <h2
      style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'clamp(1.95rem, 4vw, 3rem)',
        color: 'var(--orange, #d97736)',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        margin: '0 0 1rem 0',
        lineHeight: 1.2,
        wordBreak: 'break-word'
      }}
    >
      Reserva tu tour en cuatrimoto
    </h2>

    <div
      style={{
        width: '80px',
        height: '3px',
        background: 'var(--orange, #d97736)',
        margin: '0 auto 1.75rem auto',
        boxShadow: '0 0 12px var(--orange, #d97736)'
      }}
    />

    <p
      style={{
        fontFamily: 'sans-serif',
        fontStyle: 'normal',
        fontWeight: '400',
        color: 'rgba(255, 255, 255, 0.88)',
        fontSize: '18px',
        lineHeight: '30px',
        maxWidth: '760px',
        margin: '0 auto 2.25rem auto',
        wordBreak: 'break-word'
      }}
    >
      ¿Listo para acelerar por los mejores senderos de San Miguel de Allende? Escríbenos hoy mismo, elige tu horario y asegura tu lugar.
    </p>

    <div style={{ boxSizing: 'border-box', width: '100%' }}>
      <a
        href="https://api.whatsapp.com/send/?phone=5214151090021&text=Hi%21+I%27d+like+to+reserve+the+Honda+150+Motorbike.+Could+you+let+me+know+availability%3F&type=phone_number&app_absent=0"
        target="_blank"
        rel="noopener noreferrer"
        className="cta_atv_btn"
      >
        Contáctanos por WhatsApp
      </a>
    </div>
  </div>
</section>
{/* FIN SECTION CTA - RESERVA TU TOUR EN CUATRIMOTO */}


          



       {/* --- OCTAVA SECCIÓN: Preguntas Frecuentes (FAQ) --- */}
<section
  id="faq"
  style={{
    background: 'var(--dark, #0b0b0b)',
    padding: 'clamp(3.5rem, 6vw, 6rem) 0 clamp(2.5rem, 4vw, 4rem) 0',
    position: 'relative',
    boxSizing: 'border-box',
    overflow: 'hidden',
    width: '100%'
  }}
>
  {/* Fondo con brillo sutil */}
  <div
    style={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: 'min(600px, 100vw)',
      height: 'min(600px, 100vw)',
      background: 'radial-gradient(circle, rgba(232,84,26,0.05) 0%, transparent 70%)',
      pointerEvents: 'none'
    }}
  />

  <div
    style={{
      maxWidth: '860px',
      margin: '0 auto',
      padding: '0 clamp(1rem, 3vw, 2rem)',
      position: 'relative',
      zIndex: 1,
      boxSizing: 'border-box',
      width: '100%'
    }}
  >
    {/* Encabezado */}
    <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 5vw, 4rem)', boxSizing: 'border-box' }}>
      <div
        style={{
          fontFamily: 'var(--font-heading)',
          color: 'var(--orange, #d97736)',
          fontSize: '0.85rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          marginBottom: '0.5rem',
          wordBreak: 'break-word'
        }}
      >
        ——— ¿Tienes preguntas? ———
      </div>
      <h2
        className="section-heading"
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(1.9rem, 4vw, 2.85rem)',
          color: 'var(--orange, #d97736)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          margin: 0,
          lineHeight: 1.2,
          wordBreak: 'break-word'
        }}
      >
        Preguntas frecuentes sobre tours en cuatrimoto
      </h2>
      <div className="section-divider" style={{ marginTop: '1rem' }} />
    </div>

    {/* Acordeón de Preguntas */}
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', width: '100%', boxSizing: 'border-box' }}>
      {[
        {
          q: '¿Necesito saber manejar cuatrimoto para tomar el tour en San Miguel de Allende?',
          a: 'No necesitas experiencia previa. Nuestras cuatrimotos son automáticas y muy fáciles de operar; además, antes de iniciar la ruta te damos una capacitación práctica para que conduzcas con total confianza.'
        },
        {
          q: '¿Pueden viajar dos personas en una misma cuatrimoto?',
          a: 'Sí, contamos con unidades biplaza diseñadas para transportar cómodamente al conductor y un acompañante, ideales para parejas o para viajar con niños mayores de edad permitida bajo supervisión.'
        },
        {
          q: '¿Qué diferencia hay entre el tour guiado en cuatrimoto y la renta de ATV?',
          a: 'En el tour guiado vas acompañado por uno de nuestros guías locales certificados que lidera la ruta, te lleva a miradores ocultos y toma fotos de cortesía; en la renta de ATV tú decides tu propio recorrido libremente durante las horas contratadas.'
        },
        {
          q: '¿Cuál es el horario de atención y cómo puedo reservar mi tour en cuatrimoto?',
          a: 'Atendemos todos los días de 9:00 a. m. a 5:00 p. m. Puedes reservar directamente por WhatsApp o en nuestro sitio web y pagar con efectivo, tarjeta o transferencia bancaria.'
        }
      ].map((faq, i) => {
        const isOpen = openIndex === i;

        return (
          <div
            key={i}
            style={{
              background: isOpen ? 'rgba(217, 119, 54, 0.08)' : 'rgba(255, 255, 255, 0.03)',
              border: `1px solid ${isOpen ? 'rgba(217, 119, 54, 0.45)' : 'rgba(255, 255, 255, 0.08)'}`,
              borderRadius: '12px',
              transition: 'background 0.3s, border-color 0.3s',
              boxSizing: 'border-box',
              width: '100%',
              minWidth: 0,
              overflow: 'hidden'
            }}
          >
            <button
              type="button"
              onClick={() => toggle(i)}
              aria-expanded={isOpen}
              style={{
                width: '100%',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 'clamp(1.1rem, 3vw, 1.4rem) clamp(1.1rem, 3.5vw, 1.75rem)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                textAlign: 'left',
                boxSizing: 'border-box'
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: 'clamp(0.98rem, 2.2vw, 1.08rem)',
                  letterSpacing: '0.02em',
                  color: isOpen ? 'var(--orange, #d97736)' : '#ffffff',
                  transition: 'color 0.3s',
                  lineHeight: 1.4,
                  wordBreak: 'break-word',
                  minWidth: 0
                }}
              >
                {faq.q}
              </span>

              <span
                style={{
                  flexShrink: 0,
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  border: `1.5px solid ${isOpen ? 'var(--orange, #d97736)' : 'rgba(255,255,255,0.28)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isOpen ? 'var(--orange, #d97736)' : 'rgba(255,255,255,0.6)',
                  fontSize: '1.2rem',
                  lineHeight: 1,
                  transition: 'border-color 0.3s, color 0.3s, transform 0.3s',
                  transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                  fontWeight: 300
                }}
              >
                +
              </span>
            </button>

            <div
              style={{
                overflow: 'hidden',
                maxHeight: isOpen ? '460px' : '0',
                transition: 'max-height 0.4s ease'
              }}
            >
              <p
                style={{
                  color: 'rgba(255, 255, 255, 0.85)',
                  fontSize: '17px',
                  lineHeight: '30px',
                  padding: '0 clamp(1.1rem, 3.5vw, 1.75rem) clamp(1.15rem, 3vw, 1.5rem)',
                  margin: 0,
                  fontFamily: 'sans-serif',
                  wordBreak: 'break-word'
                }}
              >
                {faq.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  </div>
</section>
{/* --- OCTAVA SECCIÓN: Preguntas Frecuentes (FAQ) --- */}

          

         

          {/* --- DÉCIMA SECCIÓN: Contacto y Formulario --- */}
      <section
        id="contact"
        style={{
          background: 'var(--dark, #0b0b0b)',
          padding: '6rem 0',
          position: 'relative',
        }}
      >
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'linear-gradient(90deg, transparent, var(--orange, #d97736), transparent)',
        }} />

        <div style={{ maxWidth: '1300px', margin: '0 auto', padding: '0 2rem' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="section-heading" style={{ color: '#fff', fontFamily: 'var(--font-heading)' }}>
              {lang === 'es' ? 'Contáctanos' : 'Get in touch'}
            </h2>
            <div className="section-divider" style={{ marginTop: '1rem' }} />
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '5rem',
            alignItems: 'start',
          }}
          className="contact-grid"
          >
            {/* Info side */}
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
                {[
                  {
                    icon: MapPin,
                    label: lang === 'es' ? 'Calle Refugio Sur #52, Colonia San Antonio, San Miguel de Allende, Guanajuato, Mexico' : 'Calle Refugio Sur #52, Colonia San Antonio, San Miguel de Allende, Guanajuato, Mexico',
                  },
                  {
                    icon: Mail,
                    label: 'gueycuatritours@gmail.com',
                    href: 'mailto:gueycuatritours@gmail.com',
                  },
                  {
                    icon: Phone,
                    label: '+52 1 415 109 0021',
                    href: 'tel:+5214151090021',
                  },
                ].map((item, i) => {
                  const Icon = item.icon
                  return (
                    <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                      <div style={{
                        width: '44px',
                        height: '44px',
                        background: 'var(--orange, #d97736)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        marginTop: '0.1rem',
                        borderRadius: '4px',
                      }}>
                        <Icon size={18} color="white" />
                      </div>
                      {item.href ? (
                        <a href={item.href} style={{
                          color: 'rgba(255,255,255,0.75)',
                          textDecoration: 'none',
                          fontSize: '0.95rem',
                          lineHeight: 1.5,
                          paddingTop: '0.6rem',
                          transition: 'color 0.2s',
                        }}
                        onMouseEnter={e => { (e.target as HTMLElement).style.color = 'var(--orange, #d97736)' }}
                        onMouseLeave={e => { (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.75)' }}
                        >
                          {item.label}
                        </a>
                      ) : (
                        <span style={{
                          color: 'rgba(255,255,255,0.75)',
                          fontSize: '0.95rem',
                          lineHeight: 1.5,
                          paddingTop: '0.6rem',
                        }}>
                          {item.label}
                        </span>
                      )}
                    </div>
                  )
                })}

                <a
                  href="https://www.google.com/maps/place/Tours+en+cuatrimoto+ATV+San+Miguel+Allende+Guey+Tours/@20.9073889,-100.7531316,17z/data=!3m1!4b1!4m6!3m5!1s0x842b51bb20a11cff:0x815817733a05fa9b!8m2!3d20.9073889!4d-100.7531316!16s%2Fg%2F11lhjy63cg?entry=ttu&g_ep=EgoyMDI2MDkwMi4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                  style={{ 
                    marginTop: '1rem', 
                    display: 'inline-flex', 
                    alignItems: 'center', 
                    gap: '0.5rem', 
                    width: 'fit-content',
                    padding: '0.75rem 1.5rem',
                    color: '#fff',
                    border: '1px solid var(--orange, #d97736)',
                    borderRadius: '4px',
                    textDecoration: 'none',
                    fontFamily: 'var(--font-heading)'
                  }}
                >
                  {lang === 'es' ? 'Ver en Google Maps' : 'View on Google Maps'} <ExternalLink size={14} />
                </a>
              </div>
            </div>

            {/* Form side */}
            <div>
              {sent ? (
                <div style={{
                  background: 'rgba(232,84,26,0.1)',
                  border: '1px solid var(--orange, #d97736)',
                  padding: '2rem',
                  textAlign: 'center',
                  borderRadius: '8px',
                }}>
                  <div style={{ fontFamily: 'var(--font-heading)', color: '#fff', fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                    ✓ {lang === 'es' ? '¡Mensaje enviado!' : 'Message sent!'}
                  </div>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
                    {lang === 'es' ? 'Nos pondremos en contacto contigo en menos de 24 horas.' : "We'll get back to you within 24 hours."}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                  <input
                    type="text"
                    placeholder={lang === 'es' ? 'Tu nombre' : 'Your Name'}
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    required
                    style={{
                      width: '100%',
                      padding: '0.9rem 1rem',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: 'white',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.9rem',
                      outline: 'none',
                      borderRadius: '2px',
                    }}
                    onFocus={e => { (e.target as HTMLElement).style.borderColor = 'var(--orange, #d97736)' }}
                    onBlur={e => { (e.target as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)' }}
                  />
                  <input
                    type="email"
                    placeholder={lang === 'es' ? 'Tu correo electrónico' : 'Your Email'}
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    required
                    style={{
                      width: '100%',
                      padding: '0.9rem 1rem',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: 'white',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.9rem',
                      outline: 'none',
                      borderRadius: '2px',
                    }}
                    onFocus={e => { (e.target as HTMLElement).style.borderColor = 'var(--orange, #d97736)' }}
                    onBlur={e => { (e.target as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)' }}
                  />
                  <textarea
                    placeholder={lang === 'es' ? 'Tu mensaje' : 'Your Message'}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    required
                    rows={5}
                    style={{
                      width: '100%',
                      padding: '0.9rem 1rem',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: 'white',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.9rem',
                      outline: 'none',
                      borderRadius: '2px',
                      resize: 'vertical',
                    }}
                    onFocus={e => { (e.target as HTMLElement).style.borderColor = 'var(--orange, #d97736)' }}
                    onBlur={e => { (e.target as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)' }}
                  />
                  <button type="submit" className="btn-orange" style={{ cursor: 'pointer', border: 'none', width: '100%', textAlign: 'center', padding: '1rem', borderRadius: '4px', fontWeight: 'bold' }}>
                    {lang === 'es' ? 'Enviar Mensaje' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <style jsx>{`
          @media (max-width: 768px) {
            .contact-grid {
              grid-template-columns: 1fr !important;
              gap: 3rem !important;
            }
          }
        `}</style>
      </section>
      {/* --- FIN DE LA DÉCIMA SECCIÓN --- */}

{/* --- DATOS ESTRUCTURADOS (SEO: FAQPage) --- */}
     {/* SCRIPT DE DATOS ESTRUCTURADOS JSON-LD PARA PREGUNTAS FRECUENTES (SEO FAQ SCHEMA) */}
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Necesito saber manejar cuatrimoto para tomar el tour en San Miguel de Allende?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No necesitas experiencia previa. Nuestras cuatrimotos son automáticas y muy fáciles de operar; además, antes de iniciar la ruta te damos una capacitación práctica para que conduzcas con total confianza."
          }
        },
        {
          "@type": "Question",
          "name": "¿Pueden viajar dos personas en una misma cuatrimoto?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí, contamos con unidades biplaza diseñadas para transportar cómodamente al conductor y un acompañante, ideales para parejas o para viajar con niños mayores de edad permitida bajo supervisión."
          }
        },
        {
          "@type": "Question",
          "name": "¿Qué diferencia hay entre el tour guiado en cuatrimoto y la renta de ATV?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "En el tour guiado vas acompañado por uno de nuestros guías locales certificados que lidera la ruta, te lleva a miradores ocultos y toma fotos de cortesía; en la renta de ATV tú decides tu propio recorrido libremente durante las horas contratadas."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuál es el horario de atención y cómo puedo reservar mi tour en cuatrimoto?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Atendemos todos los días de 9:00 a. m. a 5:00 p. m. Puedes reservar directamente por WhatsApp o en nuestro sitio web y pagar con efectivo, tarjeta o transferencia bancaria."
          }
        }
      ]
    })
  }}
/>
          

          {/* Aquí puedes seguir pegando los demás scripts de FAQPage, Breadcrumb, etc. con el mismo formato */}
          
          

          
        </div>
      </main>
      <FooterEs />
    </>
  )
}
