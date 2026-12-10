'use client'

import { useLang } from '@/lib/i18n'
import { useState } from 'react'
import { MapPin, Mail, Phone, ExternalLink } from 'lucide-react'
import Image from 'next/image'
import Navbares from '@/components/Navbares'   // <-- NUEVO: Menú multilenguaje
import FooterEs from '@/components/FooterEs' // <-- NUEVO: Footer en español

export default function ToursGuanajuatoContent() {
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
        esHref="/es/tours-en-guanajuato" 
        enHref="/tours-guanajuato" 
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
    src="/images/SEO-ES/Hermoso paisaje que ofrecen los tours en Guanajuato de Guey Tours.webp" 
    alt=" Fotografía de un hermoso paisaje que ofrecen los tours en Guanajuato de Guey Tours" 
    title=" Hermoso paisaje que ofrecen los tours en Guanajuato de Guey Tours"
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
    --- {lang === 'es' ? 'Aventura en Guanajuato' : 'Adventure in Guanajuato'} ---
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
    Tours en Guanajuato | Descubre el estado de una forma diferente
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
    
      Si estás buscando tours en Guanajuato para salir de la rutina y conectar con la naturaleza, en <a href="https://www.gueytours.com/" style={{ color: 'var(--orange, #d97736)', textDecoration: 'none', fontWeight: 'bold' }}>Guey Tours</a> tenemos la experiencia ideal para ti. Nos especializamos en turismo de aventura y actividades al aire libre en San Miguel de Allende, llevando tu escapada mucho más allá de los paseos convencionales. 
  </p>

  <p style={{ margin: 0, wordBreak: 'break-word' }}>
    Contamos con diversas modalidades de recorrido (desde rutas en cuatrimoto y unidades UTV hasta expediciones todoterreno) diseñadas para que descubras el estado con total seguridad y adrenalina.
  </p>
</div>

{/* Botón de contacto */}
<div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
  <a 
    href="https://www.gueytours.com/#tours" 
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
    Explora nuestros tours
  </a>
</div>


{/* Inicio de section: ¿Qué puedes conocer en un tour por Guanajuato? */}
<section
  style={{
    padding: 'clamp(3.5rem, 6vw, 5.5rem) clamp(1rem, 3vw, 1.5rem)',
    marginTop: '3rem',
    backgroundColor: '#0b0b0b',
    color: '#ffffff',
    fontFamily: 'sans-serif',
    position: 'relative',
    boxSizing: 'border-box',
    overflow: 'hidden',
    width: '100%'
  }}
>
  {/* Imagen de fondo con alt y title */}
  <img
    src="/images/SEO-ES/Chica feliz por los tours en Guanajuato que ofrecemos en Guey Tours.webp"
    alt="Fotografía de una chica feliz por los tours en Guanajuato que ofrecemos en Guey Tours"
    title="Chica feliz por los tours en Guanajuato que ofrecemos en Guey Tours"
    style={{
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: 'center',
      zIndex: 0,
      pointerEvents: 'none',
      boxSizing: 'border-box'
    }}
  />

  {/* Capa oscura para garantizar contraste y legibilidad */}
  <div
    style={{
      position: 'absolute',
      inset: 0,
      background:
        'linear-gradient(180deg, rgba(11, 11, 11, 0.84) 0%, rgba(11, 11, 11, 0.78) 50%, rgba(11, 11, 11, 0.88) 100%)',
      zIndex: 1,
      pointerEvents: 'none',
      boxSizing: 'border-box'
    }}
  />

  {/* Contenido principal encima de la imagen */}
  <div
    style={{
      position: 'relative',
      zIndex: 2,
      maxWidth: '1040px',
      margin: '0 auto',
      width: '100%',
      boxSizing: 'border-box'
    }}
  >
    <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
      <h2
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(1.85rem, 4vw, 2.95rem)',
          color: '#d97736',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          margin: '0 0 1rem 0',
          lineHeight: 1.2
        }}
      >
        ¿Qué puedes conocer en un tour por Guanajuato?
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
          color: 'rgba(255, 255, 255, 0.9)',
          fontSize: 'clamp(1rem, 2vw, 18px)',
          lineHeight: '30px',
          margin: '0 auto',
          maxWidth: '840px'
        }}
      >
        Al elegir nuestras excursiones en Guanajuato, accedes a rincones únicos que pocos viajeros llegan a explorar por cuenta propia:
      </p>
    </div>

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
        gap: '1.5rem',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      {/* Punto 1 */}
      <div
        style={{
          background: 'rgba(11, 11, 11, 0.72)',
          border: '1px solid rgba(217, 119, 54, 0.35)',
          borderRadius: '14px',
          padding: '1.5rem',
          boxSizing: 'border-box',
          minWidth: 0
        }}
      >
        <div
          style={{
            color: '#d97736',
            fontSize: '1.2rem',
            fontWeight: '400',
            textTransform: 'uppercase',
            letterSpacing: '0.03em',
            margin: '0 0 0.5rem 0',
            fontFamily: 'var(--font-heading)',
            lineHeight: 1.3
          }}
        >
          Paisajes naturales:
        </div>
        <p
          style={{
            color: 'rgba(255, 255, 255, 0.88)',
            fontSize: '1rem',
            lineHeight: 1.7,
            margin: 0
          }}
        >
          Miradores panorámicos, cañadas y los alrededores de la Presa Allende.
        </p>
      </div>

      {/* Punto 2 */}
      <div
        style={{
          background: 'rgba(11, 11, 11, 0.72)',
          border: '1px solid rgba(217, 119, 54, 0.35)',
          borderRadius: '14px',
          padding: '1.5rem',
          boxSizing: 'border-box',
          minWidth: 0
        }}
      >
        <div
          style={{
            color: '#d97736',
            fontSize: '1.2rem',
            fontWeight: '400',
            textTransform: 'uppercase',
            letterSpacing: '0.03em',
            margin: '0 0 0.5rem 0',
            fontFamily: 'var(--font-heading)',
            lineHeight: 1.3
          }}
        >
          Caminos y zonas de aventura:
        </div>
        <p
          style={{
            color: 'rgba(255, 255, 255, 0.88)',
            fontSize: '1rem',
            lineHeight: 1.7,
            margin: 0
          }}
        >
          Senderos de terracería, veredas rocosas y tramos con lodo ideales para disfrutar la conducción.
        </p>
      </div>

      {/* Punto 3 */}
      <div
        style={{
          background: 'rgba(11, 11, 11, 0.72)',
          border: '1px solid rgba(217, 119, 54, 0.35)',
          borderRadius: '14px',
          padding: '1.5rem',
          boxSizing: 'border-box',
          minWidth: 0
        }}
      >
        <div
          style={{
            color: '#d97736',
            fontSize: '1.2rem',
            fontWeight: '400',
            textTransform: 'uppercase',
            letterSpacing: '0.03em',
            margin: '0 0 0.5rem 0',
            fontFamily: 'var(--font-heading)',
            lineHeight: 1.3
          }}
        >
          Pueblos y destinos turísticos:
        </div>
        <p
          style={{
            color: 'rgba(255, 255, 255, 0.88)',
            fontSize: '1rem',
            lineHeight: 1.7,
            margin: 0
          }}
        >
          Recorridos que conectan la riqueza cultural de San Miguel de Allende con sus comunidades y vestigios históricos cercanos.
        </p>
      </div>

      {/* Punto 4 */}
      <div
        style={{
          background: 'rgba(11, 11, 11, 0.72)',
          border: '1px solid rgba(217, 119, 54, 0.35)',
          borderRadius: '14px',
          padding: '1.5rem',
          boxSizing: 'border-box',
          minWidth: 0
        }}
      >
        <div
          style={{
            color: '#d97736',
            fontSize: '1.2rem',
            fontWeight: '400',
            textTransform: 'uppercase',
            letterSpacing: '0.03em',
            margin: '0 0 0.5rem 0',
            fontFamily: 'var(--font-heading)',
            lineHeight: 1.3
          }}
        >
          Experiencias diferentes a los recorridos tradicionales:
        </div>
        <p
          style={{
            color: 'rgba(255, 255, 255, 0.88)',
            fontSize: '1rem',
            lineHeight: 1.7,
            margin: 0
          }}
        >
          Deja atrás las caminatas habituales y vive experiencias en Guanajuato llenas de emoción, aire fresco y contacto real con el entorno.
        </p>
      </div>
    </div>
  </div>
</section>
{/* Fin de section: ¿Qué puedes conocer en un tour por Guanajuato? */}


          


          


        
       {/* INICIO SECTION - 3 TARJETAS SUPERIORES */}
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
  <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
    {/* Título H2 y Párrafo Corto Introductorio */}
    <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 5vw, 4rem)', boxSizing: 'border-box' }}>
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
        Elige tu experiencia de aventura en Guanajuato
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
          fontSize: 'clamp(1rem, 2vw, 18px)',
          lineHeight: '30px',
          maxWidth: '800px',
          margin: '0 auto',
          wordBreak: 'break-word'
        }}
      >
        Si aún te preguntas qué hacer en Guanajuato durante tu próxima visita, pon a prueba tus habilidades al volante con nuestros principales{' '}
        <a
          href="https://www.gueytours.com/san-miguel-de-allende-tours"
          style={{ color: 'var(--orange, #d97736)', textDecoration: 'none', fontWeight: 'bold' }}
        >
          tours en San Miguel de Allende:
        </a>
      </p>
    </div>

    {/* Cuadrícula de 3 tarjetas: 1 sola fila de 3 en escritorio y 1 por una en móvil */}
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
        gap: 'clamp(1.25rem, 2.5vw, 2rem)',
        maxWidth: '1160px',
        margin: '0 auto',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      {/* --- TARJETA 1 --- */}
      <div
        style={{
          background: '#1a1a1a',
          borderRadius: '16px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          boxSizing: 'border-box',
          minWidth: 0,
          width: '100%'
        }}
      >
        <div style={{ width: '100%', height: '220px', background: '#000', overflow: 'hidden' }}>
          <img
            src="/images/SEO/Fun ATV City Tour experience with guided tours Guanajuato group.webp"
            alt={
              lang === 'es'
                ? 'Turistas alegres posando en un vehículo todoterreno (ATV) durante un recorrido guiado por la ciudad con Tours Guanajuato, equipados con cascos y gafas protectoras.'
                : 'Cheerful tourists posing on ATV during a guided City Tour with tours Guanajuato wearing helmets and goggles.'
            }
            title={
              lang === 'es'
                ? 'Divertida experiencia de recorrido en cuatrimoto (ATV) por la ciudad con visitas guiadas en grupo en Guanajuato.'
                : 'Fun ATV City Tour experience with guided tours Guanajuato group'
            }
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>
        <div
          style={{
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            flexGrow: 1,
            justifyContent: 'space-between',
            gap: '1.5rem',
            boxSizing: 'border-box'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.35rem',
                fontWeight: '400',
                color: '#fff',
                textTransform: 'uppercase',
                margin: 0,
                lineHeight: 1.3,
                wordBreak: 'break-word'
              }}
            >
              Tour Todoterreno (Off-road)
            </h3>
            <p
              style={{
                color: 'rgba(255, 255, 255, 0.8)',
                fontSize: '0.98rem',
                lineHeight: 1.65,
                margin: 0,
                wordBreak: 'break-word'
              }}
            >
              Recorre los terrenos más desafiantes de la región en rutas diseñadas para quienes buscan máxima emoción y contacto directo con la naturaleza.
            </p>
          </div>
          <div>
            <a
              href="https://api.whatsapp.com/send/?phone=5214151090021&text=Hi%21+I%27d+like+to+reserve+the+Honda+150+Motorbike.+Could+you+let+me+know+availability%3F&type=phone_number&app_absent=0"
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
                transition: 'opacity 0.3s ease',
                boxSizing: 'border-box'
              }}
            >
              Reservar
            </a>
          </div>
        </div>
      </div>

      {/* --- TARJETA 2 --- */}
      <div
        style={{
          background: '#1a1a1a',
          borderRadius: '16px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          boxSizing: 'border-box',
          minWidth: 0,
          width: '100%'
        }}
      >
        <div style={{ width: '100%', height: '220px', background: '#000', overflow: 'hidden' }}>
          <img
            src="/images/SEO/Historic ruin stop on San Miguel Buggy Tour and tours Guanajuato.webp"
            alt={
              lang === 'es'
                ? 'Dos turistas sonrientes frente a un antiguo arco de piedra durante un recorrido guiado en buggy por San Miguel (Guanajuato).'
                : 'Two female tourists smiling in front of an ancient stone arch during a guided San Miguel Buggy Tour, tours Guanajuato.'
            }
            title={
              lang === 'es'
                ? 'Parada en ruinas históricas durante el recorrido en buggy por San Miguel y los tours en Guanajuato.'
                : 'Historic ruin stop on San Miguel Buggy Tour and tours Guanajuato'
            }
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>
        <div
          style={{
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            flexGrow: 1,
            justifyContent: 'space-between',
            gap: '1.5rem',
            boxSizing: 'border-box'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.35rem',
                fontWeight: '400',
                color: '#fff',
                textTransform: 'uppercase',
                margin: 0,
                lineHeight: 1.3,
                wordBreak: 'break-word'
              }}
            >
              Tour en UTV
            </h3>
            <p
              style={{
                color: 'rgba(255, 255, 255, 0.8)',
                fontSize: '0.98rem',
                lineHeight: 1.65,
                margin: 0,
                wordBreak: 'break-word'
              }}
            >
              Disfruta de potencia, estabilidad y comodidad en vehículos Side-by-Side ideales para compartir el camino acompañado por amigos o familiares.
            </p>
          </div>
          <div>
            <a
              href="https://api.whatsapp.com/send/?phone=5214151090021&text=Hi%21+I%27d+like+to+reserve+the+Honda+150+Motorbike.+Could+you+let+me+know+availability%3F&type=phone_number&app_absent=0"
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
                transition: 'opacity 0.3s ease',
                boxSizing: 'border-box'
              }}
            >
              Reservar
            </a>
          </div>
        </div>
      </div>

      {/* --- TARJETA 3 --- */}
      <div
        style={{
          background: '#1a1a1a',
          borderRadius: '16px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          boxSizing: 'border-box',
          minWidth: 0,
          width: '100%'
        }}
      >
        <div style={{ width: '100%', height: '220px', background: '#000', overflow: 'hidden' }}>
          <img
            src="/images/SEO/Historic church stop during Atotonilco ATV Tour, tours Guanajuato.webp"
            alt={
              lang === 'es'
                ? 'Vehículo todoterreno estacionado cerca de la fachada de una histórica iglesia blanca durante una excursión en cuatrimoto al aire libre en Atotonilco, Guanajuato.'
                : 'All-terrain vehicle parked near a historic white church facade during an outdoor Atotonilco ATV Tour, tours Guanajuato.'
            }
            title={
              lang === 'es'
                ? 'Parada en una iglesia histórica durante el tour en cuatrimoto por Atotonilco, tours en Guanajuato'
                : 'Historic church stop during Atotonilco ATV Tour, tours Guanajuato'
            }
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>
        <div
          style={{
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            flexGrow: 1,
            justifyContent: 'space-between',
            gap: '1.5rem',
            boxSizing: 'border-box'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.35rem',
                fontWeight: '400',
                color: '#fff',
                textTransform: 'uppercase',
                margin: 0,
                lineHeight: 1.3,
                wordBreak: 'break-word'
              }}
            >
              Tour en Cuatrimotos
            </h3>
            <p
              style={{
                color: 'rgba(255, 255, 255, 0.8)',
                fontSize: '0.98rem',
                lineHeight: 1.65,
                margin: 0,
                wordBreak: 'break-word'
              }}
            >
              Toma el control de una cuatrimoto de último modelo y vive una conducción ágil y divertida por senderos llenos de historia y paisajes sorprendentes.
            </p>
          </div>
          <div>
            <a
              href="https://api.whatsapp.com/send/?phone=5214151090021&text=Hi%21+I%27d+like+to+reserve+the+Honda+150+Motorbike.+Could+you+let+me+know+availability%3F&type=phone_number&app_absent=0"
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
                transition: 'opacity 0.3s ease',
                boxSizing: 'border-box'
              }}
            >
              Reservar
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
{/* FIN SECTION - 3 TARJETAS SUPERIORES */}
          
          

    
      {/* Inicio de section tres (2x2 + quinta tarjeta abajo ocupando el ancho) */}
<section
  style={{
    padding: 'clamp(3.5rem, 6vw, 6rem) clamp(1rem, 3vw, 1.5rem)',
    marginTop: '3rem',
    background: 'linear-gradient(180deg, #0b0b0b 0%, rgba(217, 119, 54, 0.04) 100%)',
    color: '#fff',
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
    {/* Título H2 */}
    <div style={{ textAlign: 'center', marginBottom: '3rem', boxSizing: 'border-box' }}>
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
        Tours de aventura para diferentes tipos de viajeros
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

    {/* Párrafo introductorio */}
    <div
      style={{
        background: 'rgba(255, 255, 255, 0.02)',
        borderLeft: '4px solid var(--orange, #d97736)',
        borderRadius: '0 16px 16px 0',
        padding: 'clamp(1.5rem, 3vw, 2.5rem) clamp(1.2rem, 2.5vw, 3rem)',
        marginBottom: '3.5rem',
        boxShadow: '0 15px 35px rgba(0,0,0,0.5)',
        backdropFilter: 'blur(10px)',
        boxSizing: 'border-box'
      }}
    >
      <p
        style={{
          fontFamily: 'sans-serif',
          fontStyle: 'normal',
          fontWeight: '400',
          color: 'rgba(255, 255, 255, 0.85)',
          fontSize: '18px',
          lineHeight: '30px',
          margin: 0,
          wordBreak: 'break-word'
        }}
      >
        Nuestras actividades en Guanajuato se adaptan a distintos planes y estilos de viaje para garantizar experiencias de viaje memorables:
      </p>
    </div>

    {/* Cuadrícula de 4 tarjetas (2x2) + 5ta tarjeta abajo ocupando el espacio */}
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
        gap: '2rem',
        maxWidth: '920px',
        margin: '0 auto',
        boxSizing: 'border-box',
        width: '100%'
      }}
    >
      {/* Tarjeta 1: Parejas */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(217, 119, 54, 0.05) 100%)',
          border: '1px solid rgba(217, 119, 54, 0.3)',
          borderRadius: '16px',
          padding: '2.25rem 2rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
          minWidth: 0,
          width: '100%'
        }}
      >
        <div>
          <span
            style={{
              display: 'inline-block',
              padding: '0.3rem 0.8rem',
              background: 'rgba(217, 119, 54, 0.15)',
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
            Parejas
          </span>
          <h3
            style={{
              color: '#fff',
              fontSize: '1.35rem',
              fontWeight: '400',
              margin: '0 0 1rem 0',
              fontFamily: 'var(--font-heading)',
              wordBreak: 'break-word'
            }}
          >
            Parejas
          </h3>
          <p
            style={{
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '1rem',
              lineHeight: '30px',
              margin: 0,
              wordBreak: 'break-word'
            }}
          >
            Escapadas románticas con un toque de adrenalina y vistas espectaculares al atardecer.
          </p>
        </div>
      </div>

      {/* Tarjeta 2: Amigos */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(217, 119, 54, 0.05) 100%)',
          border: '1px solid rgba(217, 119, 54, 0.3)',
          borderRadius: '16px',
          padding: '2.25rem 2rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
          minWidth: 0,
          width: '100%'
        }}
      >
        <div>
          <span
            style={{
              display: 'inline-block',
              padding: '0.3rem 0.8rem',
              background: 'rgba(217, 119, 54, 0.15)',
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
            Amigos
          </span>
          <h3
            style={{
              color: '#fff',
              fontSize: '1.35rem',
              fontWeight: '400',
              margin: '0 0 1rem 0',
              fontFamily: 'var(--font-heading)',
              wordBreak: 'break-word'
            }}
          >
            Amigos
          </h3>
          <p
            style={{
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '1rem',
              lineHeight: '30px',
              margin: 0,
              wordBreak: 'break-word'
            }}
          >
            Jornadas llenas de diversión compartida explorando rutas dinámicas.
          </p>
        </div>
      </div>

      {/* Tarjeta 3: Familias */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(217, 119, 54, 0.05) 100%)',
          border: '1px solid rgba(217, 119, 54, 0.3)',
          borderRadius: '16px',
          padding: '2.25rem 2rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
          minWidth: 0,
          width: '100%'
        }}
      >
        <div>
          <span
            style={{
              display: 'inline-block',
              padding: '0.3rem 0.8rem',
              background: 'rgba(217, 119, 54, 0.15)',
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
            Familias
          </span>
          <h3
            style={{
              color: '#fff',
              fontSize: '1.35rem',
              fontWeight: '400',
              margin: '0 0 1rem 0',
              fontFamily: 'var(--font-heading)',
              wordBreak: 'break-word'
            }}
          >
            Familias
          </h3>
          <p
            style={{
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '1rem',
              lineHeight: '30px',
              margin: 0,
              wordBreak: 'break-word'
            }}
          >
            Recorridos seguros y emocionantes cuando la edad y características de la actividad lo permiten.
          </p>
        </div>
      </div>

      {/* Tarjeta 4: Personas que buscan actividades al aire libre */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(217, 119, 54, 0.05) 100%)',
          border: '1px solid rgba(217, 119, 54, 0.3)',
          borderRadius: '16px',
          padding: '2.25rem 2rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
          minWidth: 0,
          width: '100%'
        }}
      >
        <div>
          <span
            style={{
              display: 'inline-block',
              padding: '0.3rem 0.8rem',
              background: 'rgba(217, 119, 54, 0.15)',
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
            Aire Libre
          </span>
          <h3
            style={{
              color: '#fff',
              fontSize: '1.35rem',
              fontWeight: '400',
              margin: '0 0 1rem 0',
              fontFamily: 'var(--font-heading)',
              wordBreak: 'break-word'
            }}
          >
            Personas que buscan actividades al aire libre
          </h3>
          <p
            style={{
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '1rem',
              lineHeight: '30px',
              margin: 0,
              wordBreak: 'break-word'
            }}
          >
            Viajeros activos que desean descubrir lugares para visitar en Guanajuato fuera del asfalto.
          </p>
        </div>
      </div>

      {/* Tarjeta 5: Grupos (abajo ocupando el ancho completo) */}
      <div
        style={{
          gridColumn: '1 / -1',
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(217, 119, 54, 0.05) 100%)',
          border: '1px solid rgba(217, 119, 54, 0.3)',
          borderRadius: '16px',
          padding: '2.25rem 2rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
          minWidth: 0,
          width: '100%'
        }}
      >
        <div>
          <span
            style={{
              display: 'inline-block',
              padding: '0.3rem 0.8rem',
              background: 'rgba(217, 119, 54, 0.15)',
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
            Grupos
          </span>
          <h3
            style={{
              color: '#fff',
              fontSize: '1.35rem',
              fontWeight: '400',
              margin: '0 0 1rem 0',
              fontFamily: 'var(--font-heading)',
              wordBreak: 'break-word'
            }}
          >
            Grupos
          </h3>
          <p
            style={{
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '1rem',
              lineHeight: '30px',
              margin: 0,
              wordBreak: 'break-word'
            }}
          >
            Excursiones privadas y personalizadas para celebraciones especiales o viajes grupales.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
{/* Fin de section tres */}


          

          

          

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
  <div style={{ maxWidth: '1100px', margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
    {/* Título H2 y Párrafo Introductorio */}
    <div style={{ textAlign: 'center', marginBottom: '4rem', boxSizing: 'border-box' }}>
      <h2
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(2.2rem, 4vw, 3rem)',
          color: 'var(--orange, #d97736)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          margin: '0 0 1rem 0',
          lineHeight: 1.2,
          wordBreak: 'break-word'
        }}
      >
        ¿Por qué hacer un tour con Guey Tours?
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
          Guey Tours
        </a>{' '}
        cuidamos cada detalle para que tus tous en Guanajuato sean seguros, fluidos y auténticos:
      </p>
    </div>

    {/* Contenedor de Tarjetas (Grid de 2x2) */}
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
        gap: '2rem',
        justifyContent: 'center',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      {/* --- TARJETA 1: Conocimiento de la zona (Destacada Color Naranja) --- */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(217, 119, 54, 0.08) 100%)',
          border: '1px solid rgba(217, 119, 54, 0.4)',
          borderRadius: '16px',
          padding: 'clamp(1.75rem, 3vw, 2.5rem)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.2rem',
          boxShadow: '0 15px 35px rgba(0,0,0,0.6)',
          boxSizing: 'border-box',
          minWidth: 0
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.4rem',
            fontWeight: '400',
            color: 'var(--orange, #d97736)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            margin: 0,
            borderBottom: '1px solid rgba(217, 119, 54, 0.2)',
            paddingBottom: '0.8rem',
            lineHeight: 1.3,
            wordBreak: 'break-word'
          }}
        >
          Conocimiento de la zona
        </h3>
        <p
          style={{
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: '16px',
            lineHeight: '30px',
            margin: 0,
            wordBreak: 'break-word'
          }}
        >
          Operamos hasta 6 rutas distintas en San Miguel de Allende para mostrarte atractivos turísticos ocultos y paisajes únicos.
        </p>
      </div>

      {/* --- TARJETA 2: Experiencias guiadas (Negra) --- */}
      <div
        style={{
          background: '#000',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          borderRadius: '16px',
          padding: 'clamp(1.75rem, 3vw, 2.5rem)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.2rem',
          boxShadow: '0 15px 35px rgba(0,0,0,0.6)',
          boxSizing: 'border-box',
          minWidth: 0
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.4rem',
            fontWeight: '400',
            color: '#fff',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            margin: 0,
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            paddingBottom: '0.8rem',
            lineHeight: 1.3,
            wordBreak: 'break-word'
          }}
        >
          Experiencias guiadas
        </h3>
        <p
          style={{
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: '16px',
            lineHeight: '30px',
            margin: 0,
            wordBreak: 'break-word'
          }}
        >
          Nuestros guías locales bilingües (español e inglés) lideran cada ruta y toman fotografías de cortesía durante el trayecto.
        </p>
      </div>

      {/* --- TARJETA 3: Vehículos y equipo (Negra) --- */}
      <div
        style={{
          background: '#000',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          borderRadius: '16px',
          padding: 'clamp(1.75rem, 3vw, 2.5rem)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.2rem',
          boxShadow: '0 15px 35px rgba(0,0,0,0.6)',
          boxSizing: 'border-box',
          minWidth: 0
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.4rem',
            fontWeight: '400',
            color: '#fff',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            margin: 0,
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            paddingBottom: '0.8rem',
            lineHeight: 1.3,
            wordBreak: 'break-word'
          }}
        >
          Vehículos y equipo
        </h3>
        <p
          style={{
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: '16px',
            lineHeight: '30px',
            margin: 0,
            wordBreak: 'break-word'
          }}
        >
          Flota constantemente renovada con mantenimiento riguroso, cascos certificados, equipo de protección y seguro de gastos médicos incluido.
        </p>
      </div>

      {/* --- TARJETA 4: Atención y acompañamiento durante el recorrido (Destacada Color Naranja) --- */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(217, 119, 54, 0.08) 100%)',
          border: '1px solid rgba(217, 119, 54, 0.4)',
          borderRadius: '16px',
          padding: 'clamp(1.75rem, 3vw, 2.5rem)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.2rem',
          boxShadow: '0 15px 35px rgba(0,0,0,0.6)',
          boxSizing: 'border-box',
          minWidth: 0
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.4rem',
            fontWeight: '400',
            color: 'var(--orange, #d97736)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            margin: 0,
            borderBottom: '1px solid rgba(217, 119, 54, 0.2)',
            paddingBottom: '0.8rem',
            lineHeight: 1.3,
            wordBreak: 'break-word'
          }}
        >
          Atención y acompañamiento durante el recorrido
        </h3>
        <p
          style={{
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: '16px',
            lineHeight: '30px',
            margin: 0,
            wordBreak: 'break-word'
          }}
        >
          Te brindamos inducción previa de manejo y soporte constante en todo el camino.
        </p>
      </div>
    </div>
  </div>
</section>
{/* FIN SECTION 5 */}



          {/* Inicio de section: Reserva tu tour en Guanajuato */}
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
        Reserva tu tour en Guanajuato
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
          lineHeight: '30px',
          margin: '0 auto 2.25rem auto',
          maxWidth: '760px'
        }}
      >
        Vive una aventura inolvidable en San Miguel de Allende y descubre el lado más emocionante del Bajío. ¡Elige tu ruta y asegura tu lugar hoy mismo!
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
        Contáctanos
      </a>
    </div>
  </div>
</section>
{/* Fin de section: Reserva tu tour en Guanajuato */}
          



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
      <h2 className="section-heading">
        Preguntas frecuentes sobre nuestros tours en Guanajuato
      </h2>
      <div className="section-divider" style={{ marginTop: '1rem' }} />
    </div>

    {/* Acordeón de Preguntas */}
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {[
        {
          question: '¿Qué incluyen los tours en Guanajuato de Guey Tours?',
          answer:
            'Todos nuestros recorridos incluyen unidades de último modelo en óptimas condiciones, cascos y equipo de seguridad certificado, seguro de gastos médicos, capacitación básica antes de salir, acompañamiento de guías locales bilingües y fotografías de cortesía durante la ruta.',
        },
        {
          question: '¿Dónde se realizan los tours de Guey Tours en Guanajuato?',
          answer:
            'Nuestras excursiones y rutas de aventura se realizan exclusivamente en San Miguel de Allende, Guanajuato, abarcando tanto zonas emblemáticas de la ciudad como senderos naturales, la Presa Allende y vestigios históricos de los alrededores.',
        },
        {
          question: '¿Necesito experiencia previa para participar en un tour en cuatrimoto o UTV?',
          answer:
            'No necesitas experiencia previa. Antes de iniciar el recorrido te explicamos paso a paso cómo operar el vehículo y nuestros guías adaptan el ritmo de la ruta para que conduzcas con total confianza y seguridad.',
        },
        {
          question: '¿Cuál es el horario de atención y cómo puedo reservar mi tour?',
          answer:
            'Atendemos todos los días en un horario de 9:00 a. m. a 5:00 p. m. Puedes reservar tu tour contactándonos directamente a través de nuestro sitio web y realizar tu pago mediante efectivo, tarjeta o transferencia bancaria.',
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
                  lineHeight: '30px',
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
          "name": "¿Qué incluyen los tours en Guanajuato de Guey Tours?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Todos nuestros recorridos incluyen unidades de último modelo en óptimas condiciones, cascos y equipo de seguridad certificado, seguro de gastos médicos, capacitación básica antes de salir, acompañamiento de guías locales bilingües y fotografías de cortesía durante la ruta."
          }
        },
        {
          "@type": "Question",
          "name": "¿Dónde se realizan los tours de Guey Tours en Guanajuato?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nuestras excursiones y rutas de aventura se realizan exclusivamente en San Miguel de Allende, Guanajuato, abarcando tanto zonas emblemáticas de la ciudad como senderos naturales, la Presa Allende y vestigios históricos de los alrededores."
          }
        },
        {
          "@type": "Question",
          "name": "¿Necesito experiencia previa para participar en un tour en cuatrimoto o UTV?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No necesitas experiencia previa. Antes de iniciar el recorrido te explicamos paso a paso cómo operar el vehículo y nuestros guías adaptan el ritmo de la ruta para que conduzcas con total confianza y seguridad."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuál es el horario de atención y cómo puedo reservar mi tour?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Atendemos todos los días en un horario de 9:00 a. m. a 5:00 p. m. Puedes reservar tu tour contactándonos directamente a través de nuestro sitio web y realizar tu pago mediante efectivo, tarjeta o transferencia bancaria."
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
