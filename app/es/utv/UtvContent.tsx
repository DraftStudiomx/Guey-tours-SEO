'use client'

import { useLang } from '@/lib/i18n'
import { useState } from 'react'
import { MapPin, Mail, Phone, ExternalLink } from 'lucide-react'
import Image from 'next/image'
import Navbares from '@/components/Navbares'   // <-- NUEVO: Menú multilenguaje
import FooterEs from '@/components/FooterEs' // <-- NUEVO: Footer en español

export default function UtvContent() {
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
        esHref="/es/utv" 
        enHref="/utv" 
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
    src="/images/SEO/Group riding all-terrain vehicles during guided outdoor UTV tours.webp" 
    alt="Group of people wearing safety helmets driving off-road vehicles down a narrow stone street during UTV tours." 
    title=" Group riding all-terrain vehicles during guided outdoor UTV tours"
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
    --- {lang === 'es' ? 'Aventura en San Miguel de Allende' : 'Adventure in San Miguel de Allende'} ---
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
    UTV para tours en San Miguel de Allende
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
Reconocido mundialmente por su arquitectura colonial, gastronomía y encanto cultural, San Miguel de Allende también es el escenario perfecto para la adrenalina al aire libre. En <a href="https://www.gueytours.com/" style={{ color: 'var(--orange, #d97736)', textDecoration: 'none', fontWeight: 'bold' }}>Guey Tours</a> transformamos tu visita con recorridos en UTV y expediciones todoterreno que te llevan mucho más allá del centro histórico. 
  </p>

  <p style={{ margin: 0, wordBreak: 'break-word' }}>
    Nuestras experiencias están diseñadas para parejas, grupos de amigos y familias que buscan aventura, naturaleza y una forma distinta de descubrir la región.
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



{/* Inicio de section: Explora San Miguel de Allende con Guey Tours */}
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
      maxWidth: '1160px',
      margin: '0 auto',
      width: '100%',
      boxSizing: 'border-box'
    }}
  >
    {/* Encabezado H2 y párrafos introductorios */}
    <div style={{ textAlign: 'center', marginBottom: '2.75rem', boxSizing: 'border-box' }}>
      <h2
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(1.85rem, 4vw, 3rem)',
          color: '#d97736',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          margin: '0 0 1rem 0',
          lineHeight: 1.2,
          wordBreak: 'break-word'
        }}
      >
        Explora San Miguel de Allende con Guey Tours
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
          margin: '0 auto 1rem auto',
          maxWidth: '860px',
          wordBreak: 'break-word'
        }}
      >
        A diferencia de las caminatas tradicionales por las calles empedradas, un tour en UTV con nosotros te sumerge en la naturaleza viva que rodea la ciudad.
      </p>
      <p
        style={{
          fontFamily: 'sans-serif',
          fontStyle: 'normal',
          fontWeight: '400',
          color: 'rgba(255, 255, 255, 0.85)',
          fontSize: 'clamp(1rem, 2vw, 18px)',
          lineHeight: '30px',
          margin: '0 auto',
          maxWidth: '860px',
          wordBreak: 'break-word'
        }}
      >
        Te llevamos por senderos poco explorados donde la historia, el paisaje y la emoción se combinan en cada kilómetro.
      </p>
    </div>

    {/* Imagen panorámica contenida con alt y title */}
    <div
      style={{
        marginBottom: '2.75rem',
        borderRadius: '16px',
        overflow: 'hidden',
        border: '1px solid rgba(217, 119, 54, 0.32)',
        boxShadow: '0 15px 35px rgba(0,0,0,0.5)',
        boxSizing: 'border-box',
        width: '100%'
      }}
    >
      <img
        src="/images/SEO-ES/Amigos felices en su recorrido en UTV por las calles de San Miguel de Allende.webp"
        alt="Fotografía de un grupo de amigos felices en su recorrido en UTV por las calles de San Miguel de Allende"
        title="Amigos felices en su recorrido en UTV por las calles de San Miguel de Allende"
        style={{
          display: 'block',
          width: '100%',
          height: 'clamp(220px, 34vw, 390px)',
          objectFit: 'cover',
          boxSizing: 'border-box'
        }}
      />
    </div>

    {/* 3 columnas simétricas en una sola fila en escritorio y 1 por una en móvil */}
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
        gap: 'clamp(1.25rem, 2.5vw, 2rem)',
        boxSizing: 'border-box',
        width: '100%'
      }}
    >
      {/* Bloque 1 */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(217, 119, 54, 0.05) 100%)',
          border: '1px solid rgba(217, 119, 54, 0.32)',
          borderRadius: '16px',
          padding: 'clamp(1.6rem, 3vw, 2.25rem) clamp(1.35rem, 2.5vw, 1.85rem)',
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
            color: '#d97736',
            fontSize: '1.25rem',
            fontWeight: '400',
            textTransform: 'uppercase',
            letterSpacing: '0.03em',
            margin: '0 0 0.75rem 0',
            fontFamily: 'var(--font-heading)',
            lineHeight: 1.3,
            wordBreak: 'break-word'
          }}
        >
          Fuera de lo convencional
        </div>
        <p
          style={{
            color: 'rgba(255, 255, 255, 0.84)',
            fontSize: '1rem',
            lineHeight: '30px',
            margin: 0,
            wordBreak: 'break-word'
          }}
        >
          Accedemos a rutas ocultas lejos del flujo turístico habitual.
        </p>
      </div>

      {/* Bloque 2 */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(217, 119, 54, 0.05) 100%)',
          border: '1px solid rgba(217, 119, 54, 0.32)',
          borderRadius: '16px',
          padding: 'clamp(1.6rem, 3vw, 2.25rem) clamp(1.35rem, 2.5vw, 1.85rem)',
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
            color: '#d97736',
            fontSize: '1.25rem',
            fontWeight: '400',
            textTransform: 'uppercase',
            letterSpacing: '0.03em',
            margin: '0 0 0.75rem 0',
            fontFamily: 'var(--font-heading)',
            lineHeight: 1.3,
            wordBreak: 'break-word'
          }}
        >
          Naturaleza y adrenalina
        </div>
        <p
          style={{
            color: 'rgba(255, 255, 255, 0.84)',
            fontSize: '1rem',
            lineHeight: '30px',
            margin: 0,
            wordBreak: 'break-word'
          }}
        >
          Disfruta de una auténtica aventura en UTV atravesando cañadas, arroyos y caminos de terracería.
        </p>
      </div>

      {/* Bloque 3 */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(217, 119, 54, 0.05) 100%)',
          border: '1px solid rgba(217, 119, 54, 0.32)',
          borderRadius: '16px',
          padding: 'clamp(1.6rem, 3vw, 2.25rem) clamp(1.35rem, 2.5vw, 1.85rem)',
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
            color: '#d97736',
            fontSize: '1.25rem',
            fontWeight: '400',
            textTransform: 'uppercase',
            letterSpacing: '0.03em',
            margin: '0 0 0.75rem 0',
            fontFamily: 'var(--font-heading)',
            lineHeight: 1.3,
            wordBreak: 'break-word'
          }}
        >
          Guías expertos
        </div>
        <p
          style={{
            color: 'rgba(255, 255, 255, 0.84)',
            fontSize: '1rem',
            lineHeight: '30px',
            margin: 0,
            wordBreak: 'break-word'
          }}
        >
          Nuestro equipo local lidera cada salida, compartiendo datos históricos de la zona y cuidando tu seguridad en todo momento.
        </p>
      </div>
    </div>
  </div>
</section>
{/* Fin de section: Explora San Miguel de Allende con Guey Tours */}
          




      

        
       {/* INICIO SECTION - 5 TARJETAS PERFECTAS RESPONSIVAS */}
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
  <div style={{ maxWidth: '1200px', margin: '0 auto', boxSizing: 'border-box', width: '100%' }}>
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
        Nuestros tours en San Miguel de Allende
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
          maxWidth: '820px',
          margin: '0 auto',
          wordBreak: 'break-word'
        }}
      >
        Ponemos a tu alcance hasta 5 rutas diferentes para que elijas la experiencia de conducción que mejor se adapte a tu plan de viaje:
      </p>
    </div>

    {/* Contenedor Grid Unificado (3 arriba + 2 centradas abajo en escritorio, 1 por columna en móvil) */}
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
        gap: '2rem',
        maxWidth: '1160px',
        margin: '0 auto',
        boxSizing: 'border-box',
        width: '100%'
      }}
    >
      {/* --- TARJETA 1: Tour por el Centro histórico --- */}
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
            src="/images/SEO-ES/Guey Tours combina tours en cuatrimoto con una divertida aventura de tour por la Ciudad.webp"
            alt="Dos mujeres con gafas disfrutando de un UTV tour por la ciudad de Guey Tours en un cuatrimoto por San Miguel de Allende."
            title="Guey Tours combina UTV tours en cuatrimoto con una divertida aventura de tour por la Ciudad"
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
          <div>
            <div
              style={{
                display: 'inline-block',
                background: 'rgba(217, 119, 54, 0.15)',
                color: 'var(--orange, #d97736)',
                padding: '0.25rem 0.75rem',
                borderRadius: '20px',
                fontSize: '0.85rem',
                fontWeight: 'bold',
                marginBottom: '0.75rem',
                border: '1px solid rgba(217, 119, 54, 0.3)'
              }}
            >
              ⏱ Duración: 1 Hora
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.4rem',
                color: '#fff',
                textTransform: 'uppercase',
                margin: '0 0 0.75rem 0',
                wordBreak: 'break-word'
              }}
            >
              Tour por el Centro histórico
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
              Descubre el corazón histórico y las afueras vibrantes de la ciudad en una ruta accesible que combina la cultura local con un manejo ligero y panorámico. Perfecto para una introducción al aire libre rápida y envolvente.
            </p>
          </div>
          <div>
            <a
              href="https://www.gueytours.com/tours/tour-el-centro-san-miguel"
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
              Conocer más
            </a>
          </div>
        </div>
      </div>

      {/* --- TARJETA 2: Tour en cuatrimoto por San Miguel de Allende --- */}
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
            src="/images/SEO-ES/Guey Tours Descubre la historia en UTV tours en cuatrimoto y tours en Buggy por San Miguel.webp"
            alt="Dos mujeres posando en un antiguo arco de piedra durante su aventura de Guey Tours con UTV tours en cuatrimoto y San Miguel Buggy tour."
            title="Guey Tours: Descubre la historia en UTV tours en cuatrimoto y tours en Buggy por San Miguel"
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
          <div>
            <div
              style={{
                display: 'inline-block',
                background: 'rgba(217, 119, 54, 0.15)',
                color: 'var(--orange, #d97736)',
                padding: '0.25rem 0.75rem',
                borderRadius: '20px',
                fontSize: '0.85rem',
                fontWeight: 'bold',
                marginBottom: '0.75rem',
                border: '1px solid rgba(217, 119, 54, 0.3)'
              }}
            >
              ⏱ Duración: 2 Horas
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.4rem',
                color: '#fff',
                textTransform: 'uppercase',
                margin: '0 0 0.75rem 0',
                wordBreak: 'break-word'
              }}
            >
              Tour en cuatrimoto por San Miguel de Allende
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
              Experimenta la emoción de un recorrido en buggy por senderos abiertos. Este tour ofrece una forma cómoda pero atrevida de navegar por caminos polvorientos y espacios panorámicos abiertos.
            </p>
          </div>
          <div>
            <a
              href="https://www.gueytours.com/tours/san-miguel-viejo"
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
              Conocer más
            </a>
          </div>
        </div>
      </div>

      {/* --- TARJETA 3: Tour en cuatrimoto en Atotonilco --- */}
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
            src="/images/SEO-ES/Guey Tours - Tours en cuatrimoto por Atotonilco en UTV.webp"
            alt="Un UTV gris Can-Am, parte de la flota de Tours en cuatrimoto de Guey Tours, estacionado frente a la histórica iglesia de Atotonilco."
            title="Guey Tours: Tours en cuatrimoto por Atotonilco en UTV"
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
          <div>
            <div
              style={{
                display: 'inline-block',
                background: 'rgba(217, 119, 54, 0.15)',
                color: 'var(--orange, #d97736)',
                padding: '0.25rem 0.75rem',
                borderRadius: '20px',
                fontSize: '0.85rem',
                fontWeight: 'bold',
                marginBottom: '0.75rem',
                border: '1px solid rgba(217, 119, 54, 0.3)'
              }}
            >
              ⏱ Duración: 2 Horas
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.4rem',
                color: '#fff',
                textTransform: 'uppercase',
                margin: '0 0 0.75rem 0',
                wordBreak: 'break-word'
              }}
            >
              Tour en cuatrimoto en Atotonilco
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
              Cabalga hacia el icónico santuario de Atotonilco. Esta ruta ofrece una combinación única de monumentos históricos y terreno dinámico que mantiene tu energía al máximo.
            </p>
          </div>
          <div>
            <a
              href="https://www.gueytours.com/tours/atotonilco"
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
              Conocer más
            </a>
          </div>
        </div>
      </div>

      {/* --- TARJETA 4: Tour en cuatrimoto en Atascadero --- */}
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
            src="/images/SEO-ES/Guey Tours UTV Tours en cuatrimoto y Paseos en Convoy por Atascadero.webp"
            alt="Una caravana de UTV conduciendo por una calle empedrada en Atascadero durante una excursión de Guey Tours."
            title="Guey Tours: UTV Tours en cuatrimoto y Paseos en Convoy por Atascadero"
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
          <div>
            <div
              style={{
                display: 'inline-block',
                background: 'rgba(217, 119, 54, 0.15)',
                color: 'var(--orange, #d97736)',
                padding: '0.25rem 0.75rem',
                borderRadius: '20px',
                fontSize: '0.85rem',
                fontWeight: 'bold',
                marginBottom: '0.75rem',
                border: '1px solid rgba(217, 119, 54, 0.3)'
              }}
            >
              ⏱ Duración: 2 Horas
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.4rem',
                color: '#fff',
                textTransform: 'uppercase',
                margin: '0 0 0.75rem 0',
                wordBreak: 'break-word'
              }}
            >
              Tour en cuatrimoto en Atascadero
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
              Navega a través de encantadoras calles históricas y caminos empedrados tradicionales. Esta ruta combina la arquitectura colonial local con un paseo atractivo y dinámico a través de pintorescos vecindarios urbanos.
            </p>
          </div>
          <div>
            <a
              href="https://www.gueytours.com/tours/atascadero"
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
              Conocer más
            </a>
          </div>
        </div>
      </div>

      {/* --- TARJETA 5: Tour en cuatrimoto en Agua Espinosa --- */}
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
            src="/images/SEO-ES/Guey Tours Explorando Agua Espinoza en Emocionantes UTV tours en cuatrimoto.webp"
            alt="Un grupo de motociclistas en UTV tours en cuatrimoto, liderados por Guey Tours, en un sendero polvoriento a través del árido paisaje de Agua Espinoza."
            title="Guey Tours Explorando Agua Espinoza en Emocionantes UTV tours en cuatrimoto"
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
          <div>
            <div
              style={{
                display: 'inline-block',
                background: 'rgba(217, 119, 54, 0.15)',
                color: 'var(--orange, #d97736)',
                padding: '0.25rem 0.75rem',
                borderRadius: '20px',
                fontSize: '0.85rem',
                fontWeight: 'bold',
                marginBottom: '0.75rem',
                border: '1px solid rgba(217, 119, 54, 0.3)'
              }}
            >
              ⏱ Duración: 2 Horas
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.4rem',
                color: '#fff',
                textTransform: 'uppercase',
                margin: '0 0 0.75rem 0',
                wordBreak: 'break-word'
              }}
            >
              Tour en cuatrimoto en Agua Espinosa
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
              Sumérgete en paisajes exuberantes esculpidos por el agua. Este sendero panorámico te obsequia diversos terrenos, vegetación rica y gratificantes miradores naturales.
            </p>
          </div>
          <div>
            <a
              href="https://www.gueytours.com/tours/agua-espinoza"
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
              Conocer más
            </a>
          </div>
        </div>
      </div>
    </div>

    {/* --- BOTÓN GLOBAL INFERIOR --- */}
    <div style={{ textAlign: 'center', marginTop: '4rem', boxSizing: 'border-box' }}>
      <a
        href="https://www.gueytours.com/#tours"
        style={{
          display: 'inline-block',
          background: 'var(--orange, #d97736)',
          color: '#fff',
          padding: '1rem 2.5rem',
          borderRadius: '8px',
          fontWeight: 'bold',
          fontFamily: 'var(--font-heading)',
          textDecoration: 'none',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          boxShadow: '0 10px 25px rgba(217, 119, 54, 0.3)',
          transition: 'opacity 0.3s ease'
        }}
      >
        Ver nuestros tours
      </a>
    </div>
  </div>
</section>
{/* FIN SECTION - 5 TARJETAS PERFECTAS */}


          
          
          
{/* Inicio de section wild (Descubre San Miguel más allá del centro de la ciudad) */}
<section
  style={{
    padding: 'clamp(3.5rem, 6vw, 6rem) clamp(1rem, 3vw, 1.5rem)',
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
        Descubre San Miguel más allá del centro de la ciudad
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

    {/* Contenedor Principal con Imagen Arriba y Párrafos */}
    <div
      style={{
        maxWidth: '900px',
        margin: '0 auto',
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(217, 119, 54, 0.06) 100%)',
        border: '1px solid rgba(217, 119, 54, 0.3)',
        borderRadius: '20px',
        padding: 'clamp(1.5rem, 3.5vw, 3rem)',
        boxShadow: '0 15px 35px rgba(0,0,0,0.5)',
        backdropFilter: 'blur(10px)',
        boxSizing: 'border-box',
        minWidth: 0,
        width: '100%'
      }}
    >
      {/* Imagen superior */}
      <div
        style={{
          marginBottom: '2rem',
          borderRadius: '14px',
          overflow: 'hidden',
          border: '1px solid rgba(217, 119, 54, 0.28)',
          boxShadow: '0 10px 25px rgba(0,0,0,0.45)',
          boxSizing: 'border-box',
          width: '100%'
        }}
      >
        <img
          src="/images/SEO-ES/Amigos disfrutando UTV tours por calles de San Miguel de Allende.webp"
          alt="Fotografía de un grupo de amigos disfrutando UTV tours por calles de San Miguel de Allende"
          title="Amigos disfrutando UTV tours por calles de San Miguel de Allende"
          style={{
            display: 'block',
            width: '100%',
            height: 'clamp(210px, 32vw, 360px)',
            objectFit: 'cover',
            boxSizing: 'border-box'
          }}
        />
      </div>

      {/* Párrafo Destacado / Introductorio */}
      <p
        style={{
          fontFamily: 'sans-serif',
          fontStyle: 'normal',
          fontWeight: '400',
          color: '#fff',
          fontSize: 'clamp(1.05rem, 2vw, 1.25rem)',
          lineHeight: '30px',
          margin: '0 0 1.5rem 0',
          wordBreak: 'break-word',
          borderLeft: '4px solid var(--orange, #d97736)',
          paddingLeft: '1rem'
        }}
      >
        Conducir un vehículo 4x4 por los alrededores te regala una perspectiva completamente nueva del destino.
      </p>

      {/* Segundo Párrafo */}
      <p
        style={{
          fontFamily: 'sans-serif',
          fontStyle: 'normal',
          fontWeight: '400',
          color: 'rgba(255, 255, 255, 0.85)',
          fontSize: '17px',
          lineHeight: '30px',
          margin: '0 0 1.5rem 0',
          wordBreak: 'break-word'
        }}
      >
        Al alejarnos de la zona urbana, exploramos zonas rurales llenas de autenticidad, atravesamos caminos todoterreno rodeados de flora nativa, visitamos miradores privilegiados y conocemos comunidades cercanas donde el tiempo parece detenerse.
      </p>

      {/* Tercer Párrafo */}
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
        En <a href="https://www.gueytours.com/" style={{ color: 'var(--orange, #d97736)', textDecoration: 'none', fontWeight: 'bold' }}>Guey Tours</a> aprovechamos cada elemento del entorno (desde el polvo seco hasta los charcos de lluvia) para entregarte una vivencia inmersiva.
      </p>
    </div>
  </div>
</section>
{/* Fin de section wild */}


          
    
     {/* Inicio de section exp (Experiencias de Aventura / Adventure experiences) */}
<section style={{
  padding: '6rem 1.5rem',
  marginTop: '3rem',
  background: 'linear-gradient(180deg, #0b0b0b 0%, rgba(217, 119, 54, 0.04) 100%)',
  color: '#fff',
  fontFamily: 'sans-serif',
  position: 'relative',
  boxSizing: 'border-box',
  overflow: 'hidden',
  width: '100%'
}}>
  <style>{`
    .exp_grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      max-width: 1200px;
      margin: 0 auto;
      box-sizing: border-box;
      width: 100%;
    }
    @media (min-width: 992px) {
      .exp_grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }
    .exp_card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(217, 119, 54, 0.05) 100%);
      border: 1px solid rgba(217, 119, 54, 0.3);
      borderRadius: 16px;
      padding: 2.5rem 2rem;
      box-shadow: 0 10px 30px rgba(0,0,0,0.4);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      boxSizing: border-box;
      width: 100%;
      transition: transform 0.3s ease, border-color 0.3s ease;
    }
    .exp_card:hover {
      transform: translateY(-5px);
      border-color: rgba(217, 119, 54, 0.6);
    }
    .exp_link {
      color: var(--orange, #d97736);
      text-decoration: none;
      font-weight: 600;
      transition: opacity 0.3s ease;
    }
    .exp_link:hover {
      opacity: 0.8;
    }
  `}</style>

  <div style={{
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%',
    boxSizing: 'border-box'
  }}>
    
    {/* Título H2 */}
    <div style={{ textAlign: 'center', marginBottom: '4rem', boxSizing: 'border-box' }}>
      <h2 style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'clamp(2rem, 4vw, 3rem)',
        color: 'var(--orange, #d97736)',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        margin: '0 0 1rem 0',
        lineHeight: 1.2,
        wordBreak: 'break-word'
      }}>
        Experiencias de aventura en San Miguel de Allende
      </h2>
      <div style={{
        width: '80px',
        height: '3px',
        background: 'var(--orange, #d97736)',
        margin: '0 auto',
        boxShadow: '0 0 12px var(--orange, #d97736)'
      }} />
    </div>

    {/* Cuadrícula de 3 Tarjetas */}
    <div className="exp_grid">
      
      {/* Tarjeta 1: Aventuras en cuatrimoto (ATV) */}
      <div className="exp_card">
        <div>
          <span style={{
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
          }}>
            Cuatrimotos
          </span>
          <h3 style={{
            color: '#fff',
            fontSize: '1.35rem',
            margin: '0 0 1rem 0',
            fontFamily: 'var(--font-heading)',
            wordBreak: 'break-word',
            textTransform: 'uppercase'
          }}>
            Aventuras en cuatrimoto (ATV)
          </h3>
          <p style={{
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: '1rem',
            lineHeight: 1.7,
            margin: '0 0 1rem 0',
            wordBreak: 'break-word'
          }}>
            Si prefieres una conducción individual, ágil y llena de dinamismo, nuestras excursiones en cuatrimoto son ideales para sentir cada curva del camino.
          </p>
          <p style={{
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: '1rem',
            lineHeight: 1.7,
            margin: 0,
            wordBreak: 'break-word'
          }}>
            Si ya conoces la zona y deseas explorar a tu propio ritmo sin guía, también contamos con nuestro servicio de <a href="https://www.gueytours.com/atv-rentals" className="exp_link">renta de ATV</a> para que marques tu propio itinerario.
          </p>
        </div>
      </div>

      {/* Tarjeta 2: Aventuras en RZR */}
      <div className="exp_card">
        <div>
          <span style={{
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
          }}>
            RZR
          </span>
          <h3 style={{
            color: '#fff',
            fontSize: '1.35rem',
            margin: '0 0 1rem 0',
            fontFamily: 'var(--font-heading)',
            wordBreak: 'break-word',
            textTransform: 'uppercase'
          }}>
            Aventuras en RZR
          </h3>
          <p style={{
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: '1rem',
            lineHeight: 1.7,
            margin: 0,
            wordBreak: 'break-word'
          }}>
            Para quienes buscan máxima potencia, suspensión de alto rendimiento y comodidad para viajar acompañado, ofrecemos recorridos guiados en RZR de último modelo, perfectos para compartir el trayecto con total estabilidad.
          </p>
        </div>
      </div>

      {/* Tarjeta 3: Experiencias privadas */}
      <div className="exp_card">
        <div>
          <span style={{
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
          }}>
            Privado
          </span>
          <h3 style={{
            color: '#fff',
            fontSize: '1.35rem',
            margin: '0 0 1rem 0',
            fontFamily: 'var(--font-heading)',
            wordBreak: 'break-word',
            textTransform: 'uppercase'
          }}>
            Experiencias privadas
          </h3>
          <p style={{
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: '1rem',
            lineHeight: 1.7,
            margin: 0,
            wordBreak: 'break-word'
          }}>
            Diseñamos tours privados y personalizados pensados especialmente para parejas que buscan una escapada romántica distinta, familias que desean un ritmo adaptado a sus integrantes o grupos de amigos que quieren celebrar una ocasión especial con atención exclusiva.
          </p>
        </div>
      </div>

    </div>

  </div>
</section>
{/* Fin de section exp */}


          

          

          

        {/* INICIO SECTION 5 */}
<section style={{
  padding: '6rem 2rem',
  background: '#0b0b0b',
  color: '#fff',
  fontFamily: 'sans-serif',
  position: 'relative'
}}>
  <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
    
    {/* Título H2 y Párrafo Introductorio */}
    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
      <h2 style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'clamp(2.2rem, 4vw, 3rem)',
        color: 'var(--orange, #d97736)',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        margin: '0 0 1rem 0',
        lineHeight: 1.2
      }}>
        {lang === 'es' ? '¿Por qué elegir Guey Tours?' : 'Why Choose Guey Tours?'}
      </h2>
      <div style={{
        width: '80px',
        height: '3px',
        background: 'var(--orange, #d97736)',
        margin: '0 auto 2rem auto',
        boxShadow: '0 0 12px var(--orange, #d97736)'
      }} />
      <p style={{
        fontFamily: 'sans-serif',
        fontStyle: 'normal',
        fontWeight: '400',
        color: 'rgba(255, 255, 255, 0.85)',
        fontSize: '18px',
        lineHeight: 1.8,
        maxWidth: '800px',
        margin: '0 auto',
        wordBreak: 'break-word'
      }}>
        {lang === 'es' ? (
          <>
            En <a href="https://www.gueytours.com/" style={{ color: 'var(--orange, #d97736)', textDecoration: 'none' }}>Guey Tours,</a> nos enfocamos en ofrecer experiencias inolvidables y emocionantes:
          </>
        ) : (
          <>
            At <a href="https://www.gueytours.com/" style={{ color: 'var(--orange, #d97736)', textDecoration: 'none' }}>Guey Tours,</a> we focus on delivering unforgettable and exciting experiences:
          </>
        )}
      </p>
    </div>

    {/* Contenedor de Tarjetas (Grid) */}
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
      gap: '2rem',
      justifyContent: 'center',
      marginBottom: '4rem'
    }}>
      
      {/* --- TARJETA 1: Local Knowledge --- */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(217, 119, 54, 0.08) 100%)',
        border: '1px solid rgba(217, 119, 54, 0.4)',
        borderRadius: '16px',
        padding: '2.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.2rem',
        boxShadow: '0 15px 35px rgba(0,0,0,0.6)'
      }}>
        <h3 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.4rem',
          color: 'var(--orange, #d97736)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          margin: 0,
          borderBottom: '1px solid rgba(217, 119, 54, 0.2)',
          paddingBottom: '0.8rem'
        }}>
          {lang === 'es' ? 'Conocimiento local' : 'Local Knowledge'}
        </h3>
        <p style={{
          color: 'rgba(255, 255, 255, 0.85)',
          fontSize: '16px',
          lineHeight: 1.6,
          margin: 0
        }}>
          {lang === 'es'
            ? 'Guías locales apasionados que conocen cada sendero secreto y rincón histórico.'
            : 'Passionate local guides who know every secret trail and historic spot.'}
        </p>
      </div>

      {/* --- TARJETA 2: English-Speaking Staff --- */}
      <div style={{
        background: '#000',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        borderRadius: '16px',
        padding: '2.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.2rem',
        boxShadow: '0 15px 35px rgba(0,0,0,0.6)'
      }}>
        <h3 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.4rem',
          color: '#fff',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          margin: 0,
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          paddingBottom: '0.8rem'
        }}>
          {lang === 'es' ? 'Personal bilingüe' : 'English-Speaking Staff'}
        </h3>
        <p style={{
          color: 'rgba(255, 255, 255, 0.85)',
          fontSize: '16px',
          lineHeight: 1.6,
          margin: 0
        }}>
          {lang === 'es'
            ? 'Comunicación clara, amigable y atención personalizada para viajeros internacionales.'
            : 'Clear, friendly communication and personalized attention for international travelers.'}
        </p>
      </div>

      {/* --- TARJETA 3: Safety-Focused --- */}
      <div style={{
        background: '#000',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        borderRadius: '16px',
        padding: '2.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.2rem',
        boxShadow: '0 15px 35px rgba(0,0,0,0.6)'
      }}>
        <h3 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.4rem',
          color: '#fff',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          margin: 0,
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          paddingBottom: '0.8rem'
        }}>
          {lang === 'es' ? 'Enfoque en la seguridad' : 'Safety-Focused'}
        </h3>
        <p style={{
          color: 'rgba(255, 255, 255, 0.85)',
          fontSize: '16px',
          lineHeight: 1.6,
          margin: 0
        }}>
          {lang === 'es'
            ? 'Equipo de protección de primera calidad, orientaciones completas y asistencia constante en los senderos.'
            : 'Top-quality safety gear, full orientations, and constant trail support.'}
        </p>
      </div>

      {/* --- TARJETA 4: Quality Vehicles --- */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(217, 119, 54, 0.08) 100%)',
        border: '1px solid rgba(217, 119, 54, 0.4)',
        borderRadius: '16px',
        padding: '2.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.2rem',
        boxShadow: '0 15px 35px rgba(0,0,0,0.6)'
      }}>
        <h3 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.4rem',
          color: 'var(--orange, #d97736)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          margin: 0,
          borderBottom: '1px solid rgba(217, 119, 54, 0.2)',
          paddingBottom: '0.8rem'
        }}>
          {lang === 'es' ? 'Vehículos de calidad' : 'Quality Vehicles'}
        </h3>
        <p style={{
          color: 'rgba(255, 255, 255, 0.85)',
          fontSize: '16px',
          lineHeight: 1.6,
          margin: 0
        }}>
          {lang === 'es'
            ? 'Vehículos recreativos meticulosamente mantenidos y modelos de vehículos utilitarios listos para la conducción off-road.'
            : 'Meticulously maintained recreational vehicles and off-road utility vehicle models ready for off-road driving.'}
        </p>
      </div>

      {/* --- TARJETA 5: Pure Thrills (Ocupa espacio o se alinea) --- */}
      <div style={{
        background: '#000',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        borderRadius: '16px',
        padding: '2.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.2rem',
        boxShadow: '0 15px 35px rgba(0,0,0,0.6)',
        gridColumn: '1 / -1',
        maxWidth: '650px',
        margin: '0 auto',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        <h3 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.4rem',
          color: '#fff',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          margin: 0,
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          paddingBottom: '0.8rem'
        }}>
          {lang === 'es' ? 'Emociones puras' : 'Pure Thrills'}
        </h3>
        <p style={{
          color: 'rgba(255, 255, 255, 0.85)',
          fontSize: '16px',
          lineHeight: 1.6,
          margin: 0
        }}>
          {lang === 'es'
            ? 'Itinerarios hechos a la medida diseñados en torno a una auténtica aventura en UTV de alta energía.'
            : 'Tailor-made itineraries built around genuine, high-energy UTV adventure.'}
        </p>
      </div>

    </div>

    {/* Botón de Llamado a la Acción (CTA) */}
    <div style={{ textAlign: 'center' }}>
      <a
        href="https://api.whatsapp.com/send/?phone=5214151090021&text=Hi%21+I%27d+like+to+reserve+the+Honda+150+Motorbike.+Could+you+let+me+know+availability%3F&type=phone_number&app_absent=0"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-block',
          background: 'var(--orange, #d97736)',
          color: '#ffffff',
          fontFamily: 'var(--font-heading)',
          fontSize: '1.1rem',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          fontWeight: '700',
          padding: '1rem 2.5rem',
          borderRadius: '50px',
          textDecoration: 'none',
          boxShadow: '0 8px 20px rgba(217, 119, 54, 0.4)',
          transition: 'all 0.3s ease'
        }}
      >
        {lang === 'es' ? 'Planifica tu aventura' : 'Plan your adventure'}
      </a>
    </div>

  </div>
</section>
{/* FIN SECTION 5 */}


          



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
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(232,84,26,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: '860px', margin: '0 auto', padding: '0 2rem' }}>

          {/* Encabezado */}
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{
              fontFamily: 'var(--font-heading)',
              color: 'var(--orange)',
              fontSize: '0.85rem',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              marginBottom: '0.5rem',
            }}>
              ——— {lang === 'en' ? 'Got questions?' : '¿Tienes preguntas?'} ———
            </div>
            <h2 className="section-heading">
              {lang === 'en' ? 'FAQs about UTV tours' : 'Preguntas frecuentes sobre recorridos en UTV'}
            </h2>
            <div className="section-divider" style={{ marginTop: '1rem' }} />
          </div>

          {/* Acordeón de Preguntas */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {[
              {
                q_en: 'What is a UTV and how does it differ from an ATV?',
                q_es: '¿Qué es un UTV y en qué se diferencia de una cuatrimoto (ATV)?',
                a_en: 'A UTV (Utility Terrain Vehicle) is a side-by-side 4x4 vehicle equipped with bucket seats, seatbelts, a steering wheel, and a protective roll cage, making it ideal for passengers who want to ride together comfortably on an off-road tour.',
                a_es: 'Un UTV (Utility Terrain Vehicle) es un vehículo 4x4 tipo side-by-side equipado con asientos individuales, cinturones de seguridad, volante y una jaula antivuelco protectora, lo que lo hace ideal para los pasajeros que desean viajar juntos cómodamente en un recorrido todoterreno.',
              },
              {
                q_en: 'Do I need a valid driver’s license to drive a UTV on your tours?',
                q_es: '¿Necesito una licencia de conducir vigente para manejar un UTV en sus tours?',
                a_en: 'Yes, all drivers must present a valid driver’s license to operate a UTV or take advantage of our RZR tours. Passengers of all ages are welcome to join the ride!',
                a_es: 'Sí, todos los conductores deben presentar una licencia de conducir vigente para operar un UTV o aprovechar nuestros alquileres de RZR. ¡Los pasajeros de todas las edades son bienvenidos a unirse al viaje!',
              },
              {
                q_en: 'What should I bring for a UTV adventure in San Miguel de Allende?',
                q_es: '¿Qué debo llevar para una aventura en UTV en San Miguel de Allende?',
                a_en: 'We recommend wearing comfortable clothing you don\'t mind getting dusty, closed-toe shoes, sunblock, and sunglasses. We provide helmets, goggles, and fresh water for your UTV adventure.',
                a_es: 'Recomendamos usar ropa cómoda que no te importe que se ensucie con polvo, calzado cerrado, protector solar y gafas de sol. Proporcionamos cascos, gafas protectoras y agua fresca para tu aventura en UTV.',
              },
              {
                q_en: 'Is a UTV tour suitable for beginners with no off-road driving experience?',
                q_es: '¿Es un tour en UTV adecuado para principiantes sin experiencia previa de manejo todoterreno?',
                a_en: 'Absolutely! Before hitting the trail, our bilingual guides provide hands-on instructions and a complete safety briefing so you feel totally confident mastering off-road driving on any terrain.',
                a_es: '¡Absolutamente! Antes de salir al sendero, nuestros guías bilingües ofrecen instrucciones prácticas y una sesión informativa completa de seguridad para que te sientas totalmente seguro dominando la conducción todoterreno en cualquier terreno.',
              },
            ].map((faq, i) => {
              const isOpen = openIndex === i
              const question = lang === 'es' ? faq.q_es : faq.q_en
              const answer = lang === 'es' ? faq.a_es : faq.a_en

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
                    <span style={{
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 700,
                      fontSize: '1rem',
                      letterSpacing: '0.02em',
                      color: isOpen ? 'var(--orange)' : 'white',
                      transition: 'color 0.3s',
                      lineHeight: 1.4,
                    }}>
                      {question}
                    </span>

                    <span style={{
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
                    }}>
                      +
                    </span>
                  </button>

                  <div style={{
                    overflow: 'hidden',
                    maxHeight: isOpen ? '400px' : '0',
                    transition: 'max-height 0.4s ease',
                  }}>
                    <p style={{
                      color: 'rgba(255,255,255,0.7)',
                      fontSize: '0.95rem',
                      lineHeight: 1.75,
                      padding: '0 1.75rem 1.5rem',
                      margin: 0,
                      fontFamily: 'var(--font-body)',
                    }}>
                      {answer}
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
          "name": "What is a UTV and how does it differ from an ATV?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A UTV (Utility Terrain Vehicle) is a side-by-side 4x4 vehicle equipped with bucket seats, seatbelts, a steering wheel, and a protective roll cage, making it ideal for passengers who want to ride together comfortably on an off-road tour."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need a valid driver’s license to drive a UTV on your tours?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, all drivers must present a valid driver’s license to operate a UTV or take advantage of our RSZ rentals. Passengers of all ages are welcome to join the ride!"
          }
        },
        {
          "@type": "Question",
          "name": "What should I bring for a UTV adventure in San Miguel de Allende?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We recommend wearing comfortable clothing you don't mind getting dusty, closed-toe shoes, sunblock, and sunglasses. We provide helmets, goggles, and fresh water for your UTV adventure."
          }
        },
        {
          "@type": "Question",
          "name": "Is a UTV tour suitable for beginners with no off-road driving experience?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Absolutely! Before hitting the trail, our bilingual guides provide hands-on instructions and a complete safety briefing so you feel totally confident mastering off-road driving on any terrain."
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
