'use client'

import { useLang } from '@/lib/i18n'
import { useState } from 'react'
import { MapPin, Mail, Phone, ExternalLink } from 'lucide-react'
import Image from 'next/image'
import Navbares from '@/components/Navbares'   // <-- NUEVO: Menú multilenguaje
import FooterEs from '@/components/FooterEs'

export default function MotorcycleRental() {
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
        esHref="/es/renta-de-motocicletas" 
        enHref="/motorcycle-rental" 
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
    src="/images/SEO-ES/Renta de motocicletas 1 - Amigos recorriendo San Miguel de Allende.webp" 
    alt="Fotografía sobre Renta de motocicletas 1 - Amigos recorriendo San Miguel de Allende en una Honda 150" 
    title="Renta de motocicletas 1 - Amigos recorriendo San Miguel de Allende"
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
    --- Descubre la libertad de la carretera abierta ---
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
    Renta de motocicletas en San Miguel de Allende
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
    ¿Buscas una forma práctica, ágil y diferente de moverte por la ciudad sin preocuparte por el tráfico o el estacionamiento? Nuestro servicio de renta de motocicletas te brinda la libertad total de descubrir San Miguel de Allende completamente a tu propio ritmo. 
  </p>

  <p style={{ margin: 0, wordBreak: 'break-word' }}>
    En <a href="https://www.gueytours.com/contact" style={{ color: 'var(--orange)', fontWeight: 600, textDecoration: 'none' }}>Guey Tours,</a> ponemos a tu alcance unidades confiables y fáciles de manejar para que explores calles coloniales y alrededores con total comodidad.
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
    Reserva ahora
  </a>
</div>



        {/* Segunda sección: Tres tarjetas (Videos con Alt/Title + Títulos + Botones) */}
<section
  style={{
    marginTop: '4.5rem',
    padding: '0 1.5rem',
    maxWidth: '1240px',
    marginLeft: 'auto',
    marginRight: 'auto',
    boxSizing: 'border-box',
    overflowX: 'hidden',
  }}
>
  <div style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto 2.75rem auto' }}>
    <h2
      style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'clamp(1.85rem, 3.8vw, 2.5rem)',
        textTransform: 'uppercase',
        color: 'var(--orange)',
        letterSpacing: '0.05em',
        lineHeight: 1.2,
        marginTop: 0,
        marginBottom: '0.9rem',
        wordBreak: 'break-word',
      }}
    >
      Explora San Miguel de Allende con nuestra renta de motocicletas
    </h2>

    <div
      style={{
        width: '72px',
        height: '2px',
        background: 'var(--orange)',
        margin: '0 auto 1.45rem auto',
      }}
    />

    <p
      style={{
        fontFamily: 'var(--font-body)',
        fontSize: 'clamp(1rem, 1.5vw, 1.06rem)',
        lineHeight: 1.75,
        color: 'rgba(255, 255, 255, 0.86)',
        margin: 0,
        wordBreak: 'break-word',
      }}
    >
      Elegir nuestro alquiler de motocicletas te permite vivir el destino con mucha mayor independencia. Ya sea que quieras visitar miradores panorámicos, barrios tradicionales o rincones poco conocidos, moverte en moto transforma tu viaje en una experiencia dinámica y flexible.
    </p>
  </div>

  <div
    style={{
      background:
        'radial-gradient(circle at 50% 0%, rgba(217, 119, 54, 0.11) 0%, rgba(20, 20, 20, 0.98) 55%, #111111 100%)',
      border: '1px solid rgba(255, 255, 255, 0.14)',
      borderRadius: '16px',
      padding: 'clamp(1.35rem, 3.2vw, 2.5rem)',
      boxShadow: '0 18px 42px rgba(0, 0, 0, 0.6)',
      boxSizing: 'border-box',
    }}
  >
    <div
      style={{
        borderRadius: '12px',
        overflow: 'hidden',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        background: '#080808',
        boxShadow: '0 12px 28px rgba(0, 0, 0, 0.55)',
      }}
    >
      <img
        src="/images/SEO-ES/Renta de motocicletas 2 - Honda 150 de Guey Tours en color rojo con fondo negro.webp"
        alt="Fotografía sobre Renta de motocicletas 2 - Honda 150 de Guey Tours en color rojo con fondo negro"
        title=" Renta de motocicletas 2 - Honda 150 de Guey Tours en color rojo con fondo negro"
        style={{
          width: '100%',
          height: 'auto',
          objectFit: 'cover',
          display: 'block',
        }}
      />
    </div>

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
        gap: '1.75rem',
        marginTop: '2.25rem',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          background: 'rgba(15, 15, 15, 0.9)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderTop: '2px solid var(--orange)',
          borderRadius: '12px',
          padding: '1.5rem 1.65rem',
          boxShadow: '0 8px 22px rgba(0, 0, 0, 0.4)',
          minWidth: 0,
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.15rem, 1.75vw, 1.35rem)',
            textTransform: 'uppercase',
            color: '#fff',
            letterSpacing: '0.04em',
            lineHeight: 1.3,
            marginTop: 0,
            marginBottom: '0.65rem',
            wordBreak: 'break-word',
          }}
        >
          Descubre la ciudad a tu propio ritmo
        </h3>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.98rem',
            lineHeight: 1.75,
            color: 'rgba(255, 255, 255, 0.84)',
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          ¡Olvídate de los horarios rígidos y las esperas innecesarias! Al contar con tu propia moto, tú decides dónde detenerte, cuánto tiempo quedarte y qué camino tomar en cada momento.
        </p>
      </div>

      <div
        style={{
          background: 'rgba(15, 15, 15, 0.9)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderTop: '2px solid var(--orange)',
          borderRadius: '12px',
          padding: '1.5rem 1.65rem',
          boxShadow: '0 8px 22px rgba(0, 0, 0, 0.4)',
          minWidth: 0,
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.15rem, 1.75vw, 1.35rem)',
            textTransform: 'uppercase',
            color: '#fff',
            letterSpacing: '0.04em',
            lineHeight: 1.3,
            marginTop: 0,
            marginBottom: '0.65rem',
            wordBreak: 'break-word',
          }}
        >
          Disfruta de una experiencia de conducción cómoda y ágil
        </h3>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.98rem',
            lineHeight: 1.75,
            color: 'rgba(255, 255, 255, 0.84)',
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          Nuestras unidades son ligeras, maniobrables y ideales para el entorno urbano. Podrás desplazarte con suavidad tanto por callejones empedrados como por avenidas abiertas durante tus recorridos en motocicleta.
        </p>
      </div>
    </div>
  </div>
</section>
{/* Segunda sección: Tres tarjetas (Videos + Títulos + Botones) */}




{/* --- SECCIÓN 3: Tarifas de renta de motocicleta Honda 150 --- */}
<section
  style={{
    marginTop: '4.5rem',
    padding: '0 1.5rem',
    maxWidth: '1320px',
    marginLeft: 'auto',
    marginRight: 'auto',
    boxSizing: 'border-box',
    overflowX: 'hidden',
  }}
>
  <div
    style={{
      background: 'linear-gradient(180deg, rgba(255,255,255,0.035) 0%, rgba(255,255,255,0.015) 100%)',
      border: '1px solid rgba(255, 255, 255, 0.12)',
      borderTop: '3px solid var(--orange)',
      borderRadius: '16px',
      padding: 'clamp(1.75rem, 3.5vw, 3rem)',
      boxShadow: '0 14px 36px rgba(0, 0, 0, 0.55)',
      boxSizing: 'border-box',
    }}
  >
    <div style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto 2.75rem auto' }}>
      <h2
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(1.85rem, 3.8vw, 2.5rem)',
          textTransform: 'uppercase',
          color: 'var(--orange)',
          letterSpacing: '0.05em',
          lineHeight: 1.2,
          marginTop: 0,
          marginBottom: '0.85rem',
          wordBreak: 'break-word',
        }}
      >
        Renta de motocicleta Honda 150 | Tarifas y opciones
      </h2>

      <div
        style={{
          width: '72px',
          height: '2px',
          background: 'var(--orange)',
          margin: '0 auto 1.35rem auto',
        }}
      />

      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(1rem, 1.5vw, 1.08rem)',
          lineHeight: 1.75,
          color: 'rgba(255, 255, 255, 0.88)',
          margin: 0,
          wordBreak: 'break-word',
        }}
      >
        Mantenemos opciones claras y accesibles para que elijas el plan que mejor se adapte a tu itinerario. Conoce nuestras opciones de Honda 150 – Tarifas de renta:
      </p>
    </div>

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
        gap: '1.5rem',
        alignItems: 'stretch',
      }}
    >
      <div
        style={{
          background: '#141414',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: '14px',
          padding: '2.15rem 1.75rem',
          minHeight: '260px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          gap: '1rem',
          boxSizing: 'border-box',
          minWidth: 0,
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.2rem, 1.6vw, 1.38rem)',
            textTransform: 'uppercase',
            color: '#fff',
            letterSpacing: '0.04em',
            lineHeight: 1.3,
            marginTop: 0,
            marginBottom: '0.25rem',
            wordBreak: 'break-word',
          }}
        >
          Renta de motocicleta por día completo
        </h3>

        <p
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.5rem, 2.3vw, 1.85rem)',
            fontWeight: 800,
            color: 'var(--orange)',
            lineHeight: 1.2,
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          $1,200 MXN / Día completo
        </p>

        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.98rem',
            lineHeight: 1.72,
            color: 'rgba(255, 255, 255, 0.84)',
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          Acceso durante todo el día, en un horario de 10:00 a. m. a 5:00 p. m., para recorrer San Miguel sin prisas.
        </p>
      </div>

      <div
        style={{
          background: '#171717',
          border: '1px solid var(--orange)',
          borderRadius: '14px',
          padding: '2.15rem 1.75rem',
          minHeight: '260px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          gap: '1rem',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
          boxSizing: 'border-box',
          minWidth: 0,
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.2rem, 1.6vw, 1.38rem)',
            textTransform: 'uppercase',
            color: '#fff',
            letterSpacing: '0.04em',
            lineHeight: 1.3,
            marginTop: 0,
            marginBottom: '0.25rem',
            wordBreak: 'break-word',
          }}
        >
          Renta de motocicleta por hora
        </h3>

        <p
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.5rem, 2.3vw, 1.85rem)',
            fontWeight: 800,
            color: 'var(--orange)',
            lineHeight: 1.2,
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          $500 MXN / Por hora
        </p>

        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.98rem',
            lineHeight: 1.72,
            color: 'rgba(255, 255, 255, 0.84)',
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          Ideal para traslados rápidos, paseos cortos por la ciudad y recorridos espontáneos.
        </p>
      </div>

      <div
        style={{
          background: '#141414',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: '14px',
          padding: '2.15rem 1.75rem',
          minHeight: '260px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          gap: '1rem',
          boxSizing: 'border-box',
          minWidth: 0,
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.2rem, 1.6vw, 1.38rem)',
            textTransform: 'uppercase',
            color: '#fff',
            letterSpacing: '0.04em',
            lineHeight: 1.3,
            marginTop: 0,
            marginBottom: '0.25rem',
            wordBreak: 'break-word',
          }}
        >
          Renta de motocicleta por 24 horas
        </h3>

        <p
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.5rem, 2.3vw, 1.85rem)',
            fontWeight: 800,
            color: 'var(--orange)',
            lineHeight: 1.2,
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          $1,500 MXN / 24 horas
        </p>

        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.98rem',
            lineHeight: 1.72,
            color: 'rgba(255, 255, 255, 0.84)',
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          Libertad total durante un día completo de corrido para viajeros que buscan máxima flexibilidad.
        </p>
      </div>
    </div>

    <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
      <a
        href="https://www.gueytours.com/contact"
        style={{
          display: 'inline-block',
          background: 'var(--orange)',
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
        }}
      >
        Reserva tu motocicleta
      </a>
    </div>
  </div>
</section>
{/* --- FIN SECCIÓN 3: Tarifas de renta de motocicleta Honda 150 --- */}





          


        {/* --- SECCIÓN 4: What's Included in your motorcycle rental --- */}
<section
  style={{
    marginTop: '4.5rem',
    padding: '0 1.5rem',
    maxWidth: '1240px',
    marginLeft: 'auto',
    marginRight: 'auto',
    boxSizing: 'border-box',
    overflowX: 'hidden',
  }}
>
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
      gap: '2.5rem',
      alignItems: 'start',
      background: '#111111',
      border: '1px solid rgba(255, 255, 255, 0.12)',
      borderRadius: '14px',
      padding: 'clamp(1.75rem, 3.5vw, 3rem)',
      boxSizing: 'border-box',
    }}
  >
    <div style={{ minWidth: 0 }}>
      <h2
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(1.85rem, 3.6vw, 2.45rem)',
          textTransform: 'uppercase',
          color: 'var(--orange)',
          letterSpacing: '0.05em',
          lineHeight: 1.2,
          marginTop: 0,
          marginBottom: '1rem',
          wordBreak: 'break-word',
        }}
      >
        ¿Qué incluye la renta de tu motocicleta?
      </h2>

      <div
        style={{
          width: '68px',
          height: '2px',
          background: 'var(--orange)',
          marginBottom: '1.25rem',
        }}
      />

      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(1rem, 1.5vw, 1.06rem)',
          lineHeight: 1.75,
          color: 'rgba(255, 255, 255, 0.86)',
          margin: 0,
          wordBreak: 'break-word',
        }}
      >
        Cada servicio de renta de motocicletas con nosotros está preparado para que salgas a rodar con total confianza desde el primer minuto:
      </p>
    </div>

    <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
      <div
        style={{
          paddingBottom: '1.35rem',
          marginBottom: '1.35rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.15rem',
            textTransform: 'uppercase',
            color: '#fff',
            letterSpacing: '0.04em',
            lineHeight: 1.3,
            fontWeight: 700,
            marginTop: 0,
            marginBottom: '0.4rem',
            wordBreak: 'break-word',
          }}
        >
          Casco y combustible incluidos
        </p>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.98rem',
            lineHeight: 1.7,
            color: 'rgba(255, 255, 255, 0.82)',
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          Equipo de protección certificado y tanque listo para iniciar tu recorrido sin contratiempos.
        </p>
      </div>

      <div
        style={{
          paddingBottom: '1.35rem',
          marginBottom: '1.35rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.15rem',
            textTransform: 'uppercase',
            color: '#fff',
            letterSpacing: '0.04em',
            lineHeight: 1.3,
            fontWeight: 700,
            marginTop: 0,
            marginBottom: '0.4rem',
            wordBreak: 'break-word',
          }}
        >
          Instrucciones de conducción:
        </p>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.98rem',
            lineHeight: 1.7,
            color: 'rgba(255, 255, 255, 0.82)',
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          Orientación clara sobre el funcionamiento de la unidad y recomendaciones viales locales antes de salir.
        </p>
      </div>

      <div>
        <p
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.15rem',
            textTransform: 'uppercase',
            color: '#fff',
            letterSpacing: '0.04em',
            lineHeight: 1.3,
            fontWeight: 700,
            marginTop: 0,
            marginBottom: '0.4rem',
            wordBreak: 'break-word',
          }}
        >
          Seguro de gastos médicos:
        </p>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.98rem',
            lineHeight: 1.7,
            color: 'rgba(255, 255, 255, 0.82)',
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          Cobertura incluida para respaldar tu seguridad y tranquilidad en todo momento.
        </p>
      </div>
    </div>
  </div>
</section>
{/* --- FIN SECCIÓN 4: What's Included in your motorcycle rental --- */}

          {/* --- SECCIÓN: Requisitos para rentar una motocicleta --- */}
<section
  style={{
    marginTop: '4.5rem',
    padding: '0 1.5rem',
    maxWidth: '1240px',
    marginLeft: 'auto',
    marginRight: 'auto',
    boxSizing: 'border-box',
    overflowX: 'hidden',
  }}
>
  <div style={{ textAlign: 'center', marginBottom: '2.75rem' }}>
    <h2
      style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'clamp(1.85rem, 3.8vw, 2.5rem)',
        color: 'var(--orange, #d97736)',
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        lineHeight: 1.2,
        margin: '0 0 0.85rem 0',
        wordBreak: 'break-word',
      }}
    >
      Requisitos para rentar una motocicleta
    </h2>

    <div
      style={{
        width: '100px',
        height: '2px',
        background: 'var(--orange, #d97736)',
        margin: '0 auto 1.35rem auto',
        boxShadow: '0 0 10px var(--orange, #d97736)',
      }}
    />

    <p
      style={{
        fontFamily: 'var(--font-body)',
        fontSize: 'clamp(1rem, 1.5vw, 1.08rem)',
        lineHeight: 1.75,
        color: 'rgba(255, 255, 255, 0.88)',
        maxWidth: '820px',
        margin: '0 auto',
        wordBreak: 'break-word',
      }}
    >
      Antes de recoger tu unidad, asegúrate de cumplir con estos sencillos requisitos:
    </p>
  </div>

  <div
    style={{
      background: '#000',
      border: '1px solid rgba(217, 119, 54, 0.3)',
      borderRadius: '16px',
      overflow: 'hidden',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
      boxShadow: '0 15px 35px rgba(0,0,0,0.6)',
      boxSizing: 'border-box',
    }}
  >
    <div
      style={{
        width: '100%',
        minHeight: '320px',
        height: '100%',
        overflow: 'hidden',
        background: '#000',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
        borderRight: '1px solid rgba(217, 119, 54, 0.15)',
        boxSizing: 'border-box',
      }}
    >
      <video
        src="/images/SEO-ES/Renta de motocicletas 3 - Video para mostrar la Honda 150.mp4"
        autoPlay
        loop
        muted
        playsInline
        title="Renta de motocicletas 3 - Video para mostrar la Honda 150"
        style={{
          width: '100%',
          height: '100%',
          maxHeight: '420px',
          objectFit: 'contain',
          display: 'block',
        }}
      />
    </div>

    <div
      style={{
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        flex: 1,
        gap: '1.35rem',
        boxSizing: 'border-box',
        minWidth: 0,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }} id="card-requirements">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '6px',
            background: 'rgba(255,255,255,0.05)',
            padding: '5px',
            borderRadius: '8px',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <button
            type="button"
            onClick={(e) => {
              const container = e.currentTarget.closest('#card-requirements');
              container?.querySelectorAll('button').forEach((b) => {
                b.style.background = 'transparent';
                b.style.color = 'rgba(255,255,255,0.7)';
              });
              e.currentTarget.style.background = 'var(--orange, #d97736)';
              e.currentTarget.style.color = '#fff';
              const titleEl = container?.querySelector('.req-title');
              const contentEl = container?.querySelector('.req-content');
              if (titleEl) titleEl.textContent = 'Licencia de conducir vigente:';
              if (contentEl) {
                contentEl.textContent =
                  'Es indispensable presentar una licencia de conducir activa y vigente (ser mayor de 18 años).';
              }
            }}
            style={{
              background: 'var(--orange, #d97736)',
              color: '#fff',
              border: 'none',
              padding: '0.55rem 0.5rem',
              fontSize: '0.75rem',
              fontWeight: 'bold',
              borderRadius: '6px',
              cursor: 'pointer',
              fontFamily: 'var(--font-heading)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
            }}
          >
            Licencia
          </button>

          <button
            type="button"
            onClick={(e) => {
              const container = e.currentTarget.closest('#card-requirements');
              container?.querySelectorAll('button').forEach((b) => {
                b.style.background = 'transparent';
                b.style.color = 'rgba(255,255,255,0.7)';
              });
              e.currentTarget.style.background = 'var(--orange, #d97736)';
              e.currentTarget.style.color = '#fff';
              const titleEl = container?.querySelector('.req-title');
              const contentEl = container?.querySelector('.req-content');
              if (titleEl) titleEl.textContent = 'Depósito de garantía:';
              if (contentEl) {
                contentEl.textContent =
                  'Se solicita un depósito reembolsable al momento de la entrega de la motocicleta.';
              }
            }}
            style={{
              background: 'transparent',
              color: 'rgba(255,255,255,0.7)',
              border: 'none',
              padding: '0.55rem 0.5rem',
              fontSize: '0.75rem',
              fontWeight: 'bold',
              borderRadius: '6px',
              cursor: 'pointer',
              fontFamily: 'var(--font-heading)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
            }}
          >
            Depósito
          </button>

          <button
            type="button"
            onClick={(e) => {
              const container = e.currentTarget.closest('#card-requirements');
              container?.querySelectorAll('button').forEach((b) => {
                b.style.background = 'transparent';
                b.style.color = 'rgba(255,255,255,0.7)';
              });
              e.currentTarget.style.background = 'var(--orange, #d97736)';
              e.currentTarget.style.color = '#fff';
              const titleEl = container?.querySelector('.req-title');
              const contentEl = container?.querySelector('.req-content');
              if (titleEl) titleEl.textContent = 'Contrato de renta firmado:';
              if (contentEl) {
                contentEl.textContent =
                  'Revisión y firma de nuestro acuerdo de renta antes de comenzar tu trayecto.';
              }
            }}
            style={{
              background: 'transparent',
              color: 'rgba(255,255,255,0.7)',
              border: 'none',
              padding: '0.55rem 0.5rem',
              fontSize: '0.75rem',
              fontWeight: 'bold',
              borderRadius: '6px',
              cursor: 'pointer',
              fontFamily: 'var(--font-heading)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
            }}
          >
            Contrato
          </button>
        </div>

        <div
          style={{
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(217, 119, 54, 0.2)',
            borderRadius: '10px',
            padding: '1.25rem',
            minHeight: '115px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: '0.5rem',
          }}
        >
          <p
            className="req-title"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.15rem',
              color: 'var(--orange, #d97736)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              fontWeight: 700,
              margin: 0,
              wordBreak: 'break-word',
            }}
          >
            Licencia de conducir vigente:
          </p>
          <p
            className="req-content"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.98rem',
              color: 'rgba(255,255,255,0.9)',
              lineHeight: 1.65,
              margin: 0,
              wordBreak: 'break-word',
            }}
          >
            Es indispensable presentar una licencia de conducir activa y vigente (ser mayor de 18 años).
          </p>
        </div>
      </div>

      <div style={{ marginTop: 'auto', paddingTop: '0.5rem', textAlign: 'center' }}>
        <a
          href="https://www.gueytours.com/contact"
          style={{
            display: 'inline-block',
            background: 'transparent',
            color: 'var(--orange, #d97736)',
            border: '2px solid var(--orange, #d97736)',
            padding: '0.8rem 1.8rem',
            borderRadius: '50px',
            fontWeight: 'bold',
            fontFamily: 'var(--font-heading)',
            textDecoration: 'none',
            textTransform: 'uppercase',
            fontSize: '0.85rem',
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
          Reserva tu motocicleta
        </a>
      </div>
    </div>
  </div>
</section>
{/* --- FIN SECCIÓN: Requisitos para rentar una motocicleta --- */}





          

        

          

       {/* --- SECCIÓN 6: Discover motorcycle adventure tours in Mexico --- */}
<section
  style={{
    marginTop: '4.5rem',
    padding: '0 1.5rem',
    maxWidth: '1240px',
    marginLeft: 'auto',
    marginRight: 'auto',
    boxSizing: 'border-box',
    overflowX: 'hidden',
  }}
>
  <div
    style={{
      background: '#111111',
      border: '1px solid rgba(255, 255, 255, 0.12)',
      borderTop: '3px solid var(--orange, #d97736)',
      borderRadius: '16px',
      padding: 'clamp(1.75rem, 3.5vw, 3rem)',
      boxShadow: '0 14px 36px rgba(0, 0, 0, 0.55)',
      boxSizing: 'border-box',
    }}
  >
    <div style={{ textAlign: 'center', maxWidth: '860px', margin: '0 auto 2.75rem auto' }}>
      <h2
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(1.85rem, 3.8vw, 2.5rem)',
          textTransform: 'uppercase',
          color: 'var(--orange, #d97736)',
          letterSpacing: '0.05em',
          lineHeight: 1.2,
          marginTop: 0,
          marginBottom: '0.9rem',
          wordBreak: 'break-word',
        }}
      >
        Descubre las aventuras en motocicleta en México
      </h2>

      <div
        style={{
          width: '72px',
          height: '2px',
          background: 'var(--orange, #d97736)',
          margin: '0 auto 1.35rem auto',
        }}
      />

      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(1rem, 1.5vw, 1.08rem)',
          lineHeight: 1.78,
          color: 'rgba(255, 255, 255, 0.88)',
          margin: 0,
          wordBreak: 'break-word',
        }}
      >
        ¿Quieres llevar tu experiencia más allá de los límites de la ciudad? Como especialistas en{' '}
        <a
          href="https://www.gueytours.com/tours-guanajuato"
          style={{
            color: 'var(--orange, #d97736)',
            textDecoration: 'none',
            fontWeight: 600,
          }}
        >
          tours por Guanajuato
        </a>{' '}
        y{' '}
        <a
          href="https://www.gueytours.com/atv-rentals"
          style={{
            color: 'var(--orange, #d97736)',
            textDecoration: 'none',
            fontWeight: 600,
          }}
        >
          renta de cuatrimotos
        </a>
        , conectamos a motociclistas independientes con emocionantes tours de aventura en moto por el centro de México.
      </p>
    </div>

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
        gap: '1.5rem',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          background: '#161616',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: '14px',
          padding: '1.85rem 1.75rem',
          boxSizing: 'border-box',
          minWidth: 0,
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.15rem, 1.65vw, 1.32rem)',
            textTransform: 'uppercase',
            color: '#fff',
            letterSpacing: '0.04em',
            lineHeight: 1.3,
            fontWeight: 700,
            marginTop: 0,
            marginBottom: '0.7rem',
            wordBreak: 'break-word',
          }}
        >
          Explora rutas en motocicleta
        </p>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.98rem',
            lineHeight: 1.75,
            color: 'rgba(255, 255, 255, 0.84)',
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          Atrévete a conocer caminos escénicos, brechas rurales y paisajes naturales que muestran la riqueza del Bajío a través de distintas rutas en motocicleta.
        </p>
      </div>

      <div
        style={{
          background: '#161616',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: '14px',
          padding: '1.85rem 1.75rem',
          boxSizing: 'border-box',
          minWidth: 0,
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.15rem, 1.65vw, 1.32rem)',
            textTransform: 'uppercase',
            color: '#fff',
            letterSpacing: '0.04em',
            lineHeight: 1.3,
            fontWeight: 700,
            marginTop: 0,
            marginBottom: '0.7rem',
            wordBreak: 'break-word',
          }}
        >
          Disfruta de aventuras sobre dos ruedas
        </p>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.98rem',
            lineHeight: 1.75,
            color: 'rgba(255, 255, 255, 0.84)',
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          Nuestras motocicletas de aventura y unidades todo terreno están listas para brindarte estabilidad y diversión en cada trayecto, impulsando verdaderas aventuras sobre dos ruedas.
        </p>
      </div>

      <div
        style={{
          gridColumn: '1 / -1',
          background: 'linear-gradient(180deg, rgba(255,255,255,0.03) 0%, rgba(217, 119, 54, 0.05) 100%)',
          border: '1px solid rgba(217, 119, 54, 0.35)',
          borderRadius: '14px',
          padding: '2rem 1.85rem',
          boxSizing: 'border-box',
          minWidth: 0,
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.2rem, 1.75vw, 1.4rem)',
            textTransform: 'uppercase',
            color: 'var(--orange, #d97736)',
            letterSpacing: '0.04em',
            lineHeight: 1.3,
            fontWeight: 700,
            marginTop: 0,
            marginBottom: '0.7rem',
            wordBreak: 'break-word',
          }}
        >
          Descubre recorridos guiados en motocicleta
        </p>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.98rem',
            lineHeight: 1.75,
            color: 'rgba(255, 255, 255, 0.86)',
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          Si prefieres ir acompañado por expertos locales, súmate a nuestros tours guiados en motocicleta y vive lo mejor de los tours en motocicleta por México con atención personalizada.
        </p>
      </div>
    </div>
  </div>
</section>
{/* --- FIN SECCIÓN 6: Discover motorcycle adventure tours in Mexico --- */}



         {/* --- NOVENA SECCIÓN: Call to Action (CTA) --- */}
<section
  style={{
    background: 'linear-gradient(180deg, #0b0b0b 0%, #141414 100%)',
    padding: '6rem 0',
    position: 'relative',
    textAlign: 'center',
    overflow: 'hidden',
  }}
>
  {/* Elemento decorativo de fondo */}
  <div
    style={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: '500px',
      height: '500px',
      background: 'radial-gradient(circle, rgba(217, 119, 54, 0.08) 0%, transparent 70%)',
      pointerEvents: 'none',
    }}
  />

  <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 2rem', position: 'relative', zIndex: 1 }}>
    <div
      style={{
        fontFamily: 'var(--font-heading)',
        color: 'var(--orange, #d97736)',
        fontSize: '0.85rem',
        letterSpacing: '0.3em',
        textTransform: 'uppercase',
        marginBottom: '0.75rem',
      }}
    >
      ——— ¿Listo para la acción? ———
    </div>

    <h2
      style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'clamp(2rem, 4vw, 3rem)',
        color: '#fff',
        fontWeight: 800,
        lineHeight: 1.2,
        marginBottom: '1.5rem',
        textTransform: 'uppercase',
      }}
    >
      ¿Listo para tu próxima aventura en motocicleta?
    </h2>

    <p
      style={{
        fontFamily: 'var(--font-body)',
        fontSize: '1.1rem',
        color: 'rgba(255, 255, 255, 0.75)',
        lineHeight: 1.6,
        maxWidth: '650px',
        margin: '0 auto 2.5rem auto',
      }}
    >
      No dejes que el transporte limite tus planes de viaje. Toma el manubrio de una confiable Honda 150 y disfruta la comodidad, libertad y emoción de recorrer San Miguel de Allende con nosotros.
    </p>

    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '1rem',
      }}
    >
      <a
        href="https://www.gueytours.com/contact"
        style={{
          display: 'inline-block',
          background: 'var(--orange, #d97736)',
          color: '#fff',
          fontFamily: 'var(--font-heading)',
          fontSize: '1rem',
          textTransform: 'uppercase',
          padding: '1rem 2.5rem',
          borderRadius: '50px',
          textDecoration: 'none',
          letterSpacing: '0.08em',
          fontWeight: 'bold',
          boxShadow: '0 0 25px rgba(217, 119, 54, 0.4)',
          transition: 'transform 0.2s, background 0.2s',
        }}
      >
        Reserva hoy tu Honda 150
      </a>

      <a
        href="https://wa.me/5214151090021?text=Hi!%20I%27d%20like%20to%20reserve%20the%20Honda%20150%20Motorbike.%20Could%20you%20let%20me%20know%20availability%3F"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-block',
          background: 'transparent',
          color: '#fff',
          border: '1px solid rgba(255, 255, 255, 0.28)',
          fontFamily: 'var(--font-heading)',
          fontSize: '1rem',
          textTransform: 'uppercase',
          padding: '1rem 2.5rem',
          borderRadius: '50px',
          textDecoration: 'none',
          letterSpacing: '0.08em',
          fontWeight: 'bold',
          transition: 'transform 0.2s, background 0.2s',
        }}
      >
        Contáctanos por WhatsApp
      </a>
    </div>
  </div>
</section>
{/* --- FIN NOVENA SECCIÓN: Call to Action (CTA) --- */}


          



          

          

         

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


          

          {/* Aquí puedes seguir pegando los demás scripts de FAQPage, Breadcrumb, etc. con el mismo formato */}
          
          

          
        </div>
      </main>
      <FooterEs />
    </>
  )
}
