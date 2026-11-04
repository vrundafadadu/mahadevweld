'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useModal } from '../context/ModalContext';
import { COMPANY_INFO } from '../data/companyData';
import {
  Phone, Zap, CheckCircle2, ChevronDown, MapPin,
  ShieldCheck, Wrench, Factory, Warehouse, Compass,
  Flame, Truck, ArrowRight, Hammer, AlertTriangle,
  Building2, Layers, CheckSquare, Clock
} from 'lucide-react';

export default function HomeView() {
  const [openFaq, setOpenFaq] = useState(0);
  const { openQuote } = useModal();

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? -1 : index);
  };

  const faqItems = [
    {
      q: 'Which areas do you serve?',
      a: 'Our workshop is at Khudala on the Bali–Falna road in Pali district. As a fabrication and demolition contractor in Rajasthan, we regularly work in Pali, Falna, Jodhpur, Udaipur, Rajsamand, Sirohi and Abu Road, and we take projects in neighbouring states too.'
    },
    {
      q: 'What kinds of industrial sheds do you fabricate?',
      a: 'We build factory and warehouse roof sheds, pre-engineered building structures, storage sheds and agricultural sheds. Each one is planned around its use, so share your span, height and purpose, and we will suggest a practical design.'
    },
    {
      q: 'What decides the cost of a PEB shed?',
      a: 'Span, height, crane load, roofing type, steel sections and site conditions all affect the price, so one rate per square foot can mislead. A PEB shed manufacturer in Rajasthan can quote accurately only after seeing your drawings or site, so send us the details and we will prepare an accurate estimate.'
    },
    {
      q: 'How do you dismantle an old steel structure safely?',
      a: 'As a steel structure dismantling contractor, we begin with a site visit and plan every cut. Slings support the load, members are cut with oxy-fuel or plasma torches and lowered in sequence, and hot-work permits and fire-watch are followed. The site is handed back clear.'
    },
    {
      q: 'Can your welders come to our site?',
      a: 'Yes. Our on-site welding service sends mobile crews with their own generators and MIG, TIG and arc welding machines, so work can continue at remote sites and construction projects. We also attend emergency repairs where the structure cannot be moved.'
    },
    {
      q: 'Do you make steel domes, and how large can they be?',
      a: 'Yes. Our steel dome fabrication uses CNC-bent sections and careful pipe jointing to build geodesic and spherical frames, including an 18-metre dome in Jodhpur. Share your diameter and intended use, and we will advise on the design.'
    }
  ];

  return (
    <div style={{ backgroundColor: '#ffffff', color: '#0f172a', overflowX: 'hidden' }}>

      {/* ============================================================
         1. HERO SECTION
         ============================================================ */}
      <section style={{
        background: 'radial-gradient(ellipse 90% 60% at 50% -10%, rgba(234,88,12,0.08) 0%, rgba(248,250,252,0.95) 60%, #ffffff 100%)',
        padding: '3.5rem 0 3.5rem 0',
        borderBottom: '1px solid #f1f5f9',
        position: 'relative'
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '3rem',
            alignItems: 'center'
          }}>
            {/* Left Column: Heading & Content */}
            <div>


              {/* H1 Tag */}
              <h1 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.1rem, 4.2vw, 3.2rem)',
                fontWeight: 800,
                color: '#0f172a',
                lineHeight: 1.15,
                marginBottom: '1.25rem',
                letterSpacing: '-0.5px'
              }}>
                Fabrication and Demolition Contractor in Rajasthan
              </h1>

              {/* Hero Prose */}
              <p style={{
                fontSize: '1.05rem',
                color: '#475569',
                lineHeight: 1.75,
                marginBottom: '1.75rem'
              }}>
                Mahadev Weld is a fabrication and demolition contractor in Rajasthan with over 15 years of experience in heavy steel work. From our own workshop on the Bali–Falna road in Khudala, Pali district, we build industrial sheds, shape steel domes, carry out welding and dismantle old steel structures. As a steel fabrication company with in-house crews and machinery, we take your project from drawing to installation, so you deal with one team instead of several.
              </p>

              {/* CTA Buttons */}
              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
                <button
                  onClick={openQuote}
                  className="btn-primary"
                  style={{ padding: '0.75rem 1.6rem', fontSize: '0.98rem' }}
                >
                  <Zap size={16} />
                  <span>Request a Free Quote</span>
                </button>
                <a
                  href={`tel:${COMPANY_INFO.contact.phonePrimary}`}
                  className="btn-outline"
                  style={{ padding: '0.75rem 1.4rem', fontSize: '0.98rem' }}
                >
                  <Phone size={16} color="#ea580c" />
                  <span>{COMPANY_INFO.contact.phonePrimary}</span>
                </a>
              </div>

              {/* Quick Trust Badges */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '0.75rem',
                borderTop: '1px solid #e2e8f0',
                paddingTop: '1.25rem'
              }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 800, color: '#ea580c' }}>15+ Years</div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600 }}>Field Experience</div>
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>60 kVA</div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600 }}>Mobile Power Vans</div>
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>In-House</div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600 }}>Crews & Equipment</div>
                </div>
              </div>
            </div>

            {/* Right Column: Visual Workshop Card */}
            <div>
              <div style={{
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid #e2e8f0',
                boxShadow: '0 12px 32px rgba(15,23,42,0.1)',
                backgroundColor: '#ffffff'
              }}>
                <div style={{ position: 'relative', height: '340px' }}>
                  <img
                    src="/images/hero_welding.jpg"
                    alt="Fabrication and Demolition Contractor in Rajasthan — Mahadev Weld"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, transparent 40%, rgba(15,23,42,0.85) 100%)'
                  }} />
                  <div style={{ position: 'absolute', bottom: '1.25rem', left: '1.25rem', right: '1.25rem' }}>
                    <div style={{
                      backgroundColor: 'rgba(255,255,255,0.95)',
                      backdropFilter: 'blur(8px)',
                      borderRadius: '10px',
                      padding: '0.85rem 1.1rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.65rem'
                    }}>
                      <MapPin size={18} color="#ea580c" style={{ flexShrink: 0 }} />
                      <div>
                        <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.92rem', color: '#0f172a' }}>
                          Workshop & Fabrication Yard
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                          Bali–Falna Road, Near Devshri Hotel, Santosh Dhaba, Khudala 306116 (Pali)
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{
                  padding: '1rem 1.25rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  backgroundColor: '#f8fafc',
                  borderTop: '1px solid #f1f5f9'
                }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: 600, color: '#334155' }}>
                    <ShieldCheck size={16} color="#16a34a" />
                    <span>Complete Erection & Safety Rigging</span>
                  </div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: 600, color: '#ea580c' }}>
                    <Clock size={15} />
                    <span>On-Site Delivery Across Rajasthan</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
         2. STEEL FABRICATION COMPANY FOR FACTORIES & SITES
         ============================================================ */}
      <section style={{ padding: '4.5rem 0', backgroundColor: '#ffffff' }}>
        <div className="container">
          <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
            <span className="section-pill" style={{ marginBottom: '0.75rem' }}>
              <Factory size={13} />
              Fabrication Excellence
            </span>
            {/* H2 Tag */}
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.6rem, 3vw, 2.3rem)',
              fontWeight: 800,
              color: '#0f172a',
              lineHeight: 1.2,
              marginBottom: '1rem'
            }}>
              Steel Fabrication Company for Factories, Warehouses and Commercial Sites
            </h2>
            {/* Intro Prose */}
            <p style={{ fontSize: '1rem', color: '#475569', lineHeight: 1.75 }}>
              Every fabrication job starts with a site visit and a clear scope of work. We study your drawings, confirm loads and dimensions, then cut, bend and weld the steel in our workshop before it goes to site for erection. Our work covers factories, warehouses, processing units and commercial buildings. When a project needs architectural finishing, we also make gates, rolling shutters, staircases, railings and facade screens.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem'
          }}>
            {/* H3: Structural Steel Fabrication */}
            <div style={{
              backgroundColor: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '2rem',
              transition: 'all 0.2s ease',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div>
                <div style={{
                  width: '42px', height: '42px',
                  borderRadius: '9px',
                  backgroundColor: '#fff7ed',
                  border: '1px solid #fed7aa',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '1.25rem'
                }}>
                  <Layers size={22} color="#ea580c" />
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.3rem',
                  fontWeight: 700,
                  color: '#0f172a',
                  marginBottom: '0.85rem'
                }}>
                  Structural Steel Fabrication
                </h3>
                <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.7 }}>
                  Our structural steel fabrication covers beams, columns, trusses, purlins and roof frames, made from quality sections including Tata Steel sections. We keep a close watch on alignment in the workshop, so the frame fits cleanly when it reaches your site.
                </p>
              </div>
              <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span className="tech-badge tech-badge-slate">Tata Steel Sections</span>
                <span className="tech-badge tech-badge-flame">Heavy Trusses</span>
                <span className="tech-badge tech-badge-slate">Columns & Beams</span>
              </div>
            </div>

            {/* H3: Heavy Industrial Fabrication for Plants and Mills */}
            <div style={{
              backgroundColor: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '2rem',
              transition: 'all 0.2s ease',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div>
                <div style={{
                  width: '42px', height: '42px',
                  borderRadius: '9px',
                  backgroundColor: '#fff7ed',
                  border: '1px solid #fed7aa',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '1.25rem'
                }}>
                  <Factory size={22} color="#ea580c" />
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.3rem',
                  fontWeight: 700,
                  color: '#0f172a',
                  marginBottom: '0.85rem'
                }}>
                  Heavy Industrial Fabrication for Plants and Mills
                </h3>
                <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.7 }}>
                  Plants need steel that carries real loads every day. Our heavy industrial fabrication includes machinery base frames, pipe racks, walkways, catwalks, handrails, storage silos, hoppers and conveyor frames, all made to your drawings. Our oxy-acetylene and plasma torches cut steel plates up to 100 mm thick.
                </p>
              </div>
              <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span className="tech-badge tech-badge-slate">Base Frames & Racks</span>
                <span className="tech-badge tech-badge-flame">Plates up to 100mm</span>
                <span className="tech-badge tech-badge-slate">Silos & Hoppers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
         3. PEB SHED MANUFACTURER IN RAJASTHAN
         ============================================================ */}
      <section style={{ padding: '4.5rem 0', backgroundColor: '#f8fafc', borderTop: '1px solid #f1f5f9', borderBottom: '1px solid #f1f5f9' }}>
        <div className="container">
          <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
            <span className="section-pill" style={{ marginBottom: '0.75rem' }}>
              <Warehouse size={13} />
              Engineered Buildings
            </span>
            {/* H2 Tag */}
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.6rem, 3vw, 2.3rem)',
              fontWeight: 800,
              color: '#0f172a',
              lineHeight: 1.2,
              marginBottom: '1rem'
            }}>
              PEB Shed Manufacturer in Rajasthan
            </h2>
            {/* Intro Prose */}
            <p style={{ fontSize: '1rem', color: '#475569', lineHeight: 1.75 }}>
              As a PEB shed manufacturer in Rajasthan, we design, fabricate and erect pre-engineered building sheds for factories, warehouses and storage yards. Columns, heavy trusses and purlins are built to handle the region's strong winds and heat, so the shed stays stable season after season.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem'
          }}>
            {/* H3: Industrial Shed Fabrication for Warehouses and Factories */}
            <div style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '2rem',
              boxShadow: '0 4px 16px rgba(15,23,42,0.04)'
            }}>
              <div style={{
                width: '42px', height: '42px',
                borderRadius: '9px',
                backgroundColor: '#eff6ff',
                border: '1px solid #bfdbfe',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <Warehouse size={22} color="#0284c7" />
              </div>
              <h3 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.3rem',
                fontWeight: 700,
                color: '#0f172a',
                marginBottom: '0.85rem'
              }}>
                Industrial Shed Fabrication for Warehouses and Factories
              </h3>
              <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                Good industrial shed fabrication begins with the right frame. A shed for a stone processing unit has different needs than one for grain or textile storage, so we plan the structure around what you will store or produce. We build factory and warehouse roof sheds, agricultural and storage sheds, and pillar-free clear-span structures.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {[
                  'Factory and warehouse roof sheds',
                  'Agricultural & grain storage sheds',
                  'Pillar-free clear-span structures'
                ].map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: '#334155', fontWeight: 600 }}>
                    <CheckCircle2 size={16} color="#16a34a" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* H3: What We Confirm Before We Start Fabrication */}
            <div style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '2rem',
              boxShadow: '0 4px 16px rgba(15,23,42,0.04)'
            }}>
              <div style={{
                width: '42px', height: '42px',
                borderRadius: '9px',
                backgroundColor: '#fff7ed',
                border: '1px solid #fed7aa',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <CheckSquare size={22} color="#ea580c" />
              </div>
              <h3 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.3rem',
                fontWeight: 700,
                color: '#0f172a',
                marginBottom: '0.85rem'
              }}>
                What We Confirm Before We Start Fabrication
              </h3>
              <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                Before any steel is cut, we confirm five things with you: span, height, crane load, roofing type and site conditions. Getting these right at the start avoids costly changes later. Share your drawings or a rough requirement, and we will suggest the most practical structure.
              </p>
              <div style={{
                backgroundColor: '#fff7ed',
                border: '1px solid #fed7aa',
                borderRadius: '8px',
                padding: '0.85rem 1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.4rem'
              }}>
                {[
                  '1. Span (clear pillar-free distance)',
                  '2. Height (eave height & clearance)',
                  '3. Crane load (gantry & hoist ratings)',
                  '4. Roofing type (profiles, sheets & insulation)',
                  '5. Site conditions (wind zones, soil & layout)'
                ].map((crit, idx) => (
                  <div key={idx} style={{ fontSize: '0.84rem', color: '#9a3412', fontWeight: 600 }}>
                    {crit}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
         4. DEMOLITION CONTRACTORS FOR FACTORIES & PLANTS
         ============================================================ */}
      <section style={{ padding: '4.5rem 0', backgroundColor: '#ffffff' }}>
        <div className="container">
          <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
            <span className="section-pill" style={{ marginBottom: '0.75rem' }}>
              <Hammer size={13} />
              Controlled Demolition
            </span>
            {/* H2 Tag */}
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.6rem, 3vw, 2.3rem)',
              fontWeight: 800,
              color: '#0f172a',
              lineHeight: 1.2,
              marginBottom: '1rem'
            }}>
              Demolition Contractors for Factories and Industrial Plants
            </h2>
            {/* Intro Prose */}
            <p style={{ fontSize: '1rem', color: '#475569', lineHeight: 1.75 }}>
              Old steel buildings cannot simply be pulled down. As demolition contractors who work with steel structures every day, we plan each cut, support the load and remove the structure piece by piece. We clear old factory buildings, sheds and heavy plant equipment, and hand the site back ready for the next stage of work.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem'
          }}>
            {/* H3: Steel Structure Dismantling Contractor */}
            <div style={{
              backgroundColor: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div>
                <div style={{
                  width: '42px', height: '42px',
                  borderRadius: '9px',
                  backgroundColor: '#fee2e2',
                  border: '1px solid #fecaca',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '1.25rem'
                }}>
                  <Hammer size={22} color="#dc2626" />
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.3rem',
                  fontWeight: 700,
                  color: '#0f172a',
                  marginBottom: '0.85rem'
                }}>
                  Steel Structure Dismantling Contractor
                </h3>
                <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.7 }}>
                  As a steel structure dismantling contractor, we handle old factory buildings, industrial sheds and plant equipment. Hydraulic shears and cutters allow fast removal of heavy beams, and our crews take members down in a planned sequence instead of rushing the job.
                </p>
              </div>
              <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
                <span className="tech-badge tech-badge-flame">Hydraulic Shears & Cutters</span>
                <span className="tech-badge tech-badge-slate" style={{ marginLeft: '0.5rem' }}>Sequential Dismantling</span>
              </div>
            </div>

            {/* H3: How We Dismantle Old Steel Structures Safely */}
            <div style={{
              backgroundColor: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '2rem'
            }}>
              <div style={{
                width: '42px', height: '42px',
                borderRadius: '9px',
                backgroundColor: '#fef3c7',
                border: '1px solid #fde68a',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <ShieldCheck size={22} color="#d97706" />
              </div>
              <h3 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.3rem',
                fontWeight: 700,
                color: '#0f172a',
                marginBottom: '0.85rem'
              }}>
                How We Dismantle Old Steel Structures Safely
              </h3>
              <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.7, marginBottom: '1rem' }}>
                Safe demolition depends on planning, which is why experienced demolition contractors follow the same steps on every site:
              </p>
              <ol style={{
                paddingLeft: '1.2rem',
                margin: '0 0 1rem 0',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                fontSize: '0.9rem',
                color: '#334155',
                lineHeight: 1.6
              }}>
                <li><strong>Site visit and scope of work</strong>, so everyone agrees on what comes down.</li>
                <li><strong>Load support with 50-ton crane slings and rigging</strong> before any cutting starts.</li>
                <li><strong>Planned cutting</strong> with oxy-fuel and plasma torches.</li>
                <li><strong>Controlled lowering and removal</strong> of members in a safe sequence.</li>
                <li><strong>Site handover</strong>, cleared and ready for the next stage.</li>
              </ol>
              <div style={{
                backgroundColor: '#f0fdf4',
                border: '1px solid #bbf7d0',
                borderRadius: '8px',
                padding: '0.75rem 1rem',
                fontSize: '0.85rem',
                color: '#166534',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <ShieldCheck size={16} color="#16a34a" style={{ flexShrink: 0 }} />
                <span>Hot-work permits, fire-watch teams and full fall-arrest rigging are part of every job.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
         5. INDUSTRIAL WELDING SERVICES
         ============================================================ */}
      <section style={{ padding: '4.5rem 0', backgroundColor: '#f8fafc', borderTop: '1px solid #f1f5f9', borderBottom: '1px solid #f1f5f9' }}>
        <div className="container">
          <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
            <span className="section-pill" style={{ marginBottom: '0.75rem' }}>
              <Flame size={13} />
              Welding & Jointing
            </span>
            {/* H2 Tag */}
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.6rem, 3vw, 2.3rem)',
              fontWeight: 800,
              color: '#0f172a',
              lineHeight: 1.2,
              marginBottom: '1rem'
            }}>
              Industrial Welding Services
            </h2>
            {/* Intro Prose */}
            <p style={{ fontSize: '1rem', color: '#475569', lineHeight: 1.75 }}>
              Strong joints decide whether a structure lasts. Our industrial welding services cover beams, pipes, plates and fabricated assemblies, carried out by certified welders using the right process for each job.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem'
          }}>
            {/* H3: MIG, TIG and Arc Welding for Beams, Pipes and Plates */}
            <div style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '2rem',
              boxShadow: '0 4px 16px rgba(15,23,42,0.04)'
            }}>
              <div style={{
                width: '42px', height: '42px',
                borderRadius: '9px',
                backgroundColor: '#fff7ed',
                border: '1px solid #fed7aa',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <Flame size={22} color="#ea580c" />
              </div>
              <h3 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.3rem',
                fontWeight: 700,
                color: '#0f172a',
                marginBottom: '0.85rem'
              }}>
                MIG, TIG and Arc Welding for Beams, Pipes and Plates
              </h3>
              <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.7 }}>
                We choose between MIG, TIG and shielded metal arc welding based on the material and its thickness. Our work includes bevelling of thick plates and high-pressure pipe work, with deep and reliable weld joints that hold up under daily load.
              </p>
              <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span className="tech-badge tech-badge-flame">MIG / TIG / ARC</span>
                <span className="tech-badge tech-badge-slate">Plate Bevelling</span>
                <span className="tech-badge tech-badge-slate">High-Pressure Pipes</span>
              </div>
            </div>

            {/* H3: On-Site Welding Service for Remote Locations */}
            <div style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '2rem',
              boxShadow: '0 4px 16px rgba(15,23,42,0.04)'
            }}>
              <div style={{
                width: '42px', height: '42px',
                borderRadius: '9px',
                backgroundColor: '#eff6ff',
                border: '1px solid #bfdbfe',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <Truck size={22} color="#0284c7" />
              </div>
              <h3 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.3rem',
                fontWeight: 700,
                color: '#0f172a',
                marginBottom: '0.85rem'
              }}>
                On-Site Welding Service for Remote Locations
              </h3>
              <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.7 }}>
                When the structure cannot come to the workshop, we go to it. Our on-site welding service runs on mobile 60 kVA diesel generator vans carrying welding machines, so work continues at remote sites and construction projects. We also handle high-altitude erection and emergency repairs.
              </p>
              <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span className="tech-badge tech-badge-blue">60 kVA Generator Vans</span>
                <span className="tech-badge tech-badge-slate">High-Altitude Erection</span>
                <span className="tech-badge tech-badge-flame">Emergency Repairs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
         6. STEEL DOME FABRICATION
         ============================================================ */}
      <section style={{ padding: '4.5rem 0', backgroundColor: '#ffffff' }}>
        <div className="container">
          <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
            <span className="section-pill" style={{ marginBottom: '0.75rem' }}>
              <Compass size={13} />
              Curved Geometries
            </span>
            {/* H2 Tag */}
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.6rem, 3vw, 2.3rem)',
              fontWeight: 800,
              color: '#0f172a',
              lineHeight: 1.2,
              marginBottom: '1rem'
            }}>
              Steel Dome Fabrication
            </h2>
            {/* Intro Prose */}
            <p style={{ fontSize: '1rem', color: '#475569', lineHeight: 1.75 }}>
              Domes need an accuracy that ordinary fabrication does not. Our steel dome fabrication turns pipes and sections into clean, strong frames that suit both religious and commercial buildings.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem'
          }}>
            {/* H3: Geodesic and Spherical Domes for Temples, Atriums and Buildings */}
            <div style={{
              backgroundColor: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '2rem'
            }}>
              <div style={{
                width: '42px', height: '42px',
                borderRadius: '9px',
                backgroundColor: '#fff7ed',
                border: '1px solid #fed7aa',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <Compass size={22} color="#ea580c" />
              </div>
              <h3 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.3rem',
                fontWeight: 700,
                color: '#0f172a',
                marginBottom: '0.85rem'
              }}>
                Geodesic and Spherical Domes for Temples, Atriums and Buildings
              </h3>
              <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.7 }}>
                We make geodesic and spherical steel frames used as temple roofs, commercial atriums and architectural skylights. Each dome is planned from your diameter and intended use, so the frame fits the building design.
              </p>
              <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span className="tech-badge tech-badge-slate">Temple Roofs</span>
                <span className="tech-badge tech-badge-flame">Commercial Atriums</span>
                <span className="tech-badge tech-badge-slate">Architectural Skylights</span>
              </div>
            </div>

            {/* H3: CNC Bending and Pipe Jointing for Accurate Domes */}
            <div style={{
              backgroundColor: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '2rem'
            }}>
              <div style={{
                width: '42px', height: '42px',
                borderRadius: '9px',
                backgroundColor: '#f1f5f9',
                border: '1px solid #cbd5e1',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <Wrench size={22} color="#0f172a" />
              </div>
              <h3 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.3rem',
                fontWeight: 700,
                color: '#0f172a',
                marginBottom: '0.85rem'
              }}>
                CNC Bending and Pipe Jointing for Accurate Domes
              </h3>
              <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.7 }}>
                Sections are roll-bent on CNC hydraulic pipe and profile benders to get accurate curves, then joined with careful pipe jointing. This is what gives a dome its clean geometry and strength.
              </p>
              <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span className="tech-badge tech-badge-slate">CNC Hydraulic Bending</span>
                <span className="tech-badge tech-badge-flame">Accurate Curves</span>
                <span className="tech-badge tech-badge-slate">Precision Pipe Jointing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
         7. WHY BUSINESSES CHOOSE MAHADEV WELD
         ============================================================ */}
      <section style={{ padding: '4.5rem 0', backgroundColor: '#f8fafc', borderTop: '1px solid #f1f5f9', borderBottom: '1px solid #f1f5f9' }}>
        <div className="container">
          <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
            <span className="section-pill" style={{ marginBottom: '0.75rem' }}>
              <ShieldCheck size={13} />
              Trust & Workmanship
            </span>
            {/* H2 Tag */}
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.6rem, 3vw, 2.3rem)',
              fontWeight: 800,
              color: '#0f172a',
              lineHeight: 1.2,
              marginBottom: '1rem'
            }}>
              Why Businesses Choose Mahadev Weld
            </h2>
            {/* Intro Prose */}
            <p style={{ fontSize: '1rem', color: '#475569', lineHeight: 1.75 }}>
              Choosing a fabrication and demolition contractor in Rajasthan comes down to trust, schedule and workmanship. Mahadev Weld is a steel fabrication company with more than 15 years in the field, and clients mention three things most often: work finished on time, clean welds and a crew that stays safe on site.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem'
          }}>
            {/* H3: In-House Crew for Cutting, Welding and Erection */}
            <div style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '2rem',
              boxShadow: '0 4px 16px rgba(15,23,42,0.04)'
            }}>
              <div style={{
                width: '42px', height: '42px',
                borderRadius: '9px',
                backgroundColor: '#fff7ed',
                border: '1px solid #fed7aa',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <ShieldCheck size={22} color="#ea580c" />
              </div>
              <h3 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.3rem',
                fontWeight: 700,
                color: '#0f172a',
                marginBottom: '0.85rem'
              }}>
                In-House Crew for Cutting, Welding and Erection
              </h3>
              <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.7 }}>
                Our crews are fully in-house, so cutting, welding and erection are handled by one team that knows the project from drawing to installation. This keeps communication simple and schedules realistic.
              </p>
            </div>

            {/* H3: Generator Vans for Work at Remote Sites */}
            <div style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '2rem',
              boxShadow: '0 4px 16px rgba(15,23,42,0.04)'
            }}>
              <div style={{
                width: '42px', height: '42px',
                borderRadius: '9px',
                backgroundColor: '#eff6ff',
                border: '1px solid #bfdbfe',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <Truck size={22} color="#0284c7" />
              </div>
              <h3 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.3rem',
                fontWeight: 700,
                color: '#0f172a',
                marginBottom: '0.85rem'
              }}>
                Generator Vans for Work at Remote Sites
              </h3>
              <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.7 }}>
                Our 60 kVA generator vans give us our own power wherever the job is. Along with hydraulic shears, 50-ton crane slings and rigging gear, CNC benders and welding machines, we rarely depend on borrowed equipment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
         8. AREAS WE SERVE AROUND PALI AND WESTERN RAJASTHAN
         ============================================================ */}
      <section style={{ padding: '4.5rem 0', backgroundColor: '#ffffff' }}>
        <div className="container">
          <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
            <span className="section-pill" style={{ marginBottom: '0.75rem' }}>
              <MapPin size={13} />
              Regional Presence
            </span>
            {/* H2 Tag */}
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.6rem, 3vw, 2.3rem)',
              fontWeight: 800,
              color: '#0f172a',
              lineHeight: 1.2,
              marginBottom: '1rem'
            }}>
              Areas We Serve Around Pali and Western Rajasthan
            </h2>
            {/* Intro Prose */}
            <p style={{ fontSize: '1rem', color: '#475569', lineHeight: 1.75 }}>
              Our workshop is close to Pali and Falna, so local crews reach most industrial areas in about 30 minutes. For larger jobs we travel along the main highway corridors. As a fabrication and demolition contractor in Rajasthan, we regularly work in these areas:
            </p>
          </div>

          {/* Table */}
          <div style={{
            borderRadius: '12px',
            overflow: 'hidden',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 16px rgba(15,23,42,0.04)'
          }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              textAlign: 'left',
              fontSize: '0.96rem'
            }}>
              <thead>
                <tr style={{ backgroundColor: '#0f172a', color: '#ffffff' }}>
                  <th style={{ padding: '1rem 1.5rem', fontFamily: 'var(--font-heading)', fontWeight: 700, width: '35%' }}>
                    Area
                  </th>
                  <th style={{ padding: '1rem 1.5rem', fontFamily: 'var(--font-heading)', fontWeight: 700 }}>
                    What we usually do there
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  { area: 'Pali and Falna', task: 'Workshop base, factory sheds, industrial fabrication' },
                  { area: 'Bali and Sumerpur', task: 'Warehouse sheds and agricultural steel' },
                  { area: 'Jodhpur', task: 'Commercial domes and steel structures' },
                  { area: 'Udaipur and Rajsamand', task: 'Processing plants and crane gantry erection' },
                  { area: 'Sirohi and Abu Road', task: 'Highway expansion and bridge steelwork' }
                ].map((row, idx) => (
                  <tr
                    key={idx}
                    style={{
                      backgroundColor: idx % 2 === 0 ? '#ffffff' : '#f8fafc',
                      borderBottom: '1px solid #e2e8f0'
                    }}
                  >
                    <td style={{ padding: '1rem 1.5rem', fontWeight: 700, color: '#0f172a' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                        <MapPin size={15} color="#ea580c" />
                        {row.area}
                      </span>
                    </td>
                    <td style={{ padding: '1rem 1.5rem', color: '#475569' }}>
                      {row.task}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ============================================================
         9. RECENT FABRICATION PROJECTS
         ============================================================ */}
      <section style={{ padding: '4.5rem 0', backgroundColor: '#f8fafc', borderTop: '1px solid #f1f5f9', borderBottom: '1px solid #f1f5f9' }}>
        <div className="container">
          <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
            <span className="section-pill" style={{ marginBottom: '0.75rem' }}>
              <Building2 size={13} />
              Demonstrated Work
            </span>
            {/* H2 Tag */}
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.6rem, 3vw, 2.3rem)',
              fontWeight: 800,
              color: '#0f172a',
              lineHeight: 1.2,
              marginBottom: '1rem'
            }}>
              Recent Fabrication Projects
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem'
          }}>
            {/* Project 1 */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '14px',
              overflow: 'hidden',
              border: '1px solid #e2e8f0',
              boxShadow: '0 8px 24px rgba(15,23,42,0.06)',
              display: 'flex',
              flexDirection: 'column'
            }}>
              <div style={{ height: '230px', position: 'relative' }}>
                <img
                  src="/images/structural_shed.jpg"
                  alt="45-Metre Pillar-Free Industrial Shed Fabrication, Falna"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <div style={{
                  position: 'absolute', top: '1rem', left: '1rem',
                  backgroundColor: '#0f172a', color: '#ffffff',
                  fontSize: '0.75rem', fontWeight: 700, padding: '0.3rem 0.75rem', borderRadius: '6px'
                }}>
                  Falna, Pali District
                </div>
              </div>
              <div style={{ padding: '1.75rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    color: '#0f172a',
                    marginBottom: '0.85rem',
                    lineHeight: 1.3
                  }}>
                    45-Metre Pillar-Free Industrial Shed Fabrication, Falna
                  </h3>
                  <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.7 }}>
                    A storage shed with a 45-metre pillar-free span, built with heavy lattice trusses, an anti-corrosive primer and a frame designed for high wind resistance.
                  </p>
                </div>
                <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #f1f5f9', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span className="tech-badge tech-badge-flame">45m Clear Span</span>
                  <span className="tech-badge tech-badge-slate">Heavy Lattice Trusses</span>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '14px',
              overflow: 'hidden',
              border: '1px solid #e2e8f0',
              boxShadow: '0 8px 24px rgba(15,23,42,0.06)',
              display: 'flex',
              flexDirection: 'column'
            }}>
              <div style={{ height: '230px', position: 'relative' }}>
                <img
                  src="/images/dome_fabrication.jpg"
                  alt="18-Metre Geodesic Steel Dome, Jodhpur"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <div style={{
                  position: 'absolute', top: '1rem', left: '1rem',
                  backgroundColor: '#0f172a', color: '#ffffff',
                  fontSize: '0.75rem', fontWeight: 700, padding: '0.3rem 0.75rem', borderRadius: '6px'
                }}>
                  Jodhpur
                </div>
              </div>
              <div style={{ padding: '1.75rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    color: '#0f172a',
                    marginBottom: '0.85rem',
                    lineHeight: 1.3
                  }}>
                    18-Metre Geodesic Steel Dome, Jodhpur
                  </h3>
                  <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.7 }}>
                    An 18-metre geodesic dome for a commercial complex, made from CNC-bent sections joined with careful pipe jointing.
                  </p>
                </div>
                <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #f1f5f9', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span className="tech-badge tech-badge-flame">18m Geodesic Frame</span>
                  <span className="tech-badge tech-badge-slate">CNC-Bent Sections</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
         10. FREQUENTLY ASKED QUESTIONS
         ============================================================ */}
      <section style={{ padding: '4.5rem 0', backgroundColor: '#ffffff' }}>
        <div className="container">
          <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
            <span className="section-pill" style={{ marginBottom: '0.75rem' }}>
              <CheckCircle2 size={13} />
              Clear Answers
            </span>
            {/* H2 Tag */}
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.6rem, 3vw, 2.3rem)',
              fontWeight: 800,
              color: '#0f172a',
              lineHeight: 1.2,
              marginBottom: '1rem'
            }}>
              Frequently Asked Questions
            </h2>
          </div>

          <div style={{
            maxWidth: '900px',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            {faqItems.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: isOpen ? '#ffffff' : '#f8fafc',
                    border: isOpen ? '1px solid #ea580c' : '1px solid #e2e8f0',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    transition: 'all 0.2s ease',
                    boxShadow: isOpen ? '0 4px 16px rgba(234,88,12,0.08)' : 'none'
                  }}
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    style={{
                      width: '100%',
                      padding: '1.25rem 1.5rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                      gap: '1rem'
                    }}
                  >
                    {/* H3 Tag for each FAQ Question */}
                    <h3 style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.08rem',
                      fontWeight: 700,
                      color: isOpen ? '#ea580c' : '#0f172a',
                      margin: 0,
                      lineHeight: 1.4
                    }}>
                      {item.q}
                    </h3>
                    <ChevronDown
                      size={18}
                      color={isOpen ? '#ea580c' : '#64748b'}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                        flexShrink: 0
                      }}
                    />
                  </button>

                  {isOpen && (
                    <div style={{
                      padding: '0 1.5rem 1.25rem 1.5rem',
                      fontSize: '0.96rem',
                      color: '#475569',
                      lineHeight: 1.7,
                      borderTop: '1px solid #f8fafc'
                    }}>
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
         11. REQUEST A QUOTE (FINAL CTA)
         ============================================================ */}
      <section style={{
        backgroundColor: '#0f172a',
        color: '#ffffff',
        padding: '5rem 0',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '-40%',
          right: '-10%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(234,88,12,0.15) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none'
        }} />

        <div className="container" style={{ position: 'relative' }}>
          <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: 'rgba(234,88,12,0.15)',
              border: '1px solid rgba(234,88,12,0.35)',
              borderRadius: '50px',
              padding: '0.35rem 0.9rem',
              fontSize: '0.8rem',
              fontWeight: 700,
              color: '#fb923c',
              marginBottom: '1.25rem',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              <Zap size={14} />
              <span>Get Your Estimate</span>
            </div>

            {/* H2 Tag */}
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.7rem)',
              fontWeight: 800,
              color: '#ffffff',
              lineHeight: 1.2,
              marginBottom: '1.25rem'
            }}>
              Request a Quote for Your Fabrication or Demolition Project
            </h2>

            {/* Prose */}
            <p style={{
              fontSize: '1.05rem',
              color: '#94a3b8',
              lineHeight: 1.75,
              marginBottom: '2.25rem'
            }}>
              Planning a shed, dome, welding job or demolition? Mahadev Weld is a fabrication and demolition contractor in Rajasthan that will inspect your site, review your drawings and give you an accurate estimate. If you are comparing demolition contractors, ask us for a site visit first and judge the plan yourself.
            </p>

            {/* Action Buttons */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
              <button
                onClick={openQuote}
                className="btn-primary"
                style={{ padding: '0.85rem 1.8rem', fontSize: '1.02rem' }}
              >
                <Zap size={18} />
                <span>Request a Detailed Quote</span>
              </button>
              <a
                href={`tel:${COMPANY_INFO.contact.phonePrimary}`}
                className="btn-outline"
                style={{
                  padding: '0.85rem 1.6rem',
                  fontSize: '1.02rem',
                  color: '#ffffff',
                  borderColor: '#334155'
                }}
              >
                <Phone size={18} color="#ea580c" />
                <span>Call {COMPANY_INFO.contact.phonePrimary}</span>
              </a>
            </div>

            {/* Contact Details Card */}
            <div style={{
              backgroundColor: '#1e293b',
              border: '1px solid #334155',
              borderRadius: '12px',
              padding: '1.25rem 1.5rem',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1.5rem',
              fontSize: '0.88rem',
              color: '#94a3b8'
            }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <MapPin size={15} color="#ea580c" />
                <span>Workshop: Bali–Falna Road, Khudala, Pali 306116</span>
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Phone size={15} color="#38bdf8" />
                <span>Secondary: {COMPANY_INFO.contact.phoneSecondary}</span>
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <ShieldCheck size={15} color="#22c35e" />
                <span>Free On-Site Inspection & Drawings Review</span>
              </span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
