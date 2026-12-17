'use client'


import { useState } from 'react'
import { MapPin, Mail, Phone, ExternalLink } from 'lucide-react'
import Image from 'next/image'
import Navbares from '@/components/Navbares'   // <-- NUEVO: Menú multilenguaje
import FooterEs from '@/components/FooterEs' // <-- NUEVO: Footer en español

export default function Offroad() {
  const lang: string = 'es'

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
        esHref="/es/aventura-todoterreno" 
        enHref="/off-road" 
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
    src="/images/SEO-ES/Vehículos para una aventura todoterreno en San Miguel de Allende, Guanajuato.webp" 
    alt="Foto de varios vehículos para una aventura todoterreno en San Miguel de Allende, Guanajuato" 
    title="Vehículos para una aventura todoterreno en San Miguel de Allende, Guanajuato"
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
    --- ¡Prepárate para el viaje de tu vida!' ---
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
    Vehículos para una aventura todoterreno en San Miguel de Allende, Guanajuato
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
    
    Si buscas salir de la rutina y sentir la adrenalina al máximo, en <a href="https://www.gueytours.com/" style={{ color: 'var(--orange)', textDecoration: 'none !important', fontWeight: 'bold' }}>Guey Tours</a> diseñamos la mejor aventura todoterreno en San Miguel de Allende, Guanajuato. Te invitamos a vivir recorridos llenos de emoción donde tú tomas el control del camino para explorar paisajes naturales, cañadas y rincones históricos fuera del circuito turístico habitual. 
  </p>

  <p style={{ margin: 0, wordBreak: 'break-word' }}>
    Para lograrlo, ponemos a tu alcance una flota moderna de vehículos todoterreno y vehículos recreativos listos para cualquier desafío.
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
    Contáctanos
  </a>
</div>



          {/* Segunda sección: Tres tarjetas (Videos con Alt/Title + Títulos + Botones) */}
<div style={{ marginTop: '4rem' }}>
  {/* Título de la sección */}
  <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
    <h2 style={{
      fontFamily: 'var(--font-heading)',
      fontSize: 'clamp(2rem, 4vw, 2.5rem)',
      textTransform: 'uppercase',
      color: '#fff',
      letterSpacing: '0.05em',
      marginBottom: '0.5rem',
      wordBreak: 'break-word',
    }}>
      {lang === 'es' ? 'Nuestras Experiencias y Vehículos' : 'Our Experiences & Vehicles'}
    </h2>
    <div style={{
      width: '80px',
      height: '2px',
      background: 'var(--orange, #d97736)',
      margin: '0 auto',
      boxShadow: '0 0 8px var(--orange, #d97736)'
    }} />
  </div>

  {/* Contenedor de las 3 Tarjetas (Responsive Grid) */}
  <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
    padding: '0 1rem',
    maxWidth: '1200px',
    margin: '0 auto'
  }}>
    
    {/* --- TARJETA 1: Video Motorcycle --- */}
    <div style={{
      background: '#1a1a1a',
      borderRadius: '16px',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
    }}>
      <div style={{ width: '100%', height: '220px', background: '#000', position: 'relative' }}>
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          title={lang === 'es' ? 'Alquiler de motos todoterreno de Guey Tours' : 'Guey Tours Motorcycle Rentals for Off-Road'}
          aria-label={lang === 'es' ? 'Imagen de las motocicletas todoterreno de alquiler de Guey Tours sobre fondo negro.' : 'Image of Guey Tours Motorcycle Rentals for off-road with a black background'}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        >
          <source src="/images/SEO/Guey Tours Motorcycle Rentals for Off-Road.mp4" type="video/mp4" />
          Tu navegador no soporta videos.
        </video>
      </div>

      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
        <h3 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.4rem',
          color: '#fff',
          textTransform: 'uppercase',
          marginBottom: '1.5rem',
          wordBreak: 'break-word'
        }}>
          {lang === 'es' ? 'Renta de Motorcycle' : 'Motorcycle rentals'}
        </h3>

        <div>
          <a 
            href="https://www.gueytours.com/rentals/moto" 
            style={{
              display: 'block',
              textAlign: 'center',
              background: 'var(--orange, #d97736)',
              color: '#fff',
              padding: '0.75rem 1.5rem',
              borderRadius: '8px',
              fontWeight: 'bold',
              fontFamily: 'var(--font-heading)',
              textDecoration: 'none',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              transition: 'opacity 0.3s ease'
            }}
          >
            {lang === 'es' ? 'Ver Más' : 'View More'}
          </a>
        </div>
      </div>
    </div>


    {/* --- TARJETA 2: Video ATV --- */}
    <div style={{
      background: '#1a1a1a',
      borderRadius: '16px',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
    }}>
      <div style={{ width: '100%', height: '220px', background: '#000', position: 'relative' }}>
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          title={lang === 'es' ? 'Alquiler de cuatrimotos (ATV) de Guey Tours para rutas todoterreno' : 'ATV Rentals from Guey Tours for off-road '}
          aria-label={lang === 'es' ? 'Imagen de los vehículos todoterreno (ATV) de alquiler de Guey Tours para conducción fuera de carretera, con fondo negro.' : 'Image of the ATV Rentals from Guey Tours for off-road with a black background'}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        >
          <source src="/images/SEO/ATV Rentals from Guey Tours for off-road.mp4" type="video/mp4" />
          Tu navegador no soporta videos.
        </video>
      </div>

      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
        <h3 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.4rem',
          color: '#fff',
          textTransform: 'uppercase',
          marginBottom: '1.5rem',
          wordBreak: 'break-word'
        }}>
          {lang === 'es' ? 'Renta un ATV' : 'ATV rentals'}
        </h3>

        <div>
          <a 
            href="https://www.gueytours.com/rentals/atv" 
            style={{
              display: 'block',
              textAlign: 'center',
              background: 'var(--orange, #d97736)',
              color: '#fff',
              padding: '0.75rem 1.5rem',
              borderRadius: '8px',
              fontWeight: 'bold',
              fontFamily: 'var(--font-heading)',
              textDecoration: 'none',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              transition: 'opacity 0.3s ease'
            }}
          >
            {lang === 'es' ? 'Ver Más' : 'View More'}
          </a>
        </div>
      </div>
    </div>


    {/* --- TARJETA 3: Video RZR --- */}
    <div style={{
      background: '#1a1a1a',
      borderRadius: '16px',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
    }}>
      <div style={{ width: '100%', height: '220px', background: '#000', position: 'relative' }}>
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          title={lang === 'es' ? 'Alquiler de RZR de Guey Tours para rutas todoterreno' : 'RZR Rentals from Guey Tours for off-road'}
          aria-label={lang === 'es' ? 'Imagen de los RZR de alquiler de Guey Tours para conducción todoterreno, con fondo negro.' : 'Image of the RZR Rentals from Guey Tours for off-road with a black background'}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        >
          <source src="/images/SEO/RZR Rentals from Guey Tours for off-road.mp4" type="video/mp4" />
          Tu navegador no soporta videos.
        </video>
      </div>

      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
        <h3 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.4rem',
          color: '#fff',
          textTransform: 'uppercase',
          marginBottom: '1.5rem',
          wordBreak: 'break-word'
        }}>
          {lang === 'es' ? 'Tours en RZR' : 'RZR tours'}
        </h3>

        <div>
          <a 
            href="https://www.gueytours.com/rentals/defender" 
            style={{
              display: 'block',
              textAlign: 'center',
              background: 'var(--orange, #d97736)',
              color: '#fff',
              padding: '0.75rem 1.5rem',
              borderRadius: '8px',
              fontWeight: 'bold',
              fontFamily: 'var(--font-heading)',
              textDecoration: 'none',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              transition: 'opacity 0.3s ease'
            }}
          >
            {lang === 'es' ? 'Ver Más' : 'View More'}
          </a>
        </div>
      </div>
    </div>

  </div>
</div>
{/* Segunda sección: Tres tarjetas (Videos + Títulos + Botones) */}
          
          

          
          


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
     ¿Qué es una experiencia todoterreno?
    </h2>

    {/* NUEVO PÁRRAFO ABAJO DEL H2 */}
    <p style={{ margin: 0, lineHeight: 1.7, color: 'rgba(255,255,255,0.9)', fontSize: '1.05rem', wordBreak: 'break-word' }}>
      Una experiencia todoterreno consiste en conducir unidades diseñadas especialmente para superar superficies irregulares donde los automóviles convencionales no pueden avanzar. 
    </p>

    {/* TUS 3 PÁRRAFOS ORIGINALES */}
    <p style={{ margin: 0, lineHeight: 1.7, color: 'rgba(255,255,255,0.85)', fontSize: '1.05rem', wordBreak: 'break-word' }}>
      Mientras un trayecto tradicional se limita al asfalto liso y predecible, la conducción en terrenos difíciles te reta a dominar caminos de terracería, senderos rocosos, pendientes pronunciadas, cruces de agua y tramos con lodo según la temporada. 
    </p>

    <p style={{ margin: 0, lineHeight: 1.7, color: 'rgba(255,255,255,0.85)', fontSize: '1.05rem', wordBreak: 'break-word' }}>
     Es una aventura al aire libre que combina destreza al volante, contacto directo con la naturaleza y pura diversión.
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
        src="/images/SEO-ES/Familia viviendo una aventura todoterreno en las calles de San Miguel de Allende.webp" 
        alt="Fotografía de una familia viviendo una aventura todoterreno en las calles de San Miguel de Allende"
        title="Familia viviendo una aventura todoterreno en las calles de San Miguel de Allende"
        fill
        style={{ objectFit: 'cover' }}
      />
    </div>
  </div>
</div>


{/* Inicio de section: Renta de vehículos todoterreno para recorrer Guanajuato */}
<section
  style={{
    padding: 'clamp(3.5rem, 6vw, 6rem) clamp(1rem, 3vw, 1.5rem)',
    marginTop: '3rem',
    background: 'linear-gradient(180deg, #0b0b0b 0%, rgba(217, 119, 54, 0.04) 100%)',
    color: '#ffffff',
    fontFamily: 'sans-serif',
    position: 'relative',
    boxSizing: 'border-box',
    overflow: 'hidden',
    width: '100%'
  }}
>
  <div
    style={{
      maxWidth: '1140px',
      margin: '0 auto',
      width: '100%',
      boxSizing: 'border-box'
    }}
  >
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
        gap: 'clamp(2rem, 4vw, 3.5rem)',
        alignItems: 'start',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      {/* Columna izquierda: Título H2 arriba y párrafos abajo */}
      <div
        style={{
          minWidth: 0,
          boxSizing: 'border-box'
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.85rem, 3.8vw, 2.85rem)',
            color: '#d97736',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            margin: '0 0 1rem 0',
            lineHeight: 1.18
          }}
        >
          Renta de vehículos todoterreno para recorrer Guanajuato
        </h2>
        <div
          style={{
            width: '72px',
            height: '3px',
            background: 'var(--orange, #d97736)',
            margin: '0 0 1.75rem 0',
            boxShadow: '0 0 12px var(--orange, #d97736)'
          }}
        />
        <p
          style={{
            fontFamily: 'sans-serif',
            fontStyle: 'normal',
            fontWeight: '400',
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: 'clamp(1rem, 2vw, 18px)',
            lineHeight: 1.8,
            margin: '0 0 1.25rem 0'
          }}
        >
          Además de nuestras excursiones guiadas, ponemos a tu disposición la renta de vehículos todoterreno para que explores a tu propio ritmo en San Miguel de Allende.
        </p>
        <p
          style={{
            fontFamily: 'sans-serif',
            fontStyle: 'normal',
            fontWeight: '400',
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: 'clamp(1rem, 2vw, 18px)',
            lineHeight: 1.8,
            margin: 0
          }}
        >
          Este servicio está pensado tanto para viajeros que buscan independencia como para grupos de amigos o familias que desean compartir una actividad distinta durante su escapada de fin de semana.
        </p>
      </div>

      {/* Columna derecha: Bloques sin H3 */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          minWidth: 0,
          boxSizing: 'border-box'
        }}
      >
        {/* Bloque 01 */}
        <div
          style={{
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(217, 119, 54, 0.05) 100%)',
            border: '1px solid rgba(217, 119, 54, 0.32)',
            borderRadius: '16px',
            padding: 'clamp(1.5rem, 3vw, 2rem)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
            boxSizing: 'border-box',
            minWidth: 0
          }}
        >
          <div
            style={{
              display: 'inline-block',
              padding: '0.25rem 0.75rem',
              background: 'rgba(217, 119, 54, 0.15)',
              color: 'var(--orange, #d97736)',
              borderRadius: '20px',
              fontSize: '0.78rem',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '0.75rem',
              border: '1px solid rgba(217, 119, 54, 0.4)'
            }}
          >
            Opción 01
          </div>
          <div
            style={{
              color: '#ffffff',
              fontSize: '1.25rem',
              fontWeight: '400',
              margin: '0 0 0.75rem 0',
              fontFamily: 'var(--font-heading)',
              lineHeight: 1.3
            }}
          >
            ¿Qué incluye?
          </div>
          <p
            style={{
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '1rem',
              lineHeight: 1.65,
              margin: 0
            }}
          >
            Unidades de último modelo con mantenimiento riguroso, cascos certificados, equipo de protección y seguro de gastos médicos.
          </p>
        </div>

        {/* Bloque 02 */}
        <div
          style={{
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(217, 119, 54, 0.05) 100%)',
            border: '1px solid rgba(217, 119, 54, 0.32)',
            borderRadius: '16px',
            padding: 'clamp(1.5rem, 3vw, 2rem)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
            boxSizing: 'border-box',
            minWidth: 0
          }}
        >
          <div
            style={{
              display: 'inline-block',
              padding: '0.25rem 0.75rem',
              background: 'rgba(217, 119, 54, 0.15)',
              color: 'var(--orange, #d97736)',
              borderRadius: '20px',
              fontSize: '0.78rem',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '0.75rem',
              border: '1px solid rgba(217, 119, 54, 0.4)'
            }}
          >
            Opción 02
          </div>
          <div
            style={{
              color: '#ffffff',
              fontSize: '1.25rem',
              fontWeight: '400',
              margin: '0 0 0.75rem 0',
              fontFamily: 'var(--font-heading)',
              lineHeight: 1.3
            }}
          >
            Opciones para cada estilo:
          </div>
          <p
            style={{
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '1rem',
              lineHeight: 1.65,
              margin: 0
            }}
          >
            Puedes optar por la{' '}
            <a
              href="https://www.gueytours.com/es/renta-de-cuatrimoto"
              style={{ color: 'var(--orange)', textDecoration: 'none', fontWeight: 'bold' }}
            >
              renta de cuatrimoto
            </a>{' '}
            individual o elegir nuestros vehículos lado a lado (Side-by-Side), ideales para viajar acompañado con mayor comodidad y estabilidad.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
{/* Fin de section: Renta de vehículos todoterreno para recorrer Guanajuato */}


{/* Inicio de section: Conoce Guanajuato desde una perspectiva diferente */}
<section
  style={{
    padding: 'clamp(3.5rem, 6vw, 6rem) clamp(1rem, 3vw, 1.5rem)',
    marginTop: '3rem',
    background: 'linear-gradient(180deg, #0b0b0b 0%, rgba(217, 119, 54, 0.04) 100%)',
    color: '#ffffff',
    fontFamily: 'sans-serif',
    position: 'relative',
    boxSizing: 'border-box',
    overflow: 'hidden',
    width: '100%'
  }}
>
  <div
    style={{
      maxWidth: '1100px',
      margin: '0 auto',
      width: '100%',
      boxSizing: 'border-box'
    }}
  >
    {/* Imagen superior con alt y title */}
    <div
      style={{
        marginBottom: '2.5rem',
        borderRadius: '16px',
        overflow: 'hidden',
        border: '1px solid rgba(217, 119, 54, 0.32)',
        boxShadow: '0 15px 35px rgba(0,0,0,0.5)',
        boxSizing: 'border-box',
        width: '100%'
      }}
    >
      <img
        src="/images/SEO-ES/Aventura todoterreno por calles de San Miguel de Allende.webp"
        alt="Fotografía de una aventura todoterreno por calles de San Miguel de Allende"
        title="Aventura todoterreno por calles de San Miguel de Allende"
        style={{
          display: 'block',
          width: '100%',
          maxHeight: '460px',
          objectFit: 'cover',
          boxSizing: 'border-box'
        }}
      />
    </div>

    {/* Título H2 */}
    <div style={{ textAlign: 'center', marginBottom: '2.75rem' }}>
      <h2
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(1.85rem, 4vw, 3rem)',
          color: '#d97736',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          margin: '0 0 1rem 0',
          lineHeight: 1.2
        }}
      >
        Conoce Guanajuato desde una perspectiva diferente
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

    {/* Párrafos con acento sutil */}
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
        boxSizing: 'border-box',
        width: '100%'
      }}
    >
      <div
        style={{
          padding: '1.25rem 1.5rem',
          borderLeft: '3px solid rgba(217, 119, 54, 0.7)',
          background: 'rgba(255, 255, 255, 0.02)',
          borderRadius: '0 12px 12px 0',
          boxSizing: 'border-box'
        }}
      >
        <p
          style={{
            fontFamily: 'sans-serif',
            fontStyle: 'normal',
            fontWeight: '400',
            color: 'rgba(255, 255, 255, 0.88)',
            fontSize: 'clamp(1rem, 2vw, 18px)',
            lineHeight: 1.8,
            margin: 0
          }}
        >
          Nuestras rutas todoterreno te llevan lejos del tráfico para descubrir el lado más auténtico de San Miguel de Allende.
        </p>
      </div>

      <div
        style={{
          padding: '1.25rem 1.5rem',
          borderLeft: '3px solid rgba(217, 119, 54, 0.45)',
          background: 'rgba(255, 255, 255, 0.015)',
          borderRadius: '0 12px 12px 0',
          boxSizing: 'border-box'
        }}
      >
        <p
          style={{
            fontFamily: 'sans-serif',
            fontStyle: 'normal',
            fontWeight: '400',
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: 'clamp(1rem, 2vw, 18px)',
            lineHeight: 1.8,
            margin: 0
          }}
        >
          Recorrerás miradores naturales, alrededores de la Presa Allende y vestigios antiguos a los que pocos visitantes llegan.
        </p>
      </div>

      <div
        style={{
          padding: '1.25rem 1.5rem',
          borderLeft: '3px solid rgba(217, 119, 54, 0.7)',
          background: 'rgba(255, 255, 255, 0.02)',
          borderRadius: '0 12px 12px 0',
          boxSizing: 'border-box'
        }}
      >
        <p
          style={{
            fontFamily: 'sans-serif',
            fontStyle: 'normal',
            fontWeight: '400',
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: 'clamp(1rem, 2vw, 18px)',
            lineHeight: 1.8,
            margin: 0
          }}
        >
          Ya sea que viajes en pareja, con amigos o en familia, nuestros tours de aventura permiten realizar recorridos acompañados donde cada parada ofrece vistas espectaculares y momentos inolvidables.
        </p>
      </div>
    </div>
  </div>
</section>
{/* Fin de section: Conoce Guanajuato desde una perspectiva diferente */}          



{/* Inicio de section: ¿Por qué hacer un tour todoterreno con Guey Tours? */}
<section
  style={{
    padding: 'clamp(3.5rem, 6vw, 6rem) clamp(1rem, 3vw, 1.5rem)',
    marginTop: '3rem',
    background: 'linear-gradient(180deg, #0b0b0b 0%, rgba(217, 119, 54, 0.04) 100%)',
    color: '#ffffff',
    fontFamily: 'sans-serif',
    position: 'relative',
    boxSizing: 'border-box',
    overflow: 'hidden',
    width: '100%'
  }}
>
  <div
    style={{
      maxWidth: '1140px',
      margin: '0 auto',
      width: '100%',
      boxSizing: 'border-box'
    }}
  >
    {/* Encabezado H2 y párrafo introductorio */}
    <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
      <h2
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(1.85rem, 4vw, 3rem)',
          color: '#d97736',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          margin: '0 0 1rem 0',
          lineHeight: 1.2
        }}
      >
        ¿Por qué hacer un tour todoterreno con Guey Tours?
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
          color: 'rgba(255, 255, 255, 0.85)',
          fontSize: 'clamp(1rem, 2vw, 18px)',
          lineHeight: 1.8,
          margin: '0 auto',
          maxWidth: '860px'
        }}
      >
        Elegir a <a href="https://www.gueytours.com/" style={{ color: 'var(--orange)', textDecoration: 'none !important', fontWeight: 'bold' }}>Guey Tours</a> garantiza que tu recorrido todo terreno sea seguro, fluido y memorable gracias a nuestros pilares de servicio:
      </p>
    </div>

    {/* Imagen simétrica integrada */}
    <div
      style={{
        marginBottom: '3rem',
        borderRadius: '16px',
        overflow: 'hidden',
        border: '1px solid rgba(217, 119, 54, 0.32)',
        boxShadow: '0 15px 35px rgba(0,0,0,0.5)',
        boxSizing: 'border-box',
        width: '100%'
      }}
    >
      <img
        src="/images/SEO-ES/Grupo de turistas viviendo una aventura todoterreno por Guanajuato.webp"
        alt="Foto de un Grupo de turistas viviendo una aventura todoterreno por Guanajuato"
        title=" Grupo de turistas viviendo una aventura todoterreno por Guanajuato"
        style={{
          display: 'block',
          width: '100%',
          height: 'clamp(220px, 38vw, 420px)',
          objectFit: 'cover',
          boxSizing: 'border-box'
        }}
      />
    </div>

    {/* Cuadrícula simétrica de 2x2 pilares */}
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
        gap: '2rem',
        boxSizing: 'border-box',
        width: '100%'
      }}
    >
      {/* Pilar 01 */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(217, 119, 54, 0.05) 100%)',
          border: '1px solid rgba(217, 119, 54, 0.32)',
          borderRadius: '16px',
          padding: 'clamp(1.6rem, 3vw, 2.25rem) clamp(1.35rem, 2.5vw, 2rem)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          boxSizing: 'border-box',
          minWidth: 0
        }}
      >
        <div
          style={{
            color: '#ffffff',
            fontSize: '1.3rem',
            fontWeight: '400',
            textTransform: 'uppercase',
            letterSpacing: '0.03em',
            margin: '0 0 0.75rem 0',
            fontFamily: 'var(--font-heading)',
            lineHeight: 1.3
          }}
        >
          Experiencia local
        </div>
        <p
          style={{
            color: 'rgba(255, 255, 255, 0.82)',
            fontSize: '1rem',
            lineHeight: 1.7,
            margin: 0
          }}
        >
          Contamos con hasta 6 rutas distintas diseñadas por expertos que conocen cada sendero de la región.
        </p>
      </div>

      {/* Pilar 02 */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(217, 119, 54, 0.05) 100%)',
          border: '1px solid rgba(217, 119, 54, 0.32)',
          borderRadius: '16px',
          padding: 'clamp(1.6rem, 3vw, 2.25rem) clamp(1.35rem, 2.5vw, 2rem)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          boxSizing: 'border-box',
          minWidth: 0
        }}
      >
        <div
          style={{
            color: '#ffffff',
            fontSize: '1.3rem',
            fontWeight: '400',
            textTransform: 'uppercase',
            letterSpacing: '0.03em',
            margin: '0 0 0.75rem 0',
            fontFamily: 'var(--font-heading)',
            lineHeight: 1.3
          }}
        >
          Flota especializada
        </div>
        <p
          style={{
            color: 'rgba(255, 255, 255, 0.82)',
            fontSize: '1rem',
            lineHeight: 1.7,
            margin: 0
          }}
        >
          Nuestros vehículos todo terreno se renuevan constantemente para responder con potencia y seguridad en cualquier clima.
        </p>
      </div>

      {/* Pilar 03 */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(217, 119, 54, 0.05) 100%)',
          border: '1px solid rgba(217, 119, 54, 0.32)',
          borderRadius: '16px',
          padding: 'clamp(1.6rem, 3vw, 2.25rem) clamp(1.35rem, 2.5vw, 2rem)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          boxSizing: 'border-box',
          minWidth: 0
        }}
      >
        <div
          style={{
            color: '#ffffff',
            fontSize: '1.3rem',
            fontWeight: '400',
            textTransform: 'uppercase',
            letterSpacing: '0.03em',
            margin: '0 0 0.75rem 0',
            fontFamily: 'var(--font-heading)',
            lineHeight: 1.3
          }}
        >
          Acompañamiento experto
        </div>
        <p
          style={{
            color: 'rgba(255, 255, 255, 0.82)',
            fontSize: '1rem',
            lineHeight: 1.7,
            margin: 0
          }}
        >
          Guías locales bilingües te asisten en todo momento y capturan fotografías de cortesía durante el trayecto.
        </p>
      </div>

      {/* Pilar 04 */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(217, 119, 54, 0.05) 100%)',
          border: '1px solid rgba(217, 119, 54, 0.32)',
          borderRadius: '16px',
          padding: 'clamp(1.6rem, 3vw, 2.25rem) clamp(1.35rem, 2.5vw, 2rem)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          boxSizing: 'border-box',
          minWidth: 0
        }}
      >
        <div
          style={{
            color: '#ffffff',
            fontSize: '1.3rem',
            fontWeight: '400',
            textTransform: 'uppercase',
            letterSpacing: '0.03em',
            margin: '0 0 0.75rem 0',
            fontFamily: 'var(--font-heading)',
            lineHeight: 1.3
          }}
        >
          Seguridad y atención al visitante
        </div>
        <p
          style={{
            color: 'rgba(255, 255, 255, 0.82)',
            fontSize: '1rem',
            lineHeight: 1.7,
            margin: 0
          }}
        >
          Priorizamos tu bienestar con equipo certificado, inducción previa de manejo y atención personalizada todos los días.
        </p>
      </div>
    </div>
  </div>
</section>
{/* Fin de section: ¿Por qué hacer un tour todoterreno con Guey Tours? */}
          
          

          {/* Inicio de section: Reserva tu experiencia todoterreno CTA */}
<section
  style={{
    padding: 'clamp(3.5rem, 6vw, 6rem) clamp(1rem, 3vw, 1.5rem)',
    marginTop: '3rem',
    background: 'linear-gradient(180deg, #0b0b0b 0%, rgba(217, 119, 54, 0.06) 100%)',
    color: '#ffffff',
    fontFamily: 'sans-serif',
    position: 'relative',
    boxSizing: 'border-box',
    overflow: 'hidden',
    width: '100%'
  }}
>
  <div
    style={{
      maxWidth: '960px',
      margin: '0 auto',
      width: '100%',
      boxSizing: 'border-box'
    }}
  >
    <div
      style={{
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(217, 119, 54, 0.08) 100%)',
        border: '1px solid rgba(217, 119, 54, 0.35)',
        borderRadius: '20px',
        padding: 'clamp(2rem, 4.5vw, 3.5rem) clamp(1.35rem, 3.5vw, 3rem)',
        boxShadow: '0 15px 35px rgba(0,0,0,0.5)',
        textAlign: 'center',
        boxSizing: 'border-box',
        minWidth: 0
      }}
    >
      <h2
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(1.85rem, 4vw, 2.85rem)',
          color: '#d97736',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          margin: '0 0 1rem 0',
          lineHeight: 1.2
        }}
      >
        Reserva tu experiencia todoterreno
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
          fontSize: 'clamp(1rem, 2vw, 18px)',
          lineHeight: 1.8,
          margin: '0 auto 2.25rem auto',
          maxWidth: '760px'
        }}
      >
        Atrévete a descubrir San Miguel de Allende sobre ruedas y vive un día lleno de adrenalina y paisajes únicos. Elige tu ruta favorita y asegura tu lugar hoy mismo.
      </p>
      <a
        href="https://api.whatsapp.com/send/?phone=5214151090021&text=Hi%21+I%27d+like+to+reserve+the+Honda+150+Motorbike.+Could+you+let+me+know+availability%3F&type=phone_number&app_absent=0"
        style={{
          display: 'inline-block',
          background: 'var(--orange, #d97736)',
          color: '#ffffff',
          padding: '0.9rem 2rem',
          borderRadius: '10px',
          textDecoration: 'none',
          fontWeight: 'bold',
          fontSize: '1rem',
          letterSpacing: '0.03em',
          boxShadow: '0 6px 18px rgba(217, 119, 54, 0.35)',
          boxSizing: 'border-box'
        }}
      >
        Reserva aquí
      </a>
    </div>
  </div>
</section>
{/* Fin de section: Reserva tu experiencia todoterreno CTA */}
          



         {/* --- OCTAVA SECCIÓN: Preguntas Frecuentes (FAQ) --- */}
<section
  id="faq"
  style={{
    background: 'var(--dark)',
    padding: '6rem 0 4rem 0',
    position: 'relative',
  }}
>
  {/* Fondo con brillo sutil */}
  <div
    style={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: '600px',
      height: '600px',
      background: 'radial-gradient(circle, rgba(232,84,26,0.04) 0%, transparent 70%)',
      pointerEvents: 'none',
    }}
  />

  <div style={{ maxWidth: '860px', margin: '0 auto', padding: '0 2rem' }}>
    {/* Encabezado */}
    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
      <div
        style={{
          fontFamily: 'var(--font-heading)',
          color: 'var(--orange)',
          fontSize: '0.85rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          marginBottom: '0.5rem',
        }}
      >
        ——— ¿Tienes preguntas? ———
      </div>
      <h2 className="section-heading">PREGUNTAS FRECUENTES</h2>
      <div className="section-divider" style={{ marginTop: '1rem' }} />
    </div>

    {/* Acordeón de Preguntas */}
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {[
        {
          question: '¿Qué incluye una aventura todoterreno con Guey Tours?',
          answer:
            'Nuestros recorridos y rentas incluyen unidades de último modelo en óptimas condiciones, cascos y equipo de seguridad certificado, seguro de gastos médicos, inducción básica de manejo y, en nuestros tours guiados, acompañamiento de guías bilingües con fotos de cortesía.',
        },
        {
          question: '¿Necesito experiencia previa para conducir un vehículo todoterreno?',
          answer:
            'No es necesario contar con experiencia previa. Antes de iniciar tu ruta, nuestro equipo te brinda una capacitación clara sobre el funcionamiento de la unidad y te acompaña para que disfrutes el recorrido con total confianza y seguridad.',
        },
        {
          question: '¿Cuál es la diferencia entre elegir una cuatrimoto o un vehículo lado a lado?',
          answer:
            'La cuatrimoto ofrece una conducción individual más ágil y deportiva, mientras que los vehículos lado a lado (Side-by-Side) permiten viajar de 2 a 4 personas juntas con volante tipo automóvil, cinturones de seguridad y mayor comodidad para compartir la experiencia en grupo.',
        },
        {
          question: '¿Cómo puedo reservar mi tour o renta todoterreno en San Miguel de Allende?',
          answer:
            'Puedes apartar tu fecha directamente en nuestro sitio web o comunicarte con nosotros en nuestro horario de atención de 9:00 a. m. a 5:00 p. m. todos los días. Aceptamos pagos en efectivo, tarjeta y transferencia bancaria.',
        },
      ].map((faq, i) => {
        const isOpen = openIndex === i

        return (
          <div
            key={i}
            style={{
              background: isOpen ? 'rgba(232,84,26,0.06)' : 'rgba(255,255,255,0.03)',
              border: `1px solid ${isOpen ? 'rgba(232,84,26,0.35)' : 'rgba(255,255,255,0.07)'}`,
              transition: 'background 0.3s, border-color 0.3s',
            }}
          >
            <button
              onClick={() => toggle(i)}
              aria-expanded={isOpen}
              style={{
                width: '100%',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '1.4rem 1.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                textAlign: 'left',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: '1rem',
                  letterSpacing: '0.02em',
                  color: isOpen ? 'var(--orange)' : 'white',
                  transition: 'color 0.3s',
                  lineHeight: 1.4,
                }}
              >
                {faq.question}
              </span>

              <span
                style={{
                  flexShrink: 0,
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  border: `1.5px solid ${isOpen ? 'var(--orange)' : 'rgba(255,255,255,0.25)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isOpen ? 'var(--orange)' : 'rgba(255,255,255,0.5)',
                  fontSize: '1.2rem',
                  lineHeight: 1,
                  transition: 'border-color 0.3s, color 0.3s, transform 0.3s',
                  transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                  fontWeight: 300,
                }}
              >
                +
              </span>
            </button>

            <div
              style={{
                overflow: 'hidden',
                maxHeight: isOpen ? '400px' : '0',
                transition: 'max-height 0.4s ease',
              }}
            >
              <p
                style={{
                  color: 'rgba(255,255,255,0.7)',
                  fontSize: '0.95rem',
                  lineHeight: 1.75,
                  padding: '0 1.75rem 1.5rem',
                  margin: 0,
                  fontFamily: 'var(--font-body)',
                }}
              >
                {faq.answer}
              </p>
            </div>
          </div>
        )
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
          "name": "¿Qué incluye una aventura todoterreno con Guey Tours?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nuestros recorridos y rentas incluyen unidades de último modelo en óptimas condiciones, cascos y equipo de seguridad certificado, seguro de gastos médicos, inducción básica de manejo y, en nuestros tours guiados, acompañamiento de guías bilingües con fotos de cortesía."
          }
        },
        {
          "@type": "Question",
          "name": "¿Necesito experiencia previa para conducir un vehículo todoterreno?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No es necesario contar con experiencia previa. Antes de iniciar tu ruta, nuestro equipo te brinda una capacitación clara sobre el funcionamiento de la unidad y te acompaña para que disfrutes el recorrido con total confianza y seguridad."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuál es la diferencia entre elegir una cuatrimoto o un vehículo lado a lado?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "La cuatrimoto ofrece una conducción individual más ágil y deportiva, mientras que los vehículos lado a lado (Side-by-Side) permiten viajar de 2 a 4 personas juntas con volante tipo automóvil, cinturones de seguridad y mayor comodidad para compartir la experiencia en grupo."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cómo puedo reservar mi tour o renta todoterreno en San Miguel de Allende?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Puedes apartar tu fecha directamente en nuestro sitio web o comunicarte con nosotros en nuestro horario de atención de 9:00 a. m. a 5:00 p. m. todos los días. Aceptamos pagos en efectivo, tarjeta y transferencia bancaria."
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
