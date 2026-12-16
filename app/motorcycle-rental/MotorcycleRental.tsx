'use client'

import { useLang } from '@/lib/i18n'
import { useState } from 'react'
import { MapPin, Mail, Phone, ExternalLink } from 'lucide-react'
import Image from 'next/image'
import Navbares from '@/components/Navbares'   // <-- NUEVO: Menú multilenguaje
import Footer from '@/components/Footer'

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
        lang="en"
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
    src="/images/SEO/Motorcycle Rental 1 - Friends Touring San Miguel de Allende.webp" 
    alt="Photo of Motorcycle Rental 1 - Friends touring San Miguel de Allende on a Honda 150" 
    title="Motorcycle Rental 1 - Friends Touring San Miguel de Allende"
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
    --- Discover the Freedom of the Open Road ---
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
    Motorcycle rental in San Miguel de Allende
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
    Looking for a practical, exciting way to move around town without dealing with traffic or parking headaches? Our motorcycle rental service gives you the freedom to discover San Miguel de Allende entirely at your own pace.
  </p>

  <p style={{ margin: 0, wordBreak: 'break-word' }}>
    At <a href="https://www.gueytours.com/contact" style={{ color: 'var(--orange)', fontWeight: 600, textDecoration: 'none' }}>Guey Tours,</a> we provide reliable, easy-to-handle bikes so you can navigate historic streets and scenic surroundings effortlessly.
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
    Reserve now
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
      Explore San Miguel de Allende with our motorcycle rentals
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
      Choosing our motorcycle rentals lets you experience the city like a local. Whether you are visiting hidden viewpoints, local markets, or charming neighborhoods, our motorcycle hire option delivers unmatched convenience and flexibility.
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
        src="/images/SEO/Motorcycle Rental 2 - Red Honda 150 from Guey Tours on a black background.webp"
        alt="Photo of Motorcycle Rental 2 - Red Honda 150 from Guey Tours on a black background"
        title="Motorcycle Rental 2 - Red Honda 150 from Guey Tours on a black background"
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
          Discover the city at your own pace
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
          Forget rigid bus schedules and crowded tours. Having your own bike means you decide where to stop, how long to stay, and which streets to explore next.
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
          Enjoy a comfortable and agile riding experience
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
          Our bikes are lightweight, responsive, and built for urban comfort. You can glide smoothly through narrow colonial alleys and open avenues alike during your motorcycle rides.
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
        Honda 150 Motorcycle rental | Rates and options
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
        We keep pricing simple and transparent so you can pick the plan that fits your itinerary. Check out our Honda 150 rental options:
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
          Full-Day motorcycle rental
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
          $1,200 MXN / all day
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
          Full-day access from 10:00 a.m. to 5:00 p.m. to explore the entire city comfortably.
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
          Hourly motorcycle rental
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
          $500 MXN / hour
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
          Ideal for quick errands, short sightseeing loops, and spontaneous afternoon rides.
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
          24-Hour motorcycle rental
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
          $1,500 MXN / 24 hours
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
          Complete round-the-clock freedom for multi-day travelers and extended adventures.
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
        Book your motorcycle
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
        What's Included in your motorcycle rental?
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
        Every motorcycle rental with us comes fully equipped so you can hit the road with total confidence:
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
          Helmet and Fuel Included:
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
          Certified protective gear and a full tank ready to go from minute one.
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
          Driving Instructions:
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
          Clear, step-by-step orientation on handling and local traffic rules before you depart.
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
          Medical Expenses Insurance:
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
          Built-in coverage for your safety and peace of mind throughout your trip.
        </p>
      </div>
    </div>
  </div>
</section>
{/* --- FIN SECCIÓN 4: What's Included in your motorcycle rental --- */}

          {/* --- SECCIÓN: Motorcycle rental requirements --- */}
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
      Motorcycle rental requirements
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
      Before picking up your bike, make sure you meet these simple requirements:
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
        src="/images/SEO/Motorcycle Rental 3 - Video Showcasing the Honda 150.mp4"
        autoPlay
        loop
        muted
        playsInline
        title="Motorcycle Rental 3 - Video Showcasing the Honda 150"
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
              if (titleEl) titleEl.textContent = "Valid and Current Driver's License:";
              if (contentEl) {
                contentEl.textContent =
                  "You must present an active, valid driver's license (and be over 18 years old).";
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
            License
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
              if (titleEl) titleEl.textContent = 'Security Deposit:';
              if (contentEl) {
                contentEl.textContent =
                  'A refundable security deposit is required at the time of pickup.';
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
            Deposit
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
              if (titleEl) titleEl.textContent = 'Signed Rental Agreement:';
              if (contentEl) {
                contentEl.textContent =
                  'Review and sign our straightforward rental terms before starting your ride.';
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
            Agreement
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
            Valid and Current Driver's License:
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
            You must present an active, valid driver's license (and be over 18 years old).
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
          Book your motorcycle
        </a>
      </div>
    </div>
  </div>
</section>
{/* --- FIN SECCIÓN: Motorcycle rental requirements --- */}




          

          {/* INICIO SECTION 4 */}
<section style={{
  padding: '6rem 1.5rem',
  background: 'linear-gradient(180deg, #0b0b0b 0%, rgba(217, 119, 54, 0.04) 100%)',
  color: '#fff',
  fontFamily: 'sans-serif',
  position: 'relative',
  boxSizing: 'border-box',
  overflow: 'hidden',
  width: '100%'
}}>
  <div style={{
    maxWidth: '900px',
    margin: '0 auto',
    width: '100%',
    boxSizing: 'border-box'
  }}>
    
    {/* Título H2 */}
    <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
      <h2 style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'clamp(2rem, 4vw, 3rem)',
        color: 'var(--orange, #d97736)',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        margin: '0 0 1rem 0',
        lineHeight: 1.2
      }}>
        {lang === 'es' 
          ? 'Descubre Guanajuato desde una perspectiva diferente' 
          : 'Discover Guanajuato from a different perspective'}
      </h2>
      <div style={{
        width: '80px',
        height: '3px',
        background: 'var(--orange, #d97736)',
        margin: '0 auto',
        boxShadow: '0 0 12px var(--orange, #d97736)'
      }} />
    </div>

    {/* Contenedor fluido con diseño sofisticado para los párrafos */}
    <div style={{
      background: 'rgba(255, 255, 255, 0.02)',
      borderLeft: '4px solid var(--orange, #d97736)',
      borderRadius: '0 16px 16px 0',
      padding: 'clamp(2rem, 4vw, 3.5rem) clamp(1.5rem, 3vw, 3rem)',
      boxShadow: '0 15px 35px rgba(0,0,0,0.5)',
      backdropFilter: 'blur(10px)',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.8rem'
    }}>
      {/* Párrafo 1 */}
      <p style={{
        fontFamily: 'sans-serif',
        fontStyle: 'normal',
        fontWeight: '400',
        color: 'rgba(255, 255, 255, 0.85)',
        fontSize: '18px',
        lineHeight: 1.8,
        margin: 0
      }}>
        {lang === 'es'
          ? 'Aléjate de los autobuses turísticos llenos de gente y adéntrate de lleno en el lado salvaje de Guanajuato.'
          : 'Step away from the crowded tour buses and dive straight into the wild side of Guanajuato.'}
      </p>

      {/* Párrafo 2 (Con el enlace en la frase solicitada) */}
      <p style={{
        fontFamily: 'sans-serif',
        fontStyle: 'normal',
        fontWeight: '400',
        color: 'rgba(255, 255, 255, 0.85)',
        fontSize: '18px',
        lineHeight: 1.8,
        margin: 0
      }}>
        {lang === 'es' ? (
          <>
            Nuestros <a href="https://www.gueytours.com/san-miguel-de-allende-tours/" style={{ color: 'var(--orange, #d97736)', textDecoration: 'none', fontWeight: 'bold' }}>Tours por San Miguel de Allende</a> te guían a través de cañones panorámicos, senderos montañosos históricos y antiguos pueblos rurales que pocos visitantes llegan a ver.
          </>
        ) : (
          <>
            Our <a href="https://www.gueytours.com/san-miguel-de-allende-tours/" style={{ color: 'var(--orange, #d97736)', textDecoration: 'none', fontWeight: 'bold' }}>San Miguel de Allende Tours</a> lead you through scenic canyons, historical mountain trails, and ancient rural villages that few visitors ever get to see.
          </>
        )}
      </p>

      {/* Párrafo 3 */}
      <p style={{
        fontFamily: 'sans-serif',
        fontStyle: 'normal',
        fontWeight: '400',
        color: 'rgba(255, 255, 255, 0.85)',
        fontSize: '18px',
        lineHeight: 1.8,
        margin: 0
      }}>
        {lang === 'es'
          ? 'Esta aventura todoterreno te permite detenerte en miradores impresionantes, tomar fotografías increíbles y compartir momentos inolvidables con tus compañeros de viaje mientras navegas por paisajes históricos.'
          : 'This off-road adventure lets you stop at breathtaking viewpoints, take amazing photos, and share unforgettable moments with your travel companions while navigating historic landscapes.'}
      </p>
    </div>

  </div>
</section>
{/* FIN SECTION 4 */}


          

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
        {lang === 'es' ? '¿Por qué tomar un tour todoterreno con Guey Tours?' : 'Why take an Off-Road tour with Guey Tours?'}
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
        margin: '0 auto'
      }}>
        {lang === 'es'
          ? 'Elegirnos significa reservar con expertos locales que ponen tu seguridad y diversión en primer lugar:'
          : 'Choosing us means booking with local experts who put your safety and enjoyment first:'}
      </p>
    </div>

    {/* Contenedor de Tarjetas (Grid de 2x2) */}
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
      gap: '2rem',
      justifyContent: 'center',
      marginBottom: '4rem'
    }}>
      
      {/* --- TARJETA 1: Local expertise (Destacada Color Naranja) --- */}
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
          {lang === 'es' ? 'Experiencia local' : 'Local expertise'}
        </h3>
        <p style={{
          color: 'rgba(255, 255, 255, 0.85)',
          fontSize: '16px',
          lineHeight: 1.6,
          margin: 0
        }}>
          {lang === 'es'
            ? 'Nuestros guías conocen cada rincón de estas rutas todoterreno, garantizando un itinerario seguro y emocionante.'
            : 'Our guides know every corner of these off-road routes, ensuring a safe and exciting itinerary.'}
        </p>
      </div>

      {/* --- TARJETA 2: Top-tier fleet (Negra) --- */}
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
          {lang === 'es' ? 'Flota de primer nivel' : 'Top-tier fleet'}
        </h3>
        <p style={{
          color: 'rgba(255, 255, 255, 0.85)',
          fontSize: '16px',
          lineHeight: 1.6,
          margin: 0
        }}>
          {lang === 'es'
            ? 'Mantenemos nuestros vehículos todo terreno con los más altos estándares mecánicos para un rendimiento óptimo.'
            : 'We maintain our all-terrain vehicles to the highest mechanical standards for peak performance.'}
        </p>
      </div>

      {/* --- TARJETA 3: Full support (Negra) --- */}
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
          {lang === 'es' ? 'Soporte completo' : 'Full support'}
        </h3>
        <p style={{
          color: 'rgba(255, 255, 255, 0.85)',
          fontSize: '16px',
          lineHeight: 1.6,
          margin: 0
        }}>
          {lang === 'es'
            ? 'Brindamos orientación y asistencia continua durante todos tus tours de aventura.'
            : 'We provide continuous guidance and assistance throughout your whole adventure tours.'}
        </p>
      </div>

      {/* --- TARJETA 4: Personalized attention (Destacada Color Naranja) --- */}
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
          {lang === 'es' ? 'Atención personalizada' : 'Personalized attention'}
        </h3>
        <p style={{
          color: 'rgba(255, 255, 255, 0.85)',
          fontSize: '16px',
          lineHeight: 1.6,
          margin: 0
        }}>
          {lang === 'es'
            ? 'Servicio amigable y bilingüe adaptado a viajeros internacionales que buscan diversión de alta calidad.'
            : 'Friendly, bilingual service tailored to international travelers looking for high-quality fun.'}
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
        {lang === 'es' ? 'Reserva tu experiencia todoterreno ahora' : 'Book Your Off-Road Experience Now'}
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
              {lang === 'en' ? 'FREQUENTLY ASKED QUESTIONS' : 'PREGUNTAS FRECUENTES'}
            </h2>
            <div className="section-divider" style={{ marginTop: '1rem' }} />
          </div>

          {/* Acordeón de Preguntas */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {[
              {
                q_en: 'Do I need prior driving experience to join an off-road tour?',
                q_es: '¿Necesito experiencia previa en conducción para participar en una excursión todoterreno?',
                a_en: 'No previous experience is required! Before starting the tour, our expert guides provide a comprehensive safety briefing and hands-on instructions so you can handle our off-road vehicles with complete confidence.',
                a_es: '¡No se requiere experiencia previa! Antes de comenzar el recorrido, nuestros guías expertos ofrecen una charla de seguridad completa e instrucciones prácticas para que puedas manejar nuestros vehículos todoterreno con total confianza.',
              },
              {
                q_en: 'What should I wear for an off-road adventure in San Miguel de Allende?',
                q_es: '¿Qué debería ponerme para una aventura todoterreno en San Miguel de Allende?',
                a_en: 'We recommend wearing comfortable long pants, closed-toe shoes (like sneakers or hiking boots), and sunglasses. Dust and mud are part of the fun, so bring clothes you dont mind getting a little dirty!',
                a_es: 'Recomendamos usar pantalones largos y cómodos, calzado cerrado (como zapatillas deportivas o botas de senderismo) y gafas de sol. El polvo y el barro son parte de la diversión, ¡así que trae ropa que no te importe ensuciar un poco!',
              },
              {
                q_en: 'Are your ATV rentals and tour routes safe for international tourists?',
                q_es: '¿Son seguros para los turistas internacionales sus servicios de alquiler de vehículos todoterreno (ATV) y sus rutas de excursión?',
                a_en: 'Absolutely. Safety is our top priority at Guey Tours. All our vehicles undergo strict maintenance inspections, and we provide certified helmets, goggles, and full guide support along every route.',
                a_es: 'Por supuesto. La seguridad es nuestra máxima prioridad en Guey Tours. Todos nuestros vehículos se someten a estrictas revisiones de mantenimiento y proporcionamos cascos y gafas certificados, además de contar con el acompañamiento completo de un guía en todas las rutas.',
              },
              {
                q_en: 'Can I drive a SIDE BY SIDE vehicle with my family?',
                q_es: '¿Puedo conducir un vehículo tipo «side-by-side» con mi familia?',
                a_en: 'Yes! Our SIDE BY SIDE vehicles are designed for multi-passenger comfort and safety, making them the perfect choice for families or groups of friends who want to enjoy an off-road tour together.',
                a_es: '¡Sí! Nuestros vehículos SIDE BY SIDE están diseñados para la comodidad y seguridad de varios pasajeros, lo que los convierte en la opción perfecta para familias o grupos de amigos que quieren disfrutar juntos de un recorrido todoterreno.',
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
          "name": "Do I need prior driving experience to join an off-road tour?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No previous experience is required! Before starting the tour, our expert guides provide a comprehensive safety briefing and hands-on instructions so you can handle our off-road vehicles with complete confidence."
          }
        },
        {
          "@type": "Question",
          "name": "What should I wear for an off-road adventure in San Miguel de Allende?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We recommend wearing comfortable long pants, closed-toe shoes (like sneakers or hiking boots), and sunglasses. Dust and mud are part of the fun, so bring clothes you don't mind getting a little dirty!"
          }
        },
        {
          "@type": "Question",
          "name": "Are your ATV rentals and tour routes safe for international tourists?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Absolutely. Safety is our top priority at Guey Tours. All our vehicles undergo strict maintenance inspections, and we provide certified helmets, goggles, and full guide support along every route."
          }
        },
        {
          "@type": "Question",
          "name": "Can I drive a SIDE BY SIDE vehicle with my family?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes! Our SIDE BY SIDE vehicles are designed for multi-passenger comfort and safety, making them the perfect choice for families or groups of friends who want to enjoy an off-road tour together."
          }
        }
      ]
    })
  }}
/>

          

          {/* Aquí puedes seguir pegando los demás scripts de FAQPage, Breadcrumb, etc. con el mismo formato */}
          
          

          
        </div>
      </main>
      <Footer />
    </>
  )
}
