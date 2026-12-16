'use client'

import { useLang } from '@/lib/i18n'
import { useState } from 'react'
import { MapPin, Mail, Phone, ExternalLink } from 'lucide-react'
import Image from 'next/image'
import Navbares from '@/components/Navbares'   // <-- NUEVO: Menú multilenguaje
import Footer from '@/components/Footer'

export default function GuidedToursContent() {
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
        esHref="/es/tours-guiados" 
        enHref="/guided-tours" 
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
    src="/images/SEO/Guided Tours 1 - Family Smiling During Their Tour Experience in San Miguel de Allende.webp" 
    alt="Photo of Guided Tours 1 - Family Smiling During Their Tour Experience in San Miguel de Allende" 
    title=" Guided Tours 1 - Family Smiling During Their Tour Experience in San Miguel de Allende"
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
    Guided tours in San Miguel de Allende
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
    Want to see the real heart of Mexico beyond the standard tourist brochures? At <a href="https://www.gueytours.com/contact" style={{ color: 'var(--orange)', fontWeight: 600, textDecoration: 'none' }}>Guey Tours,</a> we invite you to discover San Miguel de Allende through unforgettable guided tours, dedicated personal attention, and exciting routes winding through natural landscapes and rural dirt roads. 
  </p>

  <p style={{ margin: 0, wordBreak: 'break-word' }}>
    Whether you want rugged outdoor exploration or flexible <a href="https://www.gueytours.com/atv-rentals" style={{ color: 'var(--orange)', fontWeight: 600, textDecoration: 'none' }}>ATV Rentals,</a> we take you straight to the region's best-kept secrets.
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
    Book your experience
  </a>
</div>



       {/* --- SEGUNDA SECCIÓN --- */}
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
  {/* Encabezado centrado y proporcionado */}
  <div style={{ textAlign: 'center', marginBottom: '2.75rem' }}>
    <h2
      style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'clamp(1.85rem, 3.8vw, 2.55rem)',
        color: 'var(--orange, #d97736)',
        textTransform: 'uppercase',
        letterSpacing: '0.06em',
        lineHeight: 1.2,
        marginTop: 0,
        marginBottom: '0.9rem',
        wordBreak: 'break-word',
      }}
    >
      Discover San Miguel de Allende with a local tour guide
    </h2>

    <div
      style={{
        width: '100px',
        height: '2px',
        background: 'var(--orange, #d97736)',
        margin: '0 auto 1.4rem auto',
        boxShadow: '0 0 10px var(--orange, #d97736)',
      }}
    />

    <p
      style={{
        fontFamily: 'var(--font-body)',
        fontSize: 'clamp(1rem, 1.5vw, 1.08rem)',
        lineHeight: 1.75,
        color: 'rgba(255, 255, 255, 0.9)',
        maxWidth: '780px',
        margin: '0 auto 0.85rem auto',
        wordBreak: 'break-word',
      }}
    >
      Exploring a new destination feels completely different when you ride alongside people who truly call it home.
    </p>

    <p
      style={{
        fontFamily: 'var(--font-body)',
        fontSize: 'clamp(1rem, 1.5vw, 1.08rem)',
        lineHeight: 1.75,
        color: 'rgba(255, 255, 255, 0.84)',
        maxWidth: '820px',
        margin: '0 auto',
        wordBreak: 'break-word',
      }}
    >
      Booking a local tour guide ensures you never miss the hidden viewpoints, cultural stories, and backroads that make{' '}
      <a
        href="https://www.gueytours.com/tours-guanajuato"
        style={{
          color: 'var(--orange, #d97736)',
          textDecoration: 'none',
          textUnderlineOffset: '4px',
          fontWeight: 600,
        }}
      >
        Tours Guanajuato
      </a>{' '}
      so special.
    </p>
  </div>

  {/* Contenedor principal estilo Guía de Ruta */}
  <div
    style={{
      background: '#111111',
      border: '1px solid rgba(217, 119, 54, 0.28)',
      borderRadius: '16px',
      overflow: 'hidden',
      boxShadow: '0 18px 40px rgba(0, 0, 0, 0.65)',
      boxSizing: 'border-box',
    }}
  >
    {/* Fotografía panorámica superior de ancho completo */}
    <div
      style={{
        width: '100%',
        background: '#080808',
        borderBottom: '1px solid rgba(217, 119, 54, 0.25)',
      }}
    >
      <img
        src="/images/SEO/Guided Tours 2 - Friends enjoying a private tour of San Miguel de Allende.webp"
        alt="Photo of Guided Tours 2 - Friends enjoying a private tour of San Miguel de Allende"
        title="Guided Tours 2 - Friends enjoying a private tour of San Miguel de Allende"
        style={{
          width: '100%',
          height: 'clamp(260px, 38vw, 410px)',
          objectFit: 'cover',
          display: 'block',
        }}
      />
    </div>

    {/* Recorrido de guía en 3 paradas simétricas */}
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
        boxSizing: 'border-box',
      }}
    >
      {/* Parada 01 */}
      <div
        style={{
          padding: 'clamp(1.75rem, 3vw, 2.35rem)',
          borderRight: '1px solid rgba(255, 255, 255, 0.08)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
          minWidth: 0,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1.1rem',
          }}
        >
          <span
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              background: 'rgba(217, 119, 54, 0.14)',
              border: '1px solid var(--orange, #d97736)',
              color: 'var(--orange, #d97736)',
              fontFamily: 'var(--font-heading)',
              fontSize: '0.95rem',
              fontWeight: 800,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            01
          </span>
          <div
            style={{
              height: '1px',
              flex: 1,
              background: 'linear-gradient(90deg, rgba(217, 119, 54, 0.65), rgba(255, 255, 255, 0.08))',
            }}
          />
        </div>

        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.2rem',
            color: '#ffffff',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            lineHeight: 1.25,
            marginTop: 0,
            marginBottom: '0.75rem',
            wordBreak: 'break-word',
          }}
        >
          Explore local landscapes and hidden places
        </h3>

        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.98rem',
            lineHeight: 1.72,
            color: 'rgba(255, 255, 255, 0.82)',
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          Venture down scenic countryside trails, cross open valleys, and reach secluded spots that typical sightseeing buses simply cannot access.
        </p>
      </div>

      {/* Parada 02 */}
      <div
        style={{
          padding: 'clamp(1.75rem, 3vw, 2.35rem)',
          borderRight: '1px solid rgba(255, 255, 255, 0.08)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
          minWidth: 0,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1.1rem',
          }}
        >
          <span
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              background: 'rgba(217, 119, 54, 0.14)',
              border: '1px solid var(--orange, #d97736)',
              color: 'var(--orange, #d97736)',
              fontFamily: 'var(--font-heading)',
              fontSize: '0.95rem',
              fontWeight: 800,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            02
          </span>
          <div
            style={{
              height: '1px',
              flex: 1,
              background: 'linear-gradient(90deg, rgba(217, 119, 54, 0.65), rgba(255, 255, 255, 0.08))',
            }}
          />
        </div>

        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.2rem',
            color: '#ffffff',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            lineHeight: 1.25,
            marginTop: 0,
            marginBottom: '0.75rem',
            wordBreak: 'break-word',
          }}
        >
          Enjoy an authentic local experience
        </h3>

        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.98rem',
            lineHeight: 1.72,
            color: 'rgba(255, 255, 255, 0.82)',
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          Connect with the genuine spirit of the region through insider history, local traditions, and unscripted moments along the way.
        </p>
      </div>

      {/* Parada 03 */}
      <div
        style={{
          padding: 'clamp(1.75rem, 3vw, 2.35rem)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
          minWidth: 0,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1.1rem',
          }}
        >
          <span
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              background: 'rgba(217, 119, 54, 0.14)',
              border: '1px solid var(--orange, #d97736)',
              color: 'var(--orange, #d97736)',
              fontFamily: 'var(--font-heading)',
              fontSize: '0.95rem',
              fontWeight: 800,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            03
          </span>
          <div
            style={{
              height: '1px',
              flex: 1,
              background: 'linear-gradient(90deg, rgba(217, 119, 54, 0.65), rgba(255, 255, 255, 0.08))',
            }}
          />
        </div>

        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.2rem',
            color: '#ffffff',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            lineHeight: 1.25,
            marginTop: 0,
            marginBottom: '0.75rem',
            wordBreak: 'break-word',
          }}
        >
          Discover more beyond traditional tourist routes
        </h3>

        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.98rem',
            lineHeight: 1.72,
            color: 'rgba(255, 255, 255, 0.82)',
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          Skip the crowded plazas and experience the rugged outdoors with organized excursions built around real adventure.
        </p>
      </div>
    </div>
  </div>
</section>
{/* --- FIN SEGUNDA SECCIÓN: */}



{/* --- TERCERA SECCIÓN */}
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
      background: 'linear-gradient(145deg, #131313 0%, #0b0b0b 100%)',
      border: '1px solid rgba(255, 255, 255, 0.09)',
      borderRadius: '18px',
      padding: 'clamp(2rem, 4vw, 3.25rem)',
      boxShadow: '0 20px 45px rgba(0, 0, 0, 0.65)',
      boxSizing: 'border-box',
    }}
  >
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
        gap: 'clamp(1.5rem, 3vw, 3rem)',
        alignItems: 'center',
        paddingBottom: '2.25rem',
        borderBottom: '1px solid rgba(217, 119, 54, 0.25)',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ minWidth: 0 }}>
        <h2
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.85rem, 3.6vw, 2.5rem)',
            color: 'var(--orange, #d97736)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            lineHeight: 1.18,
            marginTop: 0,
            marginBottom: '1rem',
            wordBreak: 'break-word',
          }}
        >
          Private tour guide services for a personalized experience
        </h2>

        <div
          style={{
            width: '84px',
            height: '2px',
            background: 'var(--orange, #d97736)',
            boxShadow: '0 0 10px var(--orange, #d97736)',
          }}
        />
      </div>

      <div style={{ minWidth: 0 }}>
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
          Looking for extra privacy and flexibility? Our private tour guide options are ideal for travelers who want a trip designed exclusively around their group.
        </p>
      </div>
    </div>

    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        marginTop: '0.5rem',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: '1rem 2.5rem',
          alignItems: 'center',
          padding: '1.65rem 0',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.9rem',
            minWidth: 0,
          }}
        >
          <span
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: 'var(--orange, #d97736)',
              boxShadow: '0 0 8px var(--orange, #d97736)',
              flexShrink: 0,
            }}
          />
          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.22rem',
              color: '#ffffff',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              lineHeight: 1.25,
              margin: 0,
              wordBreak: 'break-word',
            }}
          >
            Private tours for couples and families
          </h3>
        </div>

        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            lineHeight: 1.72,
            color: 'rgba(255, 255, 255, 0.82)',
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          Enjoy an intimate, unhurried pace tailored to your comfort level - perfect for romantic outings or family bonding.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: '1rem 2.5rem',
          alignItems: 'center',
          padding: '1.65rem 0',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.9rem',
            minWidth: 0,
          }}
        >
          <span
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: 'var(--orange, #d97736)',
              boxShadow: '0 0 8px var(--orange, #d97736)',
              flexShrink: 0,
            }}
          />
          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.22rem',
              color: '#ffffff',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              lineHeight: 1.25,
              margin: 0,
              wordBreak: 'break-word',
            }}
          >
            Personalized tours for groups
          </h3>
        </div>

        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            lineHeight: 1.72,
            color: 'rgba(255, 255, 255, 0.82)',
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          Keep your entire crew together on custom personalized tours designed for friends, celebrations, and private gatherings.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: '1rem 2.5rem',
          alignItems: 'center',
          padding: '1.65rem 0',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.9rem',
            minWidth: 0,
          }}
        >
          <span
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: 'var(--orange, #d97736)',
              boxShadow: '0 0 8px var(--orange, #d97736)',
              flexShrink: 0,
            }}
          />
          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.22rem',
              color: '#ffffff',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              lineHeight: 1.25,
              margin: 0,
              wordBreak: 'break-word',
            }}
          >
            Flexible experiences based on your interests
          </h3>
        </div>

        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            lineHeight: 1.72,
            color: 'rgba(255, 255, 255, 0.82)',
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          Want more photo stops, extra off-road terrain, or specific landmarks? We adapt the route to match your exact vibe.
        </p>
      </div>
    </div>

    <div
      style={{
        marginTop: '2.25rem',
        textAlign: 'center',
      }}
    >
      <a
        href="https://www.gueytours.com/contact"
        style={{
          display: 'inline-block',
          background: 'var(--orange, #d97736)',
          color: '#ffffff',
          fontFamily: 'var(--font-heading)',
          fontSize: '0.95rem',
          textTransform: 'uppercase',
          letterSpacing: '0.07em',
          fontWeight: 700,
          padding: '0.95rem 2.3rem',
          borderRadius: '50px',
          textDecoration: 'none',
          boxShadow: '0 8px 22px rgba(217, 119, 54, 0.35)',
        }}
      >
        Plan your private tour
      </a>
    </div>
  </div>
</section>
{/* --- FIN TERCERA SECCIÓN */}


          {/* --- SECCION 4 --- */}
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
      background: 'linear-gradient(155deg, #141414 0%, #0b0b0b 100%)',
      border: '1px solid rgba(255, 255, 255, 0.09)',
      borderRadius: '18px',
      padding: 'clamp(2rem, 4vw, 3.25rem)',
      boxShadow: '0 20px 45px rgba(0, 0, 0, 0.65)',
      boxSizing: 'border-box',
    }}
  >
    {/* Encabezado centrado */}
    <div
      style={{
        textAlign: 'center',
        maxWidth: '820px',
        margin: '0 auto 2.25rem auto',
      }}
    >
      <h2
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(1.85rem, 3.7vw, 2.55rem)',
          color: 'var(--orange, #d97736)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          lineHeight: 1.18,
          marginTop: 0,
          marginBottom: '1rem',
          wordBreak: 'break-word',
        }}
      >
        Why choose Guey Tours for your guided experiences?
      </h2>

      <div
        style={{
          width: '96px',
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
          margin: 0,
          wordBreak: 'break-word',
        }}
      >
        We focus on quality, safety, and hospitality so you can relax and enjoy every mile of our guided experiences:
      </p>
    </div>

    {/* Marco panoramico simetrico */}
    <div
      style={{
        background: '#080808',
        border: '1px solid rgba(217, 119, 54, 0.35)',
        borderRadius: '16px',
        padding: '0.6rem',
        marginBottom: '2.25rem',
        boxShadow: '0 18px 40px rgba(0, 0, 0, 0.7), 0 0 28px rgba(217, 119, 54, 0.12)',
        boxSizing: 'border-box',
      }}
    >
      <img
        src="/images/SEO/Guided Tours 3 - ATV Tour Through the Streets of San Miguel de Allende.webp"
        alt="Photo of Guided Tours 3 - ATV Tour Through the Streets of San Miguel de Allende"
        title="Guided Tours 3 - ATV Tour Through the Streets of San Miguel de Allende"
        style={{
          width: '100%',
          height: 'clamp(250px, 36vw, 390px)',
          objectFit: 'cover',
          borderRadius: '12px',
          display: 'block',
        }}
      />
    </div>

    {/* Cuadricula simetrica 2x2 de los 4 pilares */}
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
        gap: '1.35rem',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.025)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderTop: '2px solid var(--orange, #d97736)',
          borderRadius: '14px',
          padding: '1.6rem',
          display: 'grid',
          gridTemplateColumns: '40px 1fr',
          gap: '1rem',
          alignItems: 'start',
          boxSizing: 'border-box',
          minWidth: 0,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.25rem',
            fontWeight: 800,
            color: 'var(--orange, #d97736)',
            lineHeight: 1.25,
            letterSpacing: '0.05em',
          }}
        >
          01
        </span>
        <div style={{ minWidth: 0 }}>
          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.15rem',
              color: 'var(--orange, #d97736)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              lineHeight: 1.25,
              marginTop: 0,
              marginBottom: '0.45rem',
              wordBreak: 'break-word',
            }}
          >
            Knowledgeable Local Guides
          </h3>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.98rem',
              lineHeight: 1.7,
              color: 'rgba(255, 255, 255, 0.88)',
              margin: 0,
              wordBreak: 'break-word',
            }}
          >
            Our team knows every trail, shortcut, and historic landmark across San Miguel de Allende.
          </p>
        </div>
      </div>

      <div
        style={{
          background: 'rgba(255, 255, 255, 0.025)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderTop: '2px solid var(--orange, #d97736)',
          borderRadius: '14px',
          padding: '1.6rem',
          display: 'grid',
          gridTemplateColumns: '40px 1fr',
          gap: '1rem',
          alignItems: 'start',
          boxSizing: 'border-box',
          minWidth: 0,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.25rem',
            fontWeight: 800,
            color: 'var(--orange, #d97736)',
            lineHeight: 1.25,
            letterSpacing: '0.05em',
          }}
        >
          02
        </span>
        <div style={{ minWidth: 0 }}>
          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.15rem',
              color: 'var(--orange, #d97736)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              lineHeight: 1.25,
              marginTop: 0,
              marginBottom: '0.45rem',
              wordBreak: 'break-word',
            }}
          >
            English-Speaking Tour Guides
          </h3>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.98rem',
              lineHeight: 1.7,
              color: 'rgba(255, 255, 255, 0.88)',
              margin: 0,
              wordBreak: 'break-word',
            }}
          >
            Communicate effortlessly with bilingual professionals who ensure nothing gets lost in translation.
          </p>
        </div>
      </div>

      <div
        style={{
          background: 'rgba(255, 255, 255, 0.025)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderTop: '2px solid var(--orange, #d97736)',
          borderRadius: '14px',
          padding: '1.6rem',
          display: 'grid',
          gridTemplateColumns: '40px 1fr',
          gap: '1rem',
          alignItems: 'start',
          boxSizing: 'border-box',
          minWidth: 0,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.25rem',
            fontWeight: 800,
            color: 'var(--orange, #d97736)',
            lineHeight: 1.25,
            letterSpacing: '0.05em',
          }}
        >
          03
        </span>
        <div style={{ minWidth: 0 }}>
          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.15rem',
              color: 'var(--orange, #d97736)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              lineHeight: 1.25,
              marginTop: 0,
              marginBottom: '0.45rem',
              wordBreak: 'break-word',
            }}
          >
            Safety-Focused Adventures
          </h3>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.98rem',
              lineHeight: 1.7,
              color: 'rgba(255, 255, 255, 0.88)',
              margin: 0,
              wordBreak: 'break-word',
            }}
          >
            Every outing includes top-notch protective gear, well-maintained vehicles, and medical insurance.
          </p>
        </div>
      </div>

      <div
        style={{
          background: 'rgba(255, 255, 255, 0.025)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderTop: '2px solid var(--orange, #d97736)',
          borderRadius: '14px',
          padding: '1.6rem',
          display: 'grid',
          gridTemplateColumns: '40px 1fr',
          gap: '1rem',
          alignItems: 'start',
          boxSizing: 'border-box',
          minWidth: 0,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.25rem',
            fontWeight: 800,
            color: 'var(--orange, #d97736)',
            lineHeight: 1.25,
            letterSpacing: '0.05em',
          }}
        >
          04
        </span>
        <div style={{ minWidth: 0 }}>
          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.15rem',
              color: 'var(--orange, #d97736)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              lineHeight: 1.25,
              marginTop: 0,
              marginBottom: '0.45rem',
              wordBreak: 'break-word',
            }}
          >
            Personalized Customer Service
          </h3>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.98rem',
              lineHeight: 1.7,
              color: 'rgba(255, 255, 255, 0.88)',
              margin: 0,
              wordBreak: 'break-word',
            }}
          >
            From your first message to your final stop, we treat you like a close friend.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
{/* --- FIN SECCION 4 --- */}



          {/* --- SECCION 5 --- */}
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
      background: 'linear-gradient(155deg, #141414 0%, #0a0a0a 100%)',
      border: '1px solid rgba(255, 255, 255, 0.09)',
      borderRadius: '18px',
      padding: 'clamp(2rem, 4vw, 3.25rem)',
      boxShadow: '0 20px 45px rgba(0, 0, 0, 0.65)',
      boxSizing: 'border-box',
    }}
  >
    {/* Encabezado */}
    <div
      style={{
        textAlign: 'center',
        maxWidth: '820px',
        margin: '0 auto 2.5rem auto',
      }}
    >
      <h2
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(1.85rem, 3.7vw, 2.55rem)',
          color: 'var(--orange, #d97736)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          lineHeight: 1.18,
          marginTop: 0,
          marginBottom: '1rem',
          wordBreak: 'break-word',
        }}
      >
        What to expect from your guided tour
      </h2>

      <div
        style={{
          width: '96px',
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
          margin: 0,
          wordBreak: 'break-word',
        }}
      >
        Booking with us is straightforward and stress-free. Here is how your guided tours unfold from start to finish:
      </p>
    </div>

    {/* Panel interactivo tipo indicacion del guia */}
    <div id="guided-tour-live-box" style={{ boxSizing: 'border-box' }}>
      {/* Controles de seleccion de paso */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
          gap: '0.75rem',
          marginBottom: '1.5rem',
        }}
      >
        <button
          type="button"
          className="tour-step-btn"
          onClick={(e) => {
            const box = e.currentTarget.closest('#guided-tour-live-box');
            box?.querySelectorAll('.tour-step-btn').forEach((btn) => {
              const el = btn as HTMLElement;
              el.style.background = 'rgba(255, 255, 255, 0.03)';
              el.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              el.style.color = 'rgba(255, 255, 255, 0.75)';
            });
            e.currentTarget.style.background = 'rgba(217, 119, 54, 0.18)';
            e.currentTarget.style.borderColor = 'var(--orange, #d97736)';
            e.currentTarget.style.color = '#ffffff';

            const cueEl = box?.querySelector('.tour-live-cue');
            const titleEl = box?.querySelector('.tour-live-title');
            const descEl = box?.querySelector('.tour-live-desc');
            if (cueEl) cueEl.textContent = 'GUIDE CALLOUT // 01';
            if (titleEl) titleEl.textContent = 'Step 1 - Choose your adventure experience';
            if (descEl) {
              descEl.textContent =
                'Pick from our diverse lineup of off-road routes and custom excursions that match your schedule and thrill level.';
            }
          }}
          style={{
            background: 'rgba(217, 119, 54, 0.18)',
            border: '1px solid var(--orange, #d97736)',
            borderRadius: '10px',
            padding: '0.9rem 1rem',
            color: '#ffffff',
            fontFamily: 'var(--font-heading)',
            fontSize: '0.92rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          Step 1
        </button>

        <button
          type="button"
          className="tour-step-btn"
          onClick={(e) => {
            const box = e.currentTarget.closest('#guided-tour-live-box');
            box?.querySelectorAll('.tour-step-btn').forEach((btn) => {
              const el = btn as HTMLElement;
              el.style.background = 'rgba(255, 255, 255, 0.03)';
              el.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              el.style.color = 'rgba(255, 255, 255, 0.75)';
            });
            e.currentTarget.style.background = 'rgba(217, 119, 54, 0.18)';
            e.currentTarget.style.borderColor = 'var(--orange, #d97736)';
            e.currentTarget.style.color = '#ffffff';

            const cueEl = box?.querySelector('.tour-live-cue');
            const titleEl = box?.querySelector('.tour-live-title');
            const descEl = box?.querySelector('.tour-live-desc');
            if (cueEl) cueEl.textContent = 'GUIDE CALLOUT // 02';
            if (titleEl) titleEl.textContent = 'Step 2 - Meet your local guide';
            if (descEl) {
              descEl.textContent =
                'Arrive at our convenient starting point, meet your bilingual guide, and get fitted with certified helmets and safety gear.';
            }
          }}
          style={{
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '10px',
            padding: '0.9rem 1rem',
            color: 'rgba(255, 255, 255, 0.75)',
            fontFamily: 'var(--font-heading)',
            fontSize: '0.92rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          Step 2
        </button>

        <button
          type="button"
          className="tour-step-btn"
          onClick={(e) => {
            const box = e.currentTarget.closest('#guided-tour-live-box');
            box?.querySelectorAll('.tour-step-btn').forEach((btn) => {
              const el = btn as HTMLElement;
              el.style.background = 'rgba(255, 255, 255, 0.03)';
              el.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              el.style.color = 'rgba(255, 255, 255, 0.75)';
            });
            e.currentTarget.style.background = 'rgba(217, 119, 54, 0.18)';
            e.currentTarget.style.borderColor = 'var(--orange, #d97736)';
            e.currentTarget.style.color = '#ffffff';

            const cueEl = box?.querySelector('.tour-live-cue');
            const titleEl = box?.querySelector('.tour-live-title');
            const descEl = box?.querySelector('.tour-live-desc');
            if (cueEl) cueEl.textContent = 'GUIDE CALLOUT // 03';
            if (titleEl) titleEl.textContent = 'Step 3 - Get ready for your outdoor adventure';
            if (descEl) {
              descEl.textContent =
                'Receive clear, step-by-step driving instructions and safety tips so you feel 100% confident before hitting the trail.';
            }
          }}
          style={{
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '10px',
            padding: '0.9rem 1rem',
            color: 'rgba(255, 255, 255, 0.75)',
            fontFamily: 'var(--font-heading)',
            fontSize: '0.92rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          Step 3
        </button>

        <button
          type="button"
          className="tour-step-btn"
          onClick={(e) => {
            const box = e.currentTarget.closest('#guided-tour-live-box');
            box?.querySelectorAll('.tour-step-btn').forEach((btn) => {
              const el = btn as HTMLElement;
              el.style.background = 'rgba(255, 255, 255, 0.03)';
              el.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              el.style.color = 'rgba(255, 255, 255, 0.75)';
            });
            e.currentTarget.style.background = 'rgba(217, 119, 54, 0.18)';
            e.currentTarget.style.borderColor = 'var(--orange, #d97736)';
            e.currentTarget.style.color = '#ffffff';

            const cueEl = box?.querySelector('.tour-live-cue');
            const titleEl = box?.querySelector('.tour-live-title');
            const descEl = box?.querySelector('.tour-live-desc');
            if (cueEl) cueEl.textContent = 'GUIDE CALLOUT // 04';
            if (titleEl) titleEl.textContent = 'Step 4 - Explore the surrounding landscapes';
            if (descEl) {
              descEl.textContent =
                'Follow your guide through scenic backroads, historic landmarks, and breathtaking natural viewpoints—complete with complimentary photos of your ride!';
            }
          }}
          style={{
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '10px',
            padding: '0.9rem 1rem',
            color: 'rgba(255, 255, 255, 0.75)',
            fontFamily: 'var(--font-heading)',
            fontSize: '0.92rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          Step 4
        </button>
      </div>

      {/* Escenario activo de la indicacion */}
      <div
        style={{
          background: '#0d0d0d',
          border: '1px solid rgba(217, 119, 54, 0.35)',
          borderLeft: '4px solid var(--orange, #d97736)',
          borderRadius: '14px',
          padding: 'clamp(1.75rem, 3.5vw, 2.5rem)',
          marginBottom: '2rem',
          boxShadow: '0 14px 32px rgba(0, 0, 0, 0.55)',
        }}
      >
        <div
          className="tour-live-cue"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.82rem',
            color: 'var(--orange, #d97736)',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            fontWeight: 700,
            marginBottom: '0.65rem',
          }}
        >
          GUIDE CALLOUT // 01
        </div>

        <h3
          className="tour-live-title"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.3rem, 2.4vw, 1.75rem)',
            color: '#ffffff',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            lineHeight: 1.25,
            marginTop: 0,
            marginBottom: '0.85rem',
            wordBreak: 'break-word',
          }}
        >
          Step 1 - Choose your adventure experience
        </h3>

        <p
          className="tour-live-desc"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1.03rem',
            lineHeight: 1.75,
            color: 'rgba(255, 255, 255, 0.88)',
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          Pick from our diverse lineup of off-road routes and custom excursions that match your schedule and thrill level.
        </p>
      </div>

      {/* Lectura directa de los 4 pasos */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
          gap: '1.25rem',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.07)',
            borderRadius: '12px',
            padding: '1.35rem',
            boxSizing: 'border-box',
            minWidth: 0,
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.08rem',
              color: 'var(--orange, #d97736)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              lineHeight: 1.3,
              marginTop: 0,
              marginBottom: '0.5rem',
              wordBreak: 'break-word',
            }}
          >
            Step 1 - Choose your adventure experience
          </h3>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.95rem',
              lineHeight: 1.68,
              color: 'rgba(255, 255, 255, 0.82)',
              margin: 0,
              wordBreak: 'break-word',
            }}
          >
            Pick from our diverse lineup of off-road routes and custom excursions that match your schedule and thrill level.
          </p>
        </div>

        <div
          style={{
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.07)',
            borderRadius: '12px',
            padding: '1.35rem',
            boxSizing: 'border-box',
            minWidth: 0,
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.08rem',
              color: 'var(--orange, #d97736)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              lineHeight: 1.3,
              marginTop: 0,
              marginBottom: '0.5rem',
              wordBreak: 'break-word',
            }}
          >
            Step 2 - Meet your local guide
          </h3>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.95rem',
              lineHeight: 1.68,
              color: 'rgba(255, 255, 255, 0.82)',
              margin: 0,
              wordBreak: 'break-word',
            }}
          >
            Arrive at our convenient starting point, meet your bilingual guide, and get fitted with certified helmets and safety gear.
          </p>
        </div>

        <div
          style={{
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.07)',
            borderRadius: '12px',
            padding: '1.35rem',
            boxSizing: 'border-box',
            minWidth: 0,
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.08rem',
              color: 'var(--orange, #d97736)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              lineHeight: 1.3,
              marginTop: 0,
              marginBottom: '0.5rem',
              wordBreak: 'break-word',
            }}
          >
            Step 3 - Get ready for your outdoor adventure
          </h3>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.95rem',
              lineHeight: 1.68,
              color: 'rgba(255, 255, 255, 0.82)',
              margin: 0,
              wordBreak: 'break-word',
            }}
          >
            Receive clear, step-by-step driving instructions and safety tips so you feel 100% confident before hitting the trail.
          </p>
        </div>

        <div
          style={{
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.07)',
            borderRadius: '12px',
            padding: '1.35rem',
            boxSizing: 'border-box',
            minWidth: 0,
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.08rem',
              color: 'var(--orange, #d97736)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              lineHeight: 1.3,
              marginTop: 0,
              marginBottom: '0.5rem',
              wordBreak: 'break-word',
            }}
          >
            Step 4 - Explore the surrounding landscapes
          </h3>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.95rem',
              lineHeight: 1.68,
              color: 'rgba(255, 255, 255, 0.82)',
              margin: 0,
              wordBreak: 'break-word',
            }}
          >
            Follow your guide through scenic backroads, historic landmarks, and breathtaking natural viewpoints—complete with complimentary photos of your ride!
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
{/* --- FIN SECCION 5 --- */}




  



          

        

          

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
        Discover motorcycle adventure tours in Mexico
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
        Want to take your experience beyond city limits? As specialists in{' '}
        <a
          href="https://www.gueytours.com/tours-guanajuato"
          style={{
            color: 'var(--orange, #d97736)',
            textDecoration: 'none',
            fontWeight: 600,
          }}
        >
          Tours Guanajuato
        </a>{' '}
        and{' '}
        <a
          href="https://www.gueytours.com/atv-rentals"
          style={{
            color: 'var(--orange, #d97736)',
            textDecoration: 'none',
            fontWeight: 600,
          }}
        >
          ATV Rentals
        </a>
        , we connect independent riders with thrilling motorcycle adventure tours across central Mexico.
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
          Explore motorcycle routes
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
          Venture onto scenic countryside roads, historic trails, and rural paths that showcase the authentic beauty of the region.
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
          Enjoy two-wheel adventures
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
          Our well-maintained adventure motorcycles give you the confidence to tackle diverse terrains while soaking in unforgettable landscapes.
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
          Discover guided motorcycle tours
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
          Prefer riding with an expert? Join our guided motorcycle tours led by bilingual local guides who know every curve, landmark, and hidden gem in motorcycle tours Mexico.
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
      ——— Ready for action? ———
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
      Ready for your next motorcycle aAdventure?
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
      Don&apos;t let transportation hold back your trip. Grab the handlebars of a reliable Honda 150 and experience the freedom, comfort, and excitement of San Miguel de Allende on two wheels with Guey Tours.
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
        Reserve Your Honda 150 Today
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
        Contact Us on WhatsApp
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
      <Footer />
    </>
  )
}
