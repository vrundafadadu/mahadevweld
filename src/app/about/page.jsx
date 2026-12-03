'use client';

import React from 'react';
import Link from 'next/link';
import { COMPANY_INFO } from '../../data/companyData';
import { useModal } from '../../context/ModalContext';
import {
  Flame, ShieldCheck, MapPin, Wrench, Phone, ArrowRight,
  CheckCircle2, Clock, Zap, Layers, Compass, Building2
} from 'lucide-react';

export default function AboutPage() {
  const { openQuote } = useModal();

  const whatWeDoItems = [
    {
      label: 'Demolition work:',
      text: 'industrial and factory demolition, old building demolition and steel structure dismantling',
      href: '/services#demolition-work'
    },
    {
      label: 'Structural shed fabrication:',
      text: 'factory, warehouse and storage sheds, including pillar-free spans',
      href: '/services#structural-shed-fabrication'
    },
    {
      label: 'Dome fabrication:',
      text: 'geodesic and spherical steel domes for temples, atriums and skylights',
      href: '/services#dome-fabrication'
    },
    {
      label: 'Welding and metal fabrication:',
      text: 'structural, pipe and plate welding',
      href: '/services#welding-metal-fabrication'
    },
    {
      label: 'Industrial fabrication work:',
      text: 'pipe racks, platforms, hoppers, conveyor frames and base frames',
      href: '/services#industrial-fabrication-work'
    },
    {
      label: 'Customized steel structures:',
      text: 'gates, grills, staircases, railings and facades',
      href: '/services#customized-steel-structures'
    },
    {
      label: 'On-site fabrication and installation:',
      text: 'crews and mobile welding units sent to your site',
      href: '/services#on-site-fabrication-installation'
    }
  ];

  const equipmentList = [
    'Hydraulic shears and cutters for taking down heavy steel',
    'Oxy-acetylene and plasma torches that cut steel plate up to 100 mm thick',
    '50-ton crane slings and rigging gear',
    'CNC hydraulic pipe and profile benders for domes and curved work',
    '60 kVA generator vans carrying welding machines for remote sites'
  ];

  const serviceCities = [
    'Pali', 'Falna', 'Bali', 'Sumerpur',
    'Jodhpur', 'Udaipur', 'Rajsamand', 'Sirohi', 'Abu Road'
  ];

  return (
    <div style={{ backgroundColor: '#f8fafc', color: '#0f172a', paddingBottom: '4rem' }}>

      {/* ── 1. ABOUT MAHADEV WELD (HERO HEADER) ── */}
      <section style={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        padding: '3.5rem 0 3rem',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="container" style={{ position: 'relative', maxWidth: '840px' }}>

          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2rem, 4.5vw, 3.2rem)',
            fontWeight: 800,
            color: '#0f172a',
            marginBottom: '1.1rem',
            lineHeight: 1.1
          }}>
            About <span style={{ color: '#ea580c' }}>Mahadev Weld</span>
          </h1>
          <p style={{
            color: '#475569',
            fontSize: '1.05rem',
            lineHeight: 1.75,
            margin: '0 auto'
          }}>
            Mahadev Weld is a steel fabrication and demolition contractor based in Khudala, in Pali district of Rajasthan. We build sheds, domes and plant steel, we weld and repair, and we take down old steel structures safely. Everything starts from our own workshop on the Bali–Falna road, and most of the work is done by our own crews.
          </p>
        </div>
      </section>

      {/* ── 2. OUR STORY ── */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '3rem',
            alignItems: 'center'
          }}>
            <div>
              <span className="section-pill" style={{ marginBottom: '0.85rem' }}>15+ Years in Heavy Steel</span>
              <h2 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                fontWeight: 800,
                color: '#0f172a',
                marginBottom: '1rem',
                lineHeight: 1.15
              }}>
                Our Story
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: '#475569', fontSize: '0.98rem', lineHeight: 1.75 }}>
                <p>
                  For more than 15 years, our work has been heavy steel: cutting it, bending it, welding it, lifting it into place and, when a structure has served its time, bringing it down in a planned way.
                </p>
                <p>
                  Working on both sides of that cycle has taught us something useful. A crew that has dismantled old steel buildings knows how they were put together and where they gave way. That knowledge goes into every frame we fabricate.
                </p>
              </div>
            </div>

            <div>
              <div style={{
                borderRadius: '14px',
                overflow: 'hidden',
                border: '1px solid #e2e8f0',
                boxShadow: '0 8px 28px rgba(15,23,42,0.08)'
              }}>
                <div style={{ position: 'relative', height: '320px' }}>
                  <img
                    src="/images/hero_welding.jpg"
                    alt="Mahadev Weld Workshop on Bali-Falna Road, Khudala"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, transparent 45%, rgba(15,23,42,0.85) 100%)'
                  }} />
                  <div style={{ position: 'absolute', bottom: '1.1rem', left: '1.1rem', right: '1.1rem' }}>
                    <div style={{
                      background: 'rgba(255,255,255,0.95)',
                      backdropFilter: 'blur(8px)',
                      borderRadius: '8px',
                      padding: '0.75rem 1rem'
                    }}>
                      <div style={{ color: '#0f172a', fontWeight: 700, fontSize: '0.92rem', fontFamily: 'var(--font-heading)' }}>
                        Mahadev Weld Workshop & Yard
                      </div>
                      <div style={{ color: '#64748b', fontSize: '0.78rem', marginTop: '2px' }}>
                        Bali–Falna Road, Khudala 306116, Pali, Rajasthan
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. WHAT WE DO ── */}
      <section style={{
        padding: '4rem 0',
        backgroundColor: '#ffffff',
        borderTop: '1px solid #e2e8f0',
        borderBottom: '1px solid #e2e8f0'
      }}>
        <div className="container">
          <div style={{ maxWidth: '820px', marginBottom: '2rem' }}>
            <span className="section-pill" style={{ marginBottom: '0.75rem' }}>
              <Layers size={13} />
              Core Services
            </span>
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
              fontWeight: 800,
              color: '#0f172a',
              lineHeight: 1.15
            }}>
              What We Do
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1rem'
          }}>
            {whatWeDoItems.map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                style={{
                  textDecoration: 'none',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '10px',
                  padding: '1.25rem 1.4rem',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.75rem',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = '#fed7aa';
                  e.currentTarget.style.backgroundColor = '#fff7ed';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.backgroundColor = '#f8fafc';
                }}
              >
                <CheckCircle2 size={18} color="#ea580c" style={{ flexShrink: 0, marginTop: '3px' }} />
                <div style={{ fontSize: '0.94rem', color: '#475569', lineHeight: 1.6 }}>
                  <strong style={{ color: '#0f172a' }}>{item.label}</strong> {item.text}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. HOW WE WORK & 5. OUR OWN EQUIPMENT ── */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem'
          }}>
            {/* How We Work */}
            <div style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '14px',
              padding: '2rem',
              boxShadow: '0 4px 16px rgba(15,23,42,0.04)'
            }}>
              <span className="section-pill" style={{ marginBottom: '0.85rem' }}>
                <Zap size={13} />
                Process
              </span>
              <h2 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.55rem',
                fontWeight: 800,
                color: '#0f172a',
                marginBottom: '1rem'
              }}>
                How We Work
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', color: '#475569', fontSize: '0.96rem', lineHeight: 1.75 }}>
                <p>
                  We keep the process simple. You tell us what you need, we look at your drawings, and where it helps we inspect the site first, free of charge. Then you get a clear quote.
                </p>
                <p>
                  Cutting, welding and erection are handled by our in-house crew, so one team answers for the job from drawing to installation. If something in a drawing is unclear, the person who noticed it is the person who calls you.
                </p>
              </div>
            </div>

            {/* Our Own Equipment */}
            <div style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '14px',
              padding: '2rem',
              boxShadow: '0 4px 16px rgba(15,23,42,0.04)'
            }}>
              <span className="section-pill" style={{ marginBottom: '0.85rem' }}>
                <Wrench size={13} />
                In-House Machinery
              </span>
              <h2 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.55rem',
                fontWeight: 800,
                color: '#0f172a',
                marginBottom: '0.75rem'
              }}>
                Our Own Equipment
              </h2>
              <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.7, marginBottom: '1rem' }}>
                We do not depend on borrowed machines. Our equipment includes:
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {equipmentList.map((eq, idx) => (
                  <div key={idx} style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.55rem',
                    fontSize: '0.92rem',
                    color: '#334155',
                    lineHeight: 1.55
                  }}>
                    <CheckCircle2 size={16} color="#ea580c" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{eq}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. SAFETY ON EVERY SITE ── */}
      <section style={{ padding: '0 0 4rem 0' }}>
        <div className="container">
          <div style={{
            backgroundColor: '#f0fdf4',
            border: '1px solid #bbf7d0',
            borderRadius: '14px',
            padding: '2rem'
          }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              color: '#15803d',
              fontSize: '0.78rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '1.2px',
              marginBottom: '0.5rem'
            }}>
              <ShieldCheck size={15} />
              <span>Site Safety Standards</span>
            </div>
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.45rem, 2.5vw, 1.85rem)',
              fontWeight: 800,
              color: '#0f172a',
              marginBottom: '0.75rem'
            }}>
              Safety on Every Site
            </h2>
            <p style={{ color: '#166534', fontSize: '0.98rem', lineHeight: 1.75, maxWidth: '880px' }}>
              Heavy steel work is safe only when it is planned. On every site we use hot-work permits, a fire-watch person and fall-arrest rigging for anyone working at height, and we support the load before any cutting begins. These are not extras on the quote. They are how we work.
            </p>
          </div>
        </div>
      </section>

      {/* ── 7. WORK YOU CAN SEE & 8. WHERE WE WORK ── */}
      <section style={{
        padding: '4rem 0',
        backgroundColor: '#ffffff',
        borderTop: '1px solid #e2e8f0',
        borderBottom: '1px solid #e2e8f0'
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem'
          }}>
            {/* Work You Can See */}
            <div style={{
              backgroundColor: '#0f172a',
              color: '#ffffff',
              borderRadius: '14px',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  color: '#fb923c',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '1.2px',
                  marginBottom: '0.5rem'
                }}>
                  <Building2 size={14} />
                  <span>Proven Projects</span>
                </div>
                <h2 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.55rem',
                  fontWeight: 800,
                  color: '#ffffff',
                  marginBottom: '1rem'
                }}>
                  Work You Can See
                </h2>
                <p style={{ color: '#cbd5e1', fontSize: '0.96rem', lineHeight: 1.75, marginBottom: '1rem' }}>
                  Two recent jobs show the range. In Falna, we fabricated a storage shed with a 45-metre pillar-free span, built with heavy lattice trusses and designed for high wind resistance. In Jodhpur, we made an 18-metre geodesic dome for a commercial complex, using CNC-bent sections and careful pipe jointing.
                </p>
                <p style={{ color: '#94a3b8', fontSize: '0.94rem', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                  More of our work is on the{' '}
                  <Link href="/projects" style={{ color: '#fb923c', fontWeight: 700, textDecoration: 'underline' }}>
                    Projects page
                  </Link>
                  .
                </p>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link href="/projects" className="btn-primary" style={{ textDecoration: 'none' }}>
                  <Compass size={15} />
                  <span>View Projects</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            {/* Where We Work */}
            <div style={{
              backgroundColor: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '14px',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div>
                <span className="section-pill" style={{ marginBottom: '0.85rem' }}>
                  <MapPin size={13} />
                  Rajasthan & Beyond
                </span>
                <h2 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.55rem',
                  fontWeight: 800,
                  color: '#0f172a',
                  marginBottom: '1rem'
                }}>
                  Where We Work
                </h2>
                <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.75, marginBottom: '1.5rem' }}>
                  Our workshop is at Khudala on the Bali–Falna road. From here we reach Pali and Falna in about thirty minutes, and we regularly work in Bali, Sumerpur, Jodhpur, Udaipur, Rajsamand, Sirohi and Abu Road. Larger projects take us along the main highway routes and into neighbouring states.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {serviceCities.map((city) => (
                  <span
                    key={city}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      backgroundColor: '#ffffff',
                      border: '1px solid #cbd5e1',
                      borderRadius: '6px',
                      padding: '0.4rem 0.75rem',
                      fontSize: '0.84rem',
                      color: '#334155',
                      fontWeight: 600
                    }}
                  >
                    <MapPin size={13} color="#ea580c" />
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. VISIT OR CALL US ── */}
      <section style={{ padding: '4rem 0 0 0' }}>
        <div className="container">
          <div style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '14px',
            padding: '2.5rem',
            boxShadow: '0 4px 16px rgba(15,23,42,0.06)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: '4px',
              background: 'linear-gradient(180deg, #ea580c, #d97706)'
            }} />

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '2rem',
              paddingLeft: '0.75rem'
            }}>
              <div style={{ maxWidth: '680px' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  color: '#ea580c',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  marginBottom: '0.5rem'
                }}>
                  <Clock size={14} />
                  <span>Workshop & Hours</span>
                </div>
                <h2 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.5rem, 2.8vw, 2rem)',
                  color: '#0f172a',
                  fontWeight: 800,
                  marginBottom: '0.85rem'
                }}>
                  Visit or Call Us
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', color: '#475569', fontSize: '0.96rem', lineHeight: 1.7 }}>
                  <p>
                    <strong style={{ color: '#0f172a' }}>
                      Mahadev Weld, Bali Falna Road, Near Devshri Hotel, Santosh Dhaba, Khudala 306116, Pali, Rajasthan.
                    </strong>
                  </p>
                  <p>
                    Phone:{' '}
                    <a href={`tel:${COMPANY_INFO.contact.phonePrimary}`} style={{ color: '#ea580c', fontWeight: 700, textDecoration: 'none' }}>
                      +91 76651 25621
                    </a>{' '}
                    or{' '}
                    <a href={`tel:${COMPANY_INFO.contact.phoneSecondary}`} style={{ color: '#0284c7', fontWeight: 700, textDecoration: 'none' }}>
                      +91 70737 39837
                    </a>
                    . We are open Monday to Saturday, 8 AM to 8 PM, and highway emergencies are covered 24 hours a day.
                  </p>
                  <p>
                    Send us your drawings or a few lines about the job, and we will tell you how we would do it.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link href="/contact" className="btn-outline" style={{ textDecoration: 'none' }}>
                  <MapPin size={15} />
                  <span>Contact & Map</span>
                </Link>
                <a href={`tel:${COMPANY_INFO.contact.phonePrimary}`} className="btn-outline" style={{ textDecoration: 'none' }}>
                  <Phone size={15} color="#ea580c" />
                  <span>Call Now</span>
                </a>
                <button onClick={openQuote} className="btn-primary">
                  <Zap size={15} />
                  <span>Send Drawings / Quote</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
