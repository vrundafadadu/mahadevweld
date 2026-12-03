'use client';

import React, { useState, useEffect } from 'react';
import { SERVICES_LIST, COMPANY_INFO } from '../../data/companyData';
import { useModal } from '../../context/ModalContext';
import {
  Flame, CheckCircle2, ArrowRight, Wrench, Warehouse, Compass,
  Factory, ShieldAlert, Sparkles, Truck, Zap, ChevronDown,
  MapPin, ShieldCheck, Hammer, Layers, Phone, HelpCircle, CheckSquare
} from 'lucide-react';

function getIcon(name, size = 18) {
  const color = '#ea580c';
  switch (name) {
    case 'Flame':       return <Flame size={size} color={color} />;
    case 'Warehouse':   return <Warehouse size={size} color={color} />;
    case 'Compass':     return <Compass size={size} color={color} />;
    case 'Wrench':      return <Wrench size={size} color={color} />;
    case 'Factory':     return <Factory size={size} color={color} />;
    case 'ShieldAlert': return <ShieldAlert size={size} color={color} />;
    case 'Sparkles':    return <Sparkles size={size} color={color} />;
    case 'Truck':       return <Truck size={size} color={color} />;
    default:            return <Flame size={size} color={color} />;
  }
}

const DEMOLITION_FAQS = [
  {
    q: 'What kinds of structures do you take down?',
    a: 'We take up factory buildings, industrial and PEB sheds, plant structures and old buildings. Send us a few photos and a line about the structure. If a job needs a different specialist, we will tell you so plainly instead of taking it on.'
  },
  {
    q: 'Do you clear the debris after demolition?',
    a: 'Yes. Demolition debris removal is part of the job, and the site is handed over cleared. We agree on how the debris and the steel will be handled before work begins.'
  },
  {
    q: 'Who keeps the steel after dismantling?',
    a: 'That is decided up front and written in the quote. Usable members can be reused, and the rest can be sold as scrap, whichever suits you.'
  },
  {
    q: 'Is a site visit needed before you quote?',
    a: 'Yes, and the inspection is free. Demolition work cannot be priced properly from a phone call, because the quote depends on what is actually standing on the site.'
  },
  {
    q: 'How long does a demolition job take?',
    a: 'It depends on the size of the structure, access to the site and the method needed. A controlled demolition near a working building moves slower than clearing an empty plot. After the visit, we give you a realistic schedule.'
  },
  {
    q: 'Do you work outside Pali?',
    a: 'Yes. We work across Pali, Falna, Jodhpur, Udaipur, Rajsamand, Sirohi and Abu Road, and take bigger projects in neighbouring states too.'
  }
];

const SHED_FAQS = [
  {
    q: 'What is the difference between a structural shed and a PEB shed?',
    a: 'A structural shed is designed and fabricated to your own drawings and loads. A PEB shed follows a pre-engineered system. We build both, and the right choice depends on your span, crane load and budget.'
  },
  {
    q: 'How wide can a pillar-free shed be?',
    a: 'We have fabricated a 45-metre clear span. The practical limit depends on the roof and the loads it has to carry, so share your requirement and we will tell you what is possible.'
  },
  {
    q: 'What do you need from me to start shed fabrication work?',
    a: 'Your drawings, or a rough size and the use of the shed. We also need to know the crane load, if any, the roofing type and where the site is.'
  },
  {
    q: 'Do you also erect the shed at my site?',
    a: 'Yes. Our crew handles erection with full safety rigging, and our generator vans give us power at remote sites.'
  },
  {
    q: 'Which steel sections do you use for sheds?',
    a: 'We fabricate from good quality structural sections, including Tata Steel sections. The size and grade depend on the span, the roof load and the wind conditions at your site.'
  },
  {
    q: 'Can I add a crane or extend the shed later?',
    a: 'It is much easier if we know at the design stage. Crane load changes the columns and foundations, and a future extension needs the frame to be planned for it. Tell us what you may add later, and we will design for it now.'
  }
];

const DOME_FAQS = [
  {
    q: 'Can a steel frame be used for a temple dome?',
    a: 'Yes. Temple roofs are among the domes we make. The steel frame carries the load, and the outer finish is decided together with the temple trust or architect.'
  },
  {
    q: 'Why does the accuracy of the curve matter so much?',
    a: 'A dome only works as a whole. If one member is bent slightly wrong, the neighbouring members have to be forced to fit, and that adds stress to the joints. CNC bending keeps every curve the same.'
  },
  {
    q: 'Can you make the structure the dome sits on as well?',
    a: 'Yes. We also do structural steel fabrication, so the supporting columns and ring can be made to match the dome.'
  },
  {
    q: 'Why is a geodesic frame good in strong wind?',
    a: 'The triangles make the frame stiff, and the rounded shape gives wind no flat face to push on. It still has to be designed for the wind at your site, which is why we ask about it.'
  },
  {
    q: 'Can you make a small dome, like a skylight?',
    a: 'Yes. We make architectural skylights as well as large domes. The frame is simply scaled to the opening.'
  }
];

const WELDING_FAQS = [
  {
    q: 'Can you weld thick plates?',
    a: 'Yes. We bevel thick plates first, so the weld reaches the full depth of the joint, and our torches cut plate up to 100 mm thick. Tell us the thickness and the load, and we will plan the joint.'
  },
  {
    q: 'Which is stronger, a MIG weld or a TIG weld?',
    a: 'Neither is simply stronger. Strength comes from choosing the right process, preparing the joint well and having a skilled welder. We pick the process by material and thickness.'
  },
  {
    q: 'Which materials can you weld?',
    a: 'Mostly structural steel, plate and pipe, including high-tensile steel. Tell us the grade, and we will confirm the right process before we start.'
  },
  {
    q: 'Do you take welding job work to my drawings?',
    a: 'Yes. Send the drawing or a sample piece, with the quantity and the material, and we will tell you how we would make it.'
  },
  {
    q: 'Can your welders come for an emergency repair?',
    a: 'Yes. Emergency repairs are part of our work at site, and highway emergencies are covered 24 hours a day.'
  }
];

const INDUSTRIAL_FAQS = [
  {
    q: 'Do you fabricate to our drawings?',
    a: 'Yes. Industrial work is made to your drawings. If a dimension or a load looks unclear, we check it with you before any steel is cut.'
  },
  {
    q: 'Which plate thickness and sections can you handle?',
    a: 'Our torches cut steel plate up to 100 mm thick, and we fabricate from good quality sections, including Tata Steel sections. Tell us what the drawing calls for, and we will confirm.'
  },
  {
    q: 'Which kinds of plants do you work for?',
    a: 'We make steel for plants, mills, processing units and warehouses, including stone processing units and storage yards.'
  },
  {
    q: 'Do you make handrails and staircases along with platforms?',
    a: 'Yes. Walkways, catwalks, handrails and staircase towers are part of our industrial work, and we can make them together so they match.'
  },
  {
    q: 'Is the steel checked before it leaves the workshop?',
    a: 'We watch alignment closely in the workshop, so frames and racks fit properly when they reach your site.'
  }
];

const CUSTOM_STEEL_FAQS = [
  {
    q: 'Can you make something from a photo or a sketch?',
    a: 'Yes. Bring a drawing, a sketch or a photo, and we will tell you how it can be made in steel and what is practical for your space.'
  },
  {
    q: 'How strong should a grill or a gate be?',
    a: 'It depends on where it will be used. A decorative window grill and a factory gate need very different strength. Tell us the place and what it has to resist, and we will suggest the right thickness.'
  },
  {
    q: 'Is a spiral staircase suitable for a small space?',
    a: 'Yes, that is its main advantage. It needs less floor area than a straight flight, though it is steeper, so it suits light, everyday use best.'
  },
  {
    q: 'How do you protect steel from rust?',
    a: 'We apply an anti-corrosive primer, and you can choose the paint finish on top. For outdoor gates and railings, this coating matters as much as the steel itself.'
  },
  {
    q: 'Do you also install the work at our site?',
    a: 'Yes. We handle installation at your location, so the finished piece is fitted there.'
  }
];

const ON_SITE_FAQS = [
  {
    q: 'What should we arrange before your crew arrives?',
    a: 'Clear access to the site, space to place the steel and the lifting equipment, and the drawings if you have them. Tell us if a crane is needed, so it can be planned before the day.'
  },
  {
    q: 'Do we need to provide power or welding machines?',
    a: 'No. Our generator vans carry the welding machines and their own power, and we bring the slings and rigging gear for lifting.'
  },
  {
    q: 'Is there a fire risk when you weld inside our plant?',
    a: 'Hot work always carries one, which is why we use hot-work permits and a fire-watch person on every job. We also agree the safe areas and the timing with your team first.'
  },
  {
    q: 'Do you fabricate the steel before bringing it to site?',
    a: 'Yes. Most of the fabrication is done at our workshop in Khudala, and what remains, such as final fitting and welding, is done on site.'
  },
  {
    q: 'What kinds of repairs do you do on site?',
    a: 'Welding repairs on steel structures and fabricated assemblies, including emergency repairs. Tell us what has failed, and we will send the crew with the right equipment.'
  }
];

const RAJASTHAN_CITIES = [
  'Pali', 'Falna', 'Bali', 'Sumerpur',
  'Jodhpur', 'Udaipur', 'Rajsamand', 'Sirohi', 'Abu Road'
];

function SectionEyebrow({ icon, text }) {
  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.45rem',
      color: '#ea580c',
      fontSize: '0.78rem',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '1.2px',
      marginBottom: '0.4rem'
    }}>
      {icon}
      <span>{text}</span>
    </div>
  );
}

function ServiceHeroBanner({ image, badge, title }) {
  return (
    <div style={{ position: 'relative', height: '320px', overflow: 'hidden' }}>
      <img
        src={image}
        alt={title}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(180deg, transparent 30%, rgba(15,23,42,0.9) 100%)'
      }} />
      <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', right: '1.5rem' }}>
        <span style={{
          display: 'inline-block',
          backgroundColor: '#ea580c',
          color: '#ffffff',
          padding: '0.25rem 0.75rem',
          borderRadius: '4px',
          fontSize: '0.75rem',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '0.5rem'
        }}>
          {badge}
        </span>
        <h2 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(1.5rem, 3.2vw, 2.2rem)',
          color: '#ffffff',
          fontWeight: 800,
          lineHeight: 1.2
        }}>
          {title}
        </h2>
      </div>
    </div>
  );
}

function ServiceFaqAccordion({ faqs, openFaq, setOpenFaq }) {
  return (
    <div style={{ marginBottom: '2.75rem' }}>
      <SectionEyebrow icon={<HelpCircle size={14} />} text="Common Inquiries" />
      <h3 style={{
        fontFamily: 'var(--font-heading)',
        fontSize: '1.5rem',
        fontWeight: 800,
        color: '#0f172a',
        marginBottom: '1.25rem'
      }}>
        Frequently Asked Questions
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {faqs.map((faq, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div
              key={idx}
              style={{
                backgroundColor: isOpen ? '#ffffff' : '#f8fafc',
                border: isOpen ? '1px solid #ea580c' : '1px solid #e2e8f0',
                borderRadius: '8px',
                overflow: 'hidden',
                transition: 'all 0.2s ease',
                boxShadow: isOpen ? '0 4px 14px rgba(234,88,12,0.06)' : 'none'
              }}
            >
              <button
                onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
                style={{
                  width: '100%',
                  padding: '1.1rem 1.25rem',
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
                <span style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.02rem',
                  fontWeight: 700,
                  color: isOpen ? '#ea580c' : '#0f172a',
                  lineHeight: 1.35
                }}>
                  {faq.q}
                </span>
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
                  padding: '0 1.25rem 1.1rem 1.25rem',
                  fontSize: '0.94rem',
                  color: '#475569',
                  lineHeight: 1.7,
                  borderTop: '1px solid #f1f5f9'
                }}>
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ServiceCtaBox({ title, description, buttonLabel, onQuote }) {
  return (
    <div style={{
      backgroundColor: '#0f172a',
      color: '#ffffff',
      borderRadius: '12px',
      padding: '2rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute', top: '-30%', right: '-10%',
        width: '260px', height: '260px',
        background: 'radial-gradient(circle, rgba(234,88,12,0.2) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none'
      }} />
      <div style={{ position: 'relative' }}>
        <span style={{
          display: 'inline-block',
          backgroundColor: 'rgba(234,88,12,0.2)',
          color: '#fb923c',
          padding: '0.2rem 0.6rem',
          borderRadius: '4px',
          fontSize: '0.75rem',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '0.75rem'
        }}>
          Free Inspection & Quote
        </span>
        <h3 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(1.35rem, 2.5vw, 1.8rem)',
          color: '#ffffff',
          fontWeight: 800,
          marginBottom: '0.85rem'
        }}>
          {title}
        </h3>
        <p style={{
          color: '#94a3b8',
          fontSize: '0.96rem',
          lineHeight: 1.75,
          marginBottom: '1.5rem',
          maxWidth: '680px'
        }}>
          {description}
        </p>

        <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
          <button
            onClick={onQuote}
            className="btn-primary"
            style={{ padding: '0.75rem 1.5rem', fontSize: '0.96rem' }}
          >
            <Zap size={16} />
            <span>{buttonLabel}</span>
            <ArrowRight size={16} />
          </button>
          <a
            href={`tel:${COMPANY_INFO.contact.phonePrimary}`}
            className="btn-outline"
            style={{
              padding: '0.75rem 1.4rem',
              fontSize: '0.96rem',
              color: '#ffffff',
              borderColor: '#334155'
            }}
          >
            <Phone size={16} color="#ea580c" />
            <span>Call {COMPANY_INFO.contact.phonePrimary}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

function CityChips() {
  return (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      {RAJASTHAN_CITIES.map((city) => (
        <span
          key={city}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            backgroundColor: '#ffffff',
            border: '1px solid #cbd5e1',
            borderRadius: '6px',
            padding: '0.4rem 0.8rem',
            fontSize: '0.85rem',
            color: '#334155',
            fontWeight: 600
          }}
        >
          <MapPin size={13} color="#ea580c" />
          {city}
        </span>
      ))}
    </div>
  );
}

export default function ServicesPage() {
  const [selectedTab, setSelectedTab] = useState(SERVICES_LIST[0].id);
  const [openFaq, setOpenFaq] = useState(0);
  const { openQuote } = useModal();

  const handleSelectTab = (id) => {
    setSelectedTab(id);
    setOpenFaq(0);
  };

  useEffect(() => {
    const syncFromHash = () => {
      if (typeof window !== 'undefined' && window.location.hash) {
        const hash = window.location.hash.replace('#', '');
        if (SERVICES_LIST.some(s => s.id === hash)) {
          setSelectedTab(hash);
          setOpenFaq(0);
        }
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      if (selectedTab === 'on-site-fabrication-installation') {
        document.title = 'On Site Fabrication & Installation in Rajasthan | Mahadev Weld';
      } else if (selectedTab === 'customized-steel-structures') {
        document.title = 'Custom Steel Structures | MS Grill, Gates, Staircases';
      } else if (selectedTab === 'industrial-fabrication-work') {
        document.title = 'Industrial Fabrication Work in Rajasthan | Mahadev Weld';
      } else if (selectedTab === 'welding-metal-fabrication') {
        document.title = 'Welding and Fabrication Services in Pali | Mahadev Weld';
      } else if (selectedTab === 'dome-fabrication') {
        document.title = 'Dome Fabrication in Rajasthan | Steel Geodesic Domes';
      } else if (selectedTab === 'structural-shed-fabrication') {
        document.title = 'Shed Fabrication Work in Rajasthan | Structural Sheds';
      } else if (selectedTab === 'demolition-work') {
        document.title = 'Demolition Work in Rajasthan | Industrial & Old Building';
      } else {
        const svc = SERVICES_LIST.find(s => s.id === selectedTab);
        if (svc) document.title = `${svc.title} | Mahadev Weld`;
      }
    }
  }, [selectedTab]);

  const activeService = SERVICES_LIST.find(s => s.id === selectedTab) || SERVICES_LIST[0];

  return (
    <div style={{ backgroundColor: '#f8fafc', color: '#0f172a', paddingBottom: '4rem' }}>

      {/* ── BANNER ── */}
      <section style={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        padding: '3.5rem 0 2.5rem',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="container" style={{ position: 'relative' }}>
          <span className="section-pill" style={{ marginBottom: '0.85rem' }}>
            <Wrench size={13} />
            Comprehensive Capabilities
          </span>
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2rem, 4.5vw, 3.2rem)',
            fontWeight: 800,
            color: '#0f172a',
            marginBottom: '0.85rem',
            lineHeight: 1.08
          }}>
            Our Professional <span style={{ color: '#ea580c' }}>Services</span>
          </h1>
          <p style={{ color: '#64748b', fontSize: '1rem', maxWidth: '640px', margin: '0 auto', lineHeight: '1.65' }}>
            Specializing in demolition work, structural sheds, steel domes, welding, industrial fabrication, custom steel structures, and on-site installation in Rajasthan.
          </p>
        </div>
      </section>

      {/* ── SERVICE SELECTOR + DETAIL ── */}
      <section style={{ padding: '3.5rem 0' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '260px 1fr',
            gap: '1.75rem',
            alignItems: 'start'
          }} className="services-grid">

            {/* Sidebar */}
            <div style={{ position: 'sticky', top: '110px', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: 700, marginBottom: '0.6rem', paddingLeft: '0.4rem' }}>
                Select Service
              </div>
              {SERVICES_LIST.map(s => {
                const isActive = s.id === selectedTab;
                return (
                  <button
                    key={s.id}
                    onClick={() => handleSelectTab(s.id)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '0.65rem',
                      background: isActive ? '#fff7ed' : 'transparent',
                      border: isActive ? '1px solid #fed7aa' : '1px solid transparent',
                      color: isActive ? '#ea580c' : '#475569',
                      padding: '0.7rem 0.9rem',
                      borderRadius: '8px',
                      fontFamily: 'var(--font-heading)',
                      fontSize: '0.95rem',
                      fontWeight: isActive ? 700 : 600,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      textAlign: 'left',
                      transition: 'all 0.2s ease',
                      position: 'relative'
                    }}
                    onMouseEnter={e => { if (!isActive) { e.currentTarget.style.color = '#0f172a'; e.currentTarget.style.background = '#f8fafc'; } }}
                    onMouseLeave={e => { if (!isActive) { e.currentTarget.style.color = '#475569'; e.currentTarget.style.background = 'transparent'; } }}
                  >
                    {isActive && (
                      <span style={{
                        position: 'absolute', left: 0, top: '15%', bottom: '15%',
                        width: '3px',
                        background: 'linear-gradient(180deg, #ea580c, #d97706)',
                        borderRadius: '2px'
                      }} />
                    )}
                    <span style={{
                      width: '28px', height: '28px',
                      borderRadius: '6px',
                      background: isActive ? '#fff7ed' : '#f1f5f9',
                      border: `1px solid ${isActive ? '#fed7aa' : '#e2e8f0'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      {getIcon(s.icon, 14)}
                    </span>
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', fontSize: '0.9rem' }}>{s.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Detail card */}
            <div key={activeService.id} style={{ animation: 'fadeIn 0.25s ease' }}>

              {/* SPECIALIZED VIEW: DEMOLITION WORK */}
              {activeService.id === 'demolition-work' ? (
                <div style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 16px rgba(15,23,42,0.06)'
                }}>
                  <ServiceHeroBanner
                    image="/images/demolition_work.jpg"
                    badge="Demolition Services in Rajasthan"
                    title="Demolition Work in Rajasthan: Industrial, Factory & Old Building Demolition"
                  />

                  <div style={{ padding: '2rem 2rem 2.5rem 2rem' }}>
                    <div style={{
                      fontSize: '1.02rem',
                      color: '#334155',
                      lineHeight: 1.8,
                      marginBottom: '2.5rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem'
                    }}>
                      <p>
                        Demolition work looks simple from the road: knock it down, haul it away. On an actual site it rarely is. Old factory sheds hang on rusted bolts, plants still have machinery fixed to the floor, and a building beside a working road leaves very little room for mistakes.
                      </p>
                      <p>
                        Mahadev Weld provides demolition services in Rajasthan from our own workshop at Khudala in Pali district. We have done heavy steel work for over 15 years, so we know how a structure holds itself up. That is what tells us where to cut first, and what to leave standing until last.
                      </p>
                    </div>

                    {/* SECTION: Our Demolition Services */}
                    <div style={{ marginBottom: '2.75rem' }}>
                      <SectionEyebrow icon={<Hammer size={14} />} text="Scope of Work" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.5rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.4rem'
                      }}>
                        Our Demolition Services
                      </h3>
                      <p style={{ color: '#64748b', fontSize: '0.95rem', marginBottom: '1.25rem' }}>
                        These are the kinds of demolition work we take up.
                      </p>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
                        {[
                          {
                            title: 'Industrial Demolition Services',
                            color: '#ea580c',
                            body: 'Our industrial demolition services cover old plants, processing units, storage sheds and workshops that are no longer in use. We bring the structure down, clear out heavy equipment and leave the plot ready for the next stage. The same crew also handles plant demolition services where machinery needs to be cut loose before the building itself can go.'
                          },
                          {
                            title: 'Factory Demolition Services',
                            color: '#0284c7',
                            body: 'A factory usually means a steel frame, roof sheeting, a crane gantry and machine foundations all in one place. For factory demolition services we work in stages: roof and cladding first, then purlins and trusses, then columns. Nothing comes down in an order we did not plan.'
                          },
                          {
                            title: 'Building Demolition Services and Old Building Demolition',
                            color: '#d97706',
                            body: 'Before any old building demolition, we check what is carrying what, and what is shared with the structure next door. Building demolition services in a tight space are done in sections, with the load supported at every step, so the job does not turn into a risk for the neighbours.'
                          },
                          {
                            title: 'Controlled Demolition Services',
                            color: '#16a34a',
                            body: 'Controlled demolition services mean the structure comes down in the sequence we choose, not the one gravity picks. We use this approach wherever there is a working building, a road or live equipment close by.'
                          }
                        ].map((card, idx) => (
                          <div key={idx} style={{
                            backgroundColor: '#f8fafc',
                            border: '1px solid #e2e8f0',
                            borderRadius: '10px',
                            padding: '1.5rem',
                            borderLeft: `4px solid ${card.color}`
                          }}>
                            <h4 style={{
                              fontFamily: 'var(--font-heading)',
                              fontSize: '1.15rem',
                              fontWeight: 700,
                              color: '#0f172a',
                              marginBottom: '0.65rem'
                            }}>
                              {card.title}
                            </h4>
                            <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.65 }}>
                              {card.body}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* SECTION: Steel Structure Dismantling Contractor */}
                    <div style={{
                      backgroundColor: '#fff7ed',
                      border: '1px solid #fed7aa',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<Layers size={14} />} text="Specialized Expertise" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.85rem'
                      }}>
                        Steel Structure Dismantling Contractor
                      </h3>
                      <div style={{
                        color: '#475569',
                        fontSize: '0.96rem',
                        lineHeight: 1.75,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem'
                      }}>
                        <p>
                          Steel is where we are strongest. As a steel structure dismantling contractor, we take down old PEB sheds, industrial sheds, trusses, columns and plant structures.
                        </p>
                        <p>
                          We build these same structures in our workshop, so we know where the bolted joints are, where the welds are, and which members carry the real load. That saves time on site and keeps the crew safe. PEB shed dismantling and industrial shed dismantling are the usual jobs when a factory is being replaced, shifted or simply cleared.
                        </p>
                        <p>
                          Members are cut into lengths that can be handled, lowered under control and stacked. If the steel can be reused or sold as scrap, we can agree that with you before work starts.
                        </p>
                      </div>
                    </div>

                    {/* SECTION: How We Carry Out Demolition Work */}
                    <div style={{ marginBottom: '2.75rem' }}>
                      <SectionEyebrow icon={<ShieldCheck size={14} />} text="Step-By-Step Process" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.5rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.4rem'
                      }}>
                        How We Carry Out Demolition Work
                      </h3>
                      <p style={{ color: '#64748b', fontSize: '0.95rem', marginBottom: '1.25rem' }}>
                        Every site is different, but the order of work stays the same.
                      </p>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.25rem' }}>
                        {[
                          { num: '1', title: 'Site visit.', desc: 'We walk the structure, look at the drawings if there are any, and agree on exactly what is coming down.' },
                          { num: '2', title: 'Load support.', desc: 'Before the first cut, the structure is supported with 50-ton crane slings and rigging, so nothing shifts when a member is released.' },
                          { num: '3', title: 'Planned cutting.', desc: 'Our crew cuts with oxy-fuel and plasma torches, one member at a time, in a set sequence.' },
                          { num: '4', title: 'Controlled lowering.', desc: 'Each piece is lowered and moved out. Nothing is dropped.' },
                          { num: '5', title: 'Handover.', desc: 'The site is cleared and handed back, ready for the next stage.' }
                        ].map((step) => (
                          <div key={step.num} style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '1rem',
                            padding: '1rem 1.25rem',
                            backgroundColor: '#f8fafc',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px'
                          }}>
                            <div style={{
                              width: '32px', height: '32px',
                              borderRadius: '50%',
                              backgroundColor: '#0f172a',
                              color: '#ffffff',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontFamily: 'var(--font-heading)',
                              fontWeight: 700,
                              fontSize: '0.9rem',
                              flexShrink: 0
                            }}>
                              {step.num}
                            </div>
                            <div style={{ fontSize: '0.95rem', color: '#334155', lineHeight: 1.6 }}>
                              <strong style={{ color: '#0f172a' }}>{step.title}</strong> {step.desc}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div style={{
                        backgroundColor: '#f0fdf4',
                        border: '1px solid #bbf7d0',
                        borderRadius: '8px',
                        padding: '0.85rem 1.1rem',
                        fontSize: '0.9rem',
                        color: '#166534',
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}>
                        <ShieldCheck size={18} color="#16a34a" style={{ flexShrink: 0 }} />
                        <span>Hot-work permits, a fire-watch person and full fall-arrest rigging are part of every job, not an extra.</span>
                      </div>
                    </div>

                    {/* SECTION: Equipment and Crew */}
                    <div style={{
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<Wrench size={14} />} text="Machinery & Personnel" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.85rem'
                      }}>
                        Equipment and Crew
                      </h3>
                      <div style={{
                        color: '#475569',
                        fontSize: '0.96rem',
                        lineHeight: 1.75,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem'
                      }}>
                        <p>
                          We do not depend on borrowed machines. Hydraulic shears and cutters take heavy beams down quickly, torches handle thick plate, and our crane slings and rigging gear hold the structure while it is being opened up.
                        </p>
                        <p>
                          For remote sites, our 60 kVA generator vans bring their own power, so work does not stop because the nearest connection is a kilometre away. The crew is in-house: the people who plan the job on your site visit are the same people who do the cutting.
                        </p>
                      </div>
                    </div>

                    {/* SECTION: Areas We Serve in Rajasthan */}
                    <div style={{ marginBottom: '2.75rem' }}>
                      <SectionEyebrow icon={<MapPin size={14} />} text="Service Coverage" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.5rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.75rem'
                      }}>
                        Areas We Serve in Rajasthan
                      </h3>
                      <div style={{
                        color: '#475569',
                        fontSize: '0.96rem',
                        lineHeight: 1.75,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem',
                        marginBottom: '1.25rem'
                      }}>
                        <p>
                          Our workshop is on the Bali–Falna road in Khudala. If you need a demolition contractor in Pali, our crew can reach most industrial areas around Pali and Falna in about 30 minutes.
                        </p>
                        <p>
                          We also take industrial demolition services and dismantling jobs in Bali, Sumerpur, Jodhpur, Udaipur, Rajsamand, Sirohi and Abu Road, and travel further along the main highway routes for larger projects.
                        </p>
                      </div>
                      <CityChips />
                    </div>

                    {/* SECTION: What Decides the Cost of Demolition Work */}
                    <div style={{
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<Zap size={14} />} text="Pricing Clarity" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.85rem'
                      }}>
                        What Decides the Cost of Demolition Work
                      </h3>
                      <div style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.75, marginBottom: '1rem' }}>
                        <p style={{ marginBottom: '0.75rem' }}>
                          Most people ask for a demolition cost per sq ft, and it is a fair question. The honest answer is that no single rate fits every job. Two sheds of the same floor area can cost very differently to take down.
                        </p>
                        <p style={{ fontWeight: 600, color: '#0f172a' }}>
                          The things that move the price are:
                        </p>
                      </div>

                      <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem',
                        marginBottom: '1.25rem',
                        paddingLeft: '0.5rem'
                      }}>
                        {[
                          'The type of structure: light steel shed, heavy steel frame or a built-up building',
                          'Height, span and the total size of the structure',
                          'How easy it is to reach the site and move material out',
                          'Whether the steel is worth keeping or selling',
                          'How much debris has to be cleared, and how far it has to go',
                          'Safety needs, such as live equipment or buildings close by'
                        ].map((factor, idx) => (
                          <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.92rem', color: '#334155' }}>
                            <CheckCircle2 size={16} color="#ea580c" style={{ flexShrink: 0, marginTop: '3px' }} />
                            <span>{factor}</span>
                          </div>
                        ))}
                      </div>

                      <div style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #fed7aa',
                        borderRadius: '8px',
                        padding: '0.85rem 1.1rem',
                        fontSize: '0.92rem',
                        color: '#9a3412',
                        fontWeight: 600
                      }}>
                        That is why we visit first. Once we have seen the structure, we give you a written quote for the actual job.
                      </div>
                    </div>

                    <ServiceFaqAccordion faqs={DEMOLITION_FAQS} openFaq={openFaq} setOpenFaq={setOpenFaq} />

                    <ServiceCtaBox
                      title="Get Your Demolition Work Quote"
                      description="Planning demolition work in Rajasthan? Call Mahadev Weld on +91 76651 25621, or send us photos of the structure and a few lines about what needs to come down. We will visit the site, tell you what the job really needs and give you a clear quote."
                      buttonLabel="Request Demolition Quote"
                      onQuote={openQuote}
                    />
                  </div>
                </div>
              ) : activeService.id === 'structural-shed-fabrication' ? (
                /* SPECIALIZED VIEW: STRUCTURAL SHED FABRICATION */
                <div style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 16px rgba(15,23,42,0.06)'
                }}>
                  <ServiceHeroBanner
                    image="/images/structural_shed.jpg"
                    badge="Shed Fabrication Work in Rajasthan"
                    title="Shed Fabrication Work in Rajasthan: Structural Sheds for Factories and Warehouses"
                  />

                  <div style={{ padding: '2rem 2rem 2.5rem 2rem' }}>
                    {/* Introductory Prose */}
                    <div style={{
                      fontSize: '1.02rem',
                      color: '#334155',
                      lineHeight: 1.8,
                      marginBottom: '2.5rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem'
                    }}>
                      <p>
                        A shed looks like a simple thing until it has to carry a roof over a working factory for twenty years. The frame, the joints, and the way the steel is cut and fitted decide whether it can. Mahadev Weld takes up shed fabrication work from our own workshop at Khudala in Pali district, and we have been doing heavy steel work for more than 15 years.
                      </p>
                      <p>
                        We are shed fabricators who build the frame ourselves, in our own yard, and then erect it on your site. Factories, warehouses, processing units and farm storage all come to us for shed fabrication, and every shed is made to your drawings and loads, not picked from a catalogue.
                      </p>
                    </div>

                    {/* SECTION: Shed Fabrication Work We Take Up */}
                    <div style={{ marginBottom: '2.75rem' }}>
                      <SectionEyebrow icon={<Warehouse size={14} />} text="Scope of Work" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.5rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.4rem'
                      }}>
                        Shed Fabrication Work We Take Up
                      </h3>
                      <p style={{ color: '#64748b', fontSize: '0.95rem', marginBottom: '1.25rem' }}>
                        These are the kinds of sheds we build most often.
                      </p>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
                        {[
                          {
                            title: 'Factory Shed Construction',
                            color: '#ea580c',
                            body: 'Factory shed construction needs a frame that can handle crane loads, machine vibration and wide door openings. We plan the structure around what will actually happen inside the shed, not around a standard drawing.'
                          },
                          {
                            title: 'Warehouse Shed Construction',
                            color: '#0284c7',
                            body: 'Warehouse shed construction is mostly about clear floor space and clean, quick erection. We build roof sheds and storage sheds with long spans, so racks and trucks can move without a column in the way.'
                          },
                          {
                            title: 'Pillar Free Shed Fabrication',
                            color: '#d97706',
                            body: 'Pillar free shed fabrication uses heavy lattice trusses to cover a wide area without a single column in the middle. It suits godowns, stone processing units and any floor where columns would only get in the way.'
                          },
                          {
                            title: 'Roofing Shed Fabrication Work',
                            color: '#16a34a',
                            body: 'Our roofing shed fabrication work covers the roof frame, the purlins and the support for roof sheets. We confirm the roofing type early, because profile and insulation change the loads the frame has to carry.'
                          },
                          {
                            title: 'Agricultural and Storage Sheds',
                            color: '#0f172a',
                            body: 'Grain stores and farm sheds are simpler in design but they still need to stand through strong wind and summer heat. We build them with the same care as an industrial frame.'
                          }
                        ].map((card, idx) => (
                          <div key={idx} style={{
                            backgroundColor: '#f8fafc',
                            border: '1px solid #e2e8f0',
                            borderRadius: '10px',
                            padding: '1.5rem',
                            borderLeft: `4px solid ${card.color}`
                          }}>
                            <h4 style={{
                              fontFamily: 'var(--font-heading)',
                              fontSize: '1.15rem',
                              fontWeight: 700,
                              color: '#0f172a',
                              marginBottom: '0.65rem'
                            }}>
                              {card.title}
                            </h4>
                            <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.65 }}>
                              {card.body}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* SECTION: Fabrication Shed Design: What We Confirm First */}
                    <div style={{
                      backgroundColor: '#fff7ed',
                      border: '1px solid #fed7aa',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<CheckSquare size={14} />} text="Pre-Fabrication Checklist" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.65rem'
                      }}>
                        Fabrication Shed Design: What We Confirm First
                      </h3>
                      <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.75, marginBottom: '1.15rem' }}>
                        Good fabrication shed design starts with five questions, and we ask them before any steel is cut. Getting these right at the start avoids costly changes later.
                      </p>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.25rem' }}>
                        {[
                          { label: 'Span:', text: 'the clear distance between supports, and whether you need it pillar free.' },
                          { label: 'Height:', text: 'eave height and the clearance your vehicles or machines need.' },
                          { label: 'Crane load:', text: 'gantry and hoist ratings, if there will be a crane.' },
                          { label: 'Roofing type:', text: 'profiles, sheets and insulation.' },
                          { label: 'Site conditions:', text: 'wind exposure, soil and the layout of the plot.' }
                        ].map((item, idx) => (
                          <div key={idx} style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.6rem',
                            backgroundColor: '#ffffff',
                            border: '1px solid #fed7aa',
                            borderRadius: '8px',
                            padding: '0.75rem 1rem',
                            fontSize: '0.93rem',
                            color: '#334155',
                            lineHeight: 1.55
                          }}>
                            <CheckCircle2 size={16} color="#ea580c" style={{ flexShrink: 0, marginTop: '3px' }} />
                            <span><strong style={{ color: '#0f172a' }}>{item.label}</strong> {item.text}</span>
                          </div>
                        ))}
                      </div>

                      <p style={{ color: '#9a3412', fontSize: '0.94rem', fontWeight: 600, lineHeight: 1.65 }}>
                        Share your drawings or just a rough requirement, and we will suggest the most practical structure for it.
                      </p>
                    </div>

                    {/* SECTION: Structural Shed Fabrication in Our Workshop */}
                    <div style={{
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<Factory size={14} />} text="Workshop & Quality Control" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.85rem'
                      }}>
                        Structural Shed Fabrication in Our Workshop
                      </h3>
                      <div style={{
                        color: '#475569',
                        fontSize: '0.96rem',
                        lineHeight: 1.75,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem'
                      }}>
                        <p>
                          Structural shed fabrication begins in our yard, not on your site. Beams, columns, trusses, purlins and roof frames are cut, bent and welded in the workshop from good quality sections, including Tata Steel sections.
                        </p>
                        <p>
                          For steel shed fabrication, alignment is what we watch most closely. If a frame is checked and fitted in the workshop, it goes together cleanly when it reaches the site, and nobody has to force a joint or cut a member on the spot. Heavy frames get an anti-corrosive primer before they leave us.
                        </p>
                        <p>
                          When the steel is ready, our crew takes it to your site and handles the erection with full safety rigging.
                        </p>
                      </div>
                    </div>

                    {/* SECTION: A 45-Metre Pillar-Free Shed in Falna */}
                    <div style={{
                      backgroundColor: '#0f172a',
                      color: '#ffffff',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<Compass size={14} />} text="Featured Project" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#ffffff',
                        marginBottom: '0.85rem'
                      }}>
                        A 45-Metre Pillar-Free Shed in Falna
                      </h3>
                      <div style={{
                        color: '#cbd5e1',
                        fontSize: '0.96rem',
                        lineHeight: 1.75,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem'
                      }}>
                        <p>
                          One of our recent jobs was a storage shed in Falna with a clear span of 45 metres and no pillars inside. The frame uses heavy lattice trusses, carries an anti-corrosive primer, and is designed for high wind resistance.
                        </p>
                        <p>
                          A span like that leaves very little room for error in the workshop. Every truss has to match, because a small mistake in a 45-metre member shows up as a big problem on site.
                        </p>
                      </div>
                    </div>

                    {/* SECTION: Why Businesses Choose Us as Their Shed Fabricators */}
                    <div style={{ marginBottom: '2.75rem' }}>
                      <SectionEyebrow icon={<ShieldCheck size={14} />} text="Trust & Reliability" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.5rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.5rem'
                      }}>
                        Why Businesses Choose Us as Their Shed Fabricators
                      </h3>
                      <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                        Most clients mention three things: the work finishes on time, the welds are clean, and the crew stays safe on site.
                      </p>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
                        {[
                          {
                            title: 'One team, drawing to installation.',
                            body: 'Cutting, welding and erection are done by our in-house crew, so the people who plan your shed are the ones who build it.'
                          },
                          {
                            title: 'Our own power on remote sites.',
                            body: 'Our 60 kVA generator vans carry welding machines, so work does not wait for a connection.'
                          },
                          {
                            title: 'Safety is not an add-on.',
                            body: 'Fall-arrest rigging and proper lifting gear are part of every erection.'
                          },
                          {
                            title: 'We tell you what is practical.',
                            body: 'If a different span or section will serve you better, we say so before you commit.'
                          }
                        ].map((point, idx) => (
                          <div key={idx} style={{
                            backgroundColor: '#f8fafc',
                            border: '1px solid #e2e8f0',
                            borderRadius: '10px',
                            padding: '1.25rem',
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.65rem'
                          }}>
                            <CheckCircle2 size={18} color="#ea580c" style={{ flexShrink: 0, marginTop: '3px' }} />
                            <div style={{ fontSize: '0.93rem', color: '#475569', lineHeight: 1.65 }}>
                              <strong style={{ color: '#0f172a' }}>{point.title}</strong> {point.body}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* SECTION: Shed Fabrication Cost per Sq Ft */}
                    <div style={{
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<Zap size={14} />} text="Pricing Clarity" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.85rem'
                      }}>
                        Shed Fabrication Cost per Sq Ft
                      </h3>
                      <div style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.75, marginBottom: '1rem' }}>
                        <p style={{ marginBottom: '0.75rem' }}>
                          Everyone asks for the shed fabrication cost per sq ft, and we understand why. The honest answer is that no single rate fits every shed. Two sheds with the same floor area can differ a lot in price.
                        </p>
                        <p style={{ fontWeight: 700, color: '#0f172a' }}>
                          What moves the cost:
                        </p>
                      </div>

                      <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem',
                        marginBottom: '1.25rem',
                        paddingLeft: '0.5rem'
                      }}>
                        {[
                          'Span and height of the shed',
                          'Crane load and the weight of steel the frame needs',
                          'Section sizes and the amount of steel used',
                          'Roofing type and insulation',
                          'Wind and soil conditions at the site',
                          'Distance to the site and how hard it is to reach'
                        ].map((factor, idx) => (
                          <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.92rem', color: '#334155' }}>
                            <CheckCircle2 size={16} color="#ea580c" style={{ flexShrink: 0, marginTop: '3px' }} />
                            <span>{factor}</span>
                          </div>
                        ))}
                      </div>

                      <div style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #fed7aa',
                        borderRadius: '8px',
                        padding: '0.85rem 1.1rem',
                        fontSize: '0.92rem',
                        color: '#9a3412',
                        fontWeight: 600
                      }}>
                        This is why we look at your drawings and visit the site first. Once we know what the shed has to carry, we give you a clear quote for the real job.
                      </div>
                    </div>

                    {/* SECTION: Shed Fabrication in Pali and Across Rajasthan */}
                    <div style={{ marginBottom: '2.75rem' }}>
                      <SectionEyebrow icon={<MapPin size={14} />} text="Service Coverage" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.5rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.75rem'
                      }}>
                        Shed Fabrication in Pali and Across Rajasthan
                      </h3>
                      <div style={{
                        color: '#475569',
                        fontSize: '0.96rem',
                        lineHeight: 1.75,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem',
                        marginBottom: '1.25rem'
                      }}>
                        <p>
                          If you are searching for shed fabrication near me around Pali or Falna, our workshop is on the Bali–Falna road in Khudala, and our crews reach most industrial areas around Pali in about 30 minutes. For shed fabrication in Pali, you deal directly with the people who do the work.
                        </p>
                        <p>
                          As a shed fabrication contractor in Rajasthan, we also take projects in Bali, Sumerpur, Jodhpur, Udaipur, Rajsamand, Sirohi and Abu Road, and travel further along the main highway routes for larger jobs.
                        </p>
                      </div>
                      <CityChips />
                    </div>

                    <ServiceFaqAccordion faqs={SHED_FAQS} openFaq={openFaq} setOpenFaq={setOpenFaq} />

                    <ServiceCtaBox
                      title="Get a Quote for Shed Fabrication Work"
                      description="Planning shed fabrication work for a factory, warehouse or storage yard? Call Mahadev Weld on +91 76651 25621, or send us your drawings or a few lines about the shed you need. We will review it, visit the site and give you a clear quote."
                      buttonLabel="Request Shed Quote"
                      onQuote={openQuote}
                    />
                  </div>
                </div>
              ) : activeService.id === 'dome-fabrication' ? (
                /* SPECIALIZED VIEW: DOME FABRICATION */
                <div style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 16px rgba(15,23,42,0.06)'
                }}>
                  <ServiceHeroBanner
                    image="/images/dome_fabrication.jpg"
                    badge="Geodesic Dome Manufacturer in India"
                    title="Dome Fabrication in Rajasthan: Steel Geodesic and Spherical Domes"
                  />

                  <div style={{ padding: '2rem 2rem 2.5rem 2rem' }}>
                    {/* Introductory Prose */}
                    <div style={{
                      fontSize: '1.02rem',
                      color: '#334155',
                      lineHeight: 1.8,
                      marginBottom: '2.5rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem'
                    }}>
                      <p>
                        A dome is the one shape in steel work that cannot be faked. If the curve is off by even a little, the whole frame shows it. Dome fabrication needs patient measuring, careful bending and joints that sit exactly where the drawing says.
                      </p>
                      <p>
                        Mahadev Weld is a geodesic dome manufacturer in India working from its own workshop at Khudala in Pali district. We turn steel pipes and sections into dome frames for temples, commercial atriums and architectural skylights, and we build both geodesic and spherical shapes. This page explains how these domes work, how we make them, and what decides the price.
                      </p>
                    </div>

                    {/* SECTION: What Is a Geodesic Dome? */}
                    <div style={{
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<Compass size={14} />} text="Structural Principle" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.85rem'
                      }}>
                        What Is a Geodesic Dome?
                      </h3>
                      <div style={{
                        color: '#475569',
                        fontSize: '0.96rem',
                        lineHeight: 1.75,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem'
                      }}>
                        <p>
                          What is a geodesic dome? It is a spherical or part-spherical structure whose frame is made of many small triangles joined together. A triangle cannot change shape without one of its sides bending or breaking, so a frame built from triangles stays rigid and spreads any load across the whole surface.
                        </p>
                        <p>
                          That is why a well-built geodesic dome can span a wide area with light members and no column in the middle. Wind, which is the main enemy of any large roof, finds no flat face to push against.
                        </p>
                        <p>
                          The geodesic dome frame is the part we fabricate in steel. What goes over it, whether glazing, sheeting or any other finish, depends on how the dome will be used.
                        </p>
                      </div>
                    </div>

                    {/* SECTION: Geodesic Dome vs Spherical Dome */}
                    <div style={{ marginBottom: '2.75rem' }}>
                      <SectionEyebrow icon={<Layers size={14} />} text="Frame Comparison" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.5rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.85rem'
                      }}>
                        Geodesic Dome vs Spherical Dome
                      </h3>
                      <div style={{
                        color: '#475569',
                        fontSize: '0.96rem',
                        lineHeight: 1.75,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem'
                      }}>
                        <p>
                          People often ask about geodesic dome vs spherical dome, and the difference is mostly in how the frame is built.
                        </p>
                        <p>
                          A geodesic frame is a network of straight members that meet at joints and form triangles. It is a kind of space frame dome, where the load travels through the whole three-dimensional network. A spherical dome is usually built from curved members that follow the surface, so the outline is smooth and flowing.
                        </p>
                        <p>
                          Geodesic frames suit larger spans and a modern look. Spherical frames suit places where the curve itself is the design, such as a temple roof. We fabricate both, and we help you choose based on the diameter and what the dome is for.
                        </p>
                      </div>
                    </div>

                    {/* SECTION: Dome Roof Design: What We Settle First */}
                    <div style={{
                      backgroundColor: '#fff7ed',
                      border: '1px solid #fed7aa',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<CheckSquare size={14} />} text="Design Parameters" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.65rem'
                      }}>
                        Dome Roof Design: What We Settle First
                      </h3>
                      <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.75, marginBottom: '1.15rem' }}>
                        Good dome roof design begins with a few plain facts, long before any pipe is cut.
                      </p>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.25rem' }}>
                        {[
                          { label: 'Diameter:', text: 'the width at the base. Everything else follows from it.' },
                          { label: 'Height of the rise:', text: 'a taller dome sheds load differently from a shallow one.' },
                          { label: 'Use:', text: 'a temple, an atrium, a skylight or a free-standing structure each ask for something different.' },
                          { label: 'Covering:', text: 'glass, sheet or another finish adds weight and decides how the frame is divided.' },
                          { label: 'Wind:', text: 'the frame has to be designed for the wind it will actually face.' }
                        ].map((item, idx) => (
                          <div key={idx} style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.6rem',
                            backgroundColor: '#ffffff',
                            border: '1px solid #fed7aa',
                            borderRadius: '8px',
                            padding: '0.75rem 1rem',
                            fontSize: '0.93rem',
                            color: '#334155',
                            lineHeight: 1.55
                          }}>
                            <CheckCircle2 size={16} color="#ea580c" style={{ flexShrink: 0, marginTop: '3px' }} />
                            <span><strong style={{ color: '#0f172a' }}>{item.label}</strong> {item.text}</span>
                          </div>
                        ))}
                      </div>

                      <p style={{ color: '#9a3412', fontSize: '0.94rem', fontWeight: 600, lineHeight: 1.65 }}>
                        We plan each dome from your diameter and intended use, so the frame fits the building it is meant for.
                      </p>
                    </div>

                    {/* SECTION: Applications (Temple Dome & Atrium Skylights) */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                      gap: '1.25rem',
                      marginBottom: '2.75rem'
                    }}>
                      <div style={{
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '10px',
                        padding: '1.5rem',
                        borderLeft: '4px solid #ea580c'
                      }}>
                        <h3 style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.25rem',
                          fontWeight: 700,
                          color: '#0f172a',
                          marginBottom: '0.75rem'
                        }}>
                          Steel Dome for Temple: Temple Dome Design
                        </h3>
                        <div style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          <p>
                            A steel dome for temple use gives a wide, open prayer hall without pillars standing in the way of devotees. The frame carries the weight, and the outer finish is decided with the temple trust or the architect.
                          </p>
                          <p>
                            Good temple dome design is a conversation about proportion as much as strength. The height, the curve and the diameter all have to suit the building below, and the dome structure for temple projects needs to look right from the street as well as stand safely.
                          </p>
                          <p>
                            We have made geodesic and spherical steel frames that are used as temple roofs, and we fabricate them from the diameter and the look you describe.
                          </p>
                        </div>
                      </div>

                      <div style={{
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '10px',
                        padding: '1.5rem',
                        borderLeft: '4px solid #0284c7'
                      }}>
                        <h3 style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.25rem',
                          fontWeight: 700,
                          color: '#0f172a',
                          marginBottom: '0.75rem'
                        }}>
                          Atrium Dome Roof and Skylights
                        </h3>
                        <div style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          <p>
                            An atrium dome roof lets daylight into the middle of a commercial building and gives the entrance a landmark. The same idea works at a smaller scale as an architectural skylight over a staircase or a lobby.
                          </p>
                          <p>
                            Here the frame has to stay slim, because every member is visible from below. That is where accurate bending pays off: clean curves and tidy joints are part of the design, not just part of the structure.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* SECTION: How to Make a Steel Dome */}
                    <div style={{ marginBottom: '2.75rem' }}>
                      <SectionEyebrow icon={<Wrench size={14} />} text="Workshop Process" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.5rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.4rem'
                      }}>
                        How to Make a Steel Dome
                      </h3>
                      <p style={{ color: '#64748b', fontSize: '0.95rem', marginBottom: '1.25rem' }}>
                        If you wonder how to make a steel dome, here is how the work goes in our yard.
                      </p>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.25rem' }}>
                        {[
                          { num: '1', title: 'Fix the size and use.', desc: 'We confirm the diameter, the rise and what the dome will cover.' },
                          { num: '2', title: 'Cut the pipes and sections.', desc: 'Every member is cut to the length the plan calls for.' },
                          { num: '3', title: 'Bend on CNC machines.', desc: 'Sections are roll-bent on CNC hydraulic pipe and profile benders, which is what gives the curves their accuracy.' },
                          { num: '4', title: 'Join the frame.', desc: 'Members are fitted and joined with careful pipe jointing, so the geometry stays true.' },
                          { num: '5', title: 'Take it to site.', desc: 'The frame is transported and erected on your building with proper rigging.' }
                        ].map((step) => (
                          <div key={step.num} style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '1rem',
                            padding: '1rem 1.25rem',
                            backgroundColor: '#f8fafc',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px'
                          }}>
                            <div style={{
                              width: '32px', height: '32px',
                              borderRadius: '50%',
                              backgroundColor: '#0f172a',
                              color: '#ffffff',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontFamily: 'var(--font-heading)',
                              fontWeight: 700,
                              fontSize: '0.9rem',
                              flexShrink: 0
                            }}>
                              {step.num}
                            </div>
                            <div style={{ fontSize: '0.95rem', color: '#334155', lineHeight: 1.6 }}>
                              <strong style={{ color: '#0f172a' }}>{step.title}</strong> {step.desc}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div style={{
                        backgroundColor: '#f0fdf4',
                        border: '1px solid #bbf7d0',
                        borderRadius: '8px',
                        padding: '0.85rem 1.1rem',
                        fontSize: '0.9rem',
                        color: '#166534',
                        fontWeight: 600
                      }}>
                        The dome fabrication itself is mostly done before the frame leaves the workshop, which keeps work on site short and tidy.
                      </div>
                    </div>

                    {/* SECTION: An 18-Metre Geodesic Dome in Jodhpur */}
                    <div style={{
                      backgroundColor: '#0f172a',
                      color: '#ffffff',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<Compass size={14} />} text="Featured Dome Project" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#ffffff',
                        marginBottom: '0.85rem'
                      }}>
                        An 18-Metre Geodesic Dome in Jodhpur
                      </h3>
                      <div style={{
                        color: '#cbd5e1',
                        fontSize: '0.96rem',
                        lineHeight: 1.75,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem'
                      }}>
                        <p>
                          One of our recent domes is an 18-metre geodesic frame made for a commercial complex in Jodhpur. The sections were bent on CNC machines and joined with careful pipe jointing.
                        </p>
                        <p>
                          At that diameter, small errors add up quickly, so the bending and fitting had to be accurate in the workshop long before the frame reached the site.
                        </p>
                      </div>
                    </div>

                    {/* SECTION: Geodesic Dome Price: What You Are Paying For */}
                    <div style={{
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<Zap size={14} />} text="Pricing Factors" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.85rem'
                      }}>
                        Geodesic Dome Price: What You Are Paying For
                      </h3>
                      <div style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.75, marginBottom: '1rem' }}>
                        <p style={{ marginBottom: '0.75rem' }}>
                          How much does a geodesic dome cost? It depends on what kind of dome you mean. A small tent-style dome sold online and an 18-metre steel dome for a commercial building are different products, and their geodesic dome price cannot be compared.
                        </p>
                        <p style={{ fontWeight: 700, color: '#0f172a' }}>
                          For a fabricated steel dome, these are the things that set the price:
                        </p>
                      </div>

                      <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem',
                        marginBottom: '1.25rem',
                        paddingLeft: '0.5rem'
                      }}>
                        {[
                          'The diameter. A wider dome needs far more steel than a small one, not just a little more.',
                          'The size of the pipes or sections used in the frame.',
                          'The number of members and joints, which grows quickly with the size of the dome.',
                          'The covering fitted over the frame.',
                          'The foundation or ring it sits on, and how the frame is lifted into place.'
                        ].map((factor, idx) => (
                          <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.92rem', color: '#334155' }}>
                            <CheckCircle2 size={16} color="#ea580c" style={{ flexShrink: 0, marginTop: '3px' }} />
                            <span>{factor}</span>
                          </div>
                        ))}
                      </div>

                      <div style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #fed7aa',
                        borderRadius: '8px',
                        padding: '0.85rem 1.1rem',
                        fontSize: '0.92rem',
                        color: '#9a3412',
                        fontWeight: 600
                      }}>
                        Send us the diameter, the rise and the use, and we will tell you what the frame will need and give you a figure for it.
                      </div>
                    </div>

                    {/* SECTION: Dome Fabrication in Rajasthan */}
                    <div style={{ marginBottom: '2.75rem' }}>
                      <SectionEyebrow icon={<MapPin size={14} />} text="Regional Reach" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.5rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.75rem'
                      }}>
                        Dome Fabrication in Rajasthan
                      </h3>
                      <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.75, marginBottom: '1.25rem' }}>
                        Domes are built at our workshop in Khudala, Pali district, where we have been doing heavy steel work for over 15 years, and then taken to site. We handle dome fabrication in Rajasthan, with our Jodhpur dome as a recent example, and take projects in neighbouring states as well.
                      </p>
                      <CityChips />
                    </div>

                    <ServiceFaqAccordion faqs={DOME_FAQS} openFaq={openFaq} setOpenFaq={setOpenFaq} />

                    <ServiceCtaBox
                      title="Planning a Dome?"
                      description="Tell Mahadev Weld the diameter, the rise and what the dome is for, and we will tell you which frame suits it. For dome fabrication enquiries, call +91 76651 25621 or send us your drawings."
                      buttonLabel="Request Dome Quote"
                      onQuote={openQuote}
                    />
                  </div>
                </div>
              ) : activeService.id === 'welding-metal-fabrication' ? (
                /* SPECIALIZED VIEW: WELDING & METAL FABRICATION */
                <div style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 16px rgba(15,23,42,0.06)'
                }}>
                  <ServiceHeroBanner
                    image="/images/hero_welding.jpg"
                    badge="Certified Welding & Fabrication"
                    title="Welding and Fabrication Services in Pali, Rajasthan"
                  />

                  <div style={{ padding: '2rem 2rem 2.5rem 2rem' }}>
                    {/* Introductory Prose */}
                    <div style={{
                      fontSize: '1.02rem',
                      color: '#334155',
                      lineHeight: 1.8,
                      marginBottom: '2.5rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem'
                    }}>
                      <p>
                        A weld is only as good as the process chosen for the job and the hands that carry it out. A thin pipe, a thick plate and a long structural beam each ask for something different. Mahadev Weld provides welding and fabrication services from its own workshop at Khudala in Pali district, with more than 15 years of heavy steel work behind it.
                      </p>
                      <p>
                        Our welders are certified, and they work on beams, pipes, plates and fabricated assemblies for factories, plants and construction projects. Whether you need steel welding services in our yard or a crew at your site, we begin the same way: we look at the material, the thickness and the load, and only then pick the process.
                      </p>
                    </div>

                    {/* SECTION: Our Welding and Fabrication Services */}
                    <div style={{
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<Wrench size={14} />} text="Scope of Work" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.5rem'
                      }}>
                        Our Welding and Fabrication Services
                      </h3>
                      <p style={{ color: '#475569', fontSize: '0.96rem', marginBottom: '1.15rem' }}>
                        This is the welding work we take up most often:
                      </p>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
                        {[
                          'Heavy-duty structural welding on beams, columns and trusses',
                          'Pipe welding, including high-pressure pipe work',
                          'Plate welding, with bevelling for thick sections',
                          'Fabricated assemblies, cut, bent and welded in our workshop',
                          'High-tensile steel fabrication',
                          'Welding job work to your drawings'
                        ].map((item, idx) => (
                          <div key={idx} style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.55rem',
                            backgroundColor: '#ffffff',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            padding: '0.8rem 1rem',
                            fontSize: '0.93rem',
                            color: '#334155',
                            fontWeight: 600,
                            lineHeight: 1.5
                          }}>
                            <CheckCircle2 size={16} color="#ea580c" style={{ flexShrink: 0, marginTop: '2px' }} />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* SECTION: MIG, TIG and Arc: Which Welding Process Fits Your Job? */}
                    <div style={{ marginBottom: '2.75rem' }}>
                      <SectionEyebrow icon={<Flame size={14} />} text="Welding Processes" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.5rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.45rem'
                      }}>
                        MIG, TIG and Arc: Which Welding Process Fits Your Job?
                      </h3>
                      <p style={{ color: '#64748b', fontSize: '0.96rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                        We choose between MIG, TIG and shielded metal arc welding based on the material and its thickness. Here is how we think about each one.
                      </p>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
                        {[
                          {
                            title: 'MIG Welding Services',
                            color: '#ea580c',
                            body: 'MIG welding services suit long, steady runs on mild and structural steel. The wire feeds continuously, so work moves quickly and the weld stays consistent along beams, frames and plate.'
                          },
                          {
                            title: 'TIG Welding Services',
                            color: '#0284c7',
                            body: 'TIG welding services are slower and more exact. We use TIG where the joint has to be clean and precise, such as thin sections and the first run on a pipe.'
                          },
                          {
                            title: 'Arc Welding Work',
                            color: '#d97706',
                            body: 'Arc welding work uses a coated electrode and copes well with thick steel and rough site conditions. It is what we reach for when the steel is heavy or the job is outdoors.'
                          },
                          {
                            title: 'MIG vs TIG Welding in Short',
                            color: '#16a34a',
                            body: 'In the MIG vs TIG welding question, MIG wins on speed and TIG wins on finish and control. Neither is better on every job, so we pick by the work, not by habit.'
                          }
                        ].map((card, idx) => (
                          <div key={idx} style={{
                            backgroundColor: '#f8fafc',
                            border: '1px solid #e2e8f0',
                            borderRadius: '10px',
                            padding: '1.5rem',
                            borderLeft: `4px solid ${card.color}`
                          }}>
                            <h4 style={{
                              fontFamily: 'var(--font-heading)',
                              fontSize: '1.15rem',
                              fontWeight: 700,
                              color: '#0f172a',
                              marginBottom: '0.65rem'
                            }}>
                              {card.title}
                            </h4>
                            <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.65 }}>
                              {card.body}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* SECTION: Pipe Welding & Plate Welding / Bevelling */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                      gap: '1.25rem',
                      marginBottom: '2.75rem'
                    }}>
                      <div style={{
                        backgroundColor: '#fff7ed',
                        border: '1px solid #fed7aa',
                        borderRadius: '12px',
                        padding: '1.65rem'
                      }}>
                        <SectionEyebrow icon={<Layers size={14} />} text="Pipeline & Plant Lines" />
                        <h3 style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.3rem',
                          fontWeight: 800,
                          color: '#0f172a',
                          marginBottom: '0.75rem'
                        }}>
                          Pipe Welding Services
                        </h3>
                        <div style={{ color: '#475569', fontSize: '0.93rem', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          <p>
                            Pipe welding services come down to one thing: a joint that is sealed and strong all the way round. We weld pipes for plant lines and for structures, and our high pressure pipe welding is done with deep, reliable joints that hold up under daily load.
                          </p>
                          <p>
                            Pipe ends are prepared carefully before welding, because a badly prepared edge cannot be fixed once the joint is made.
                          </p>
                        </div>
                      </div>

                      <div style={{
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '12px',
                        padding: '1.65rem'
                      }}>
                        <SectionEyebrow icon={<Flame size={14} />} text="Up to 100 mm Thick Plate" />
                        <h3 style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.3rem',
                          fontWeight: 800,
                          color: '#0f172a',
                          marginBottom: '0.75rem'
                        }}>
                          Plate Welding and Plate Bevelling
                        </h3>
                        <div style={{ color: '#475569', fontSize: '0.93rem', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          <p>
                            Thick plate cannot simply be placed edge to edge and welded on top. Plate bevelling means cutting an angled edge on the plates, so the weld metal can reach the full depth of the joint.
                          </p>
                          <p>
                            We cut and bevel plate with oxy-acetylene and plasma torches, and they handle steel plate up to 100 mm thick. The result is a weld that goes deep into the joint instead of sitting on the surface.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* SECTION: Metal Fabrication Services */}
                    <div style={{
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<Factory size={14} />} text="Workshop Assemblies" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.85rem'
                      }}>
                        Metal Fabrication Services
                      </h3>
                      <div style={{
                        color: '#475569',
                        fontSize: '0.96rem',
                        lineHeight: 1.75,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem'
                      }}>
                        <p>
                          Welding is often just one step in a bigger job. Our metal fabrication services cover cutting, bending, welding and assembly in the workshop, so you receive a finished piece instead of loose steel.
                        </p>
                        <p>
                          We make frames, supports and custom assemblies to your drawings, from light sections to heavy plate. Because the cutting, bending and welding happen under one roof, one team answers for the final fit.
                        </p>
                      </div>
                    </div>

                    {/* SECTION: Welding at Your Site */}
                    <div style={{
                      backgroundColor: '#0f172a',
                      color: '#ffffff',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<Truck size={14} />} text="Mobile 60 kVA Crew" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#ffffff',
                        marginBottom: '0.85rem'
                      }}>
                        Welding at Your Site
                      </h3>
                      <div style={{
                        color: '#cbd5e1',
                        fontSize: '0.96rem',
                        lineHeight: 1.75,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem'
                      }}>
                        <p>
                          When a structure cannot come to the workshop, our welders go to it. Our mobile 60 kVA generator vans carry welding machines and their own power, so work can go on at remote locations and construction sites.
                        </p>
                        <p>
                          The same crew also handles high-altitude erection work and emergency repairs.
                        </p>
                      </div>
                    </div>

                    {/* SECTION: Welding Contractor in Rajasthan, Based in Pali */}
                    <div style={{ marginBottom: '2.75rem' }}>
                      <SectionEyebrow icon={<MapPin size={14} />} text="Local Base & Availability" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.5rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.75rem'
                      }}>
                        Welding Contractor in Rajasthan, Based in Pali
                      </h3>
                      <div style={{
                        color: '#475569',
                        fontSize: '0.96rem',
                        lineHeight: 1.75,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem',
                        marginBottom: '1.25rem'
                      }}>
                        <p>
                          If you are looking for welding work near me around Pali, our workshop is at Khudala on the Bali–Falna road. As a welding contractor in Rajasthan, we take welding and fabrication in Pali first, and travel to other parts of the state when the job needs us.
                        </p>
                        <p>
                          The workshop is open Monday to Saturday, 8 AM to 8 PM, and highway emergencies are covered round the clock.
                        </p>
                      </div>
                      <CityChips />
                    </div>

                    <ServiceFaqAccordion faqs={WELDING_FAQS} openFaq={openFaq} setOpenFaq={setOpenFaq} />

                    <ServiceCtaBox
                      title="Have Something That Needs Welding?"
                      description="Tell Mahadev Weld what needs to be joined, the material and the thickness, and share a drawing if you have one. Call +91 76651 25621 for welding and fabrication services, and we will explain how we would do the job."
                      buttonLabel="Request Welding Quote"
                      onQuote={openQuote}
                    />
                  </div>
                </div>
              ) : activeService.id === 'industrial-fabrication-work' ? (
                /* SPECIALIZED VIEW: INDUSTRIAL FABRICATION WORK */
                <div style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 16px rgba(15,23,42,0.06)'
                }}>
                  <ServiceHeroBanner
                    image="/images/custom_metal_work.jpg"
                    badge="Plant & Mill Steelwork"
                    title="Industrial Fabrication Work in Rajasthan: Plant Steel Made to Your Drawings"
                  />

                  <div style={{ padding: '2rem 2rem 2.5rem 2rem' }}>
                    {/* Introductory Prose */}
                    <div style={{
                      fontSize: '1.02rem',
                      color: '#334155',
                      lineHeight: 1.8,
                      marginBottom: '2.5rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem'
                    }}>
                      <p>
                        Steel in a plant lives a harder life than steel in a shed. It carries pipes full of liquid, machines that vibrate and heavy material, every day, for years. Industrial fabrication work has to be built for that from the very first cut.
                      </p>
                      <p>
                        Mahadev Weld takes up industrial fabrication work for plants, mills and processing units from its workshop at Khudala in Pali district. We have been doing heavy steel work for over 15 years, and everything we make is built to your drawings, from pipe racks and platforms to hoppers, silos and base frames.
                      </p>
                    </div>

                    {/* SECTION: Industrial Fabrication Work We Take Up */}
                    <div style={{
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<Factory size={14} />} text="Scope of Work" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.5rem'
                      }}>
                        Industrial Fabrication Work We Take Up
                      </h3>
                      <p style={{ color: '#475569', fontSize: '0.96rem', marginBottom: '1.15rem' }}>
                        Here is what our industrial fabrication work covers:
                      </p>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
                        {[
                          'Pipe racks',
                          'Conveyor frames',
                          'Working platforms, walkways, catwalks and handrails',
                          'Staircase towers',
                          'Storage hoppers and silos',
                          'Machinery base frames',
                          'Custom plant steelworks to your drawings'
                        ].map((item, idx) => (
                          <div key={idx} style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.55rem',
                            backgroundColor: '#ffffff',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            padding: '0.8rem 1rem',
                            fontSize: '0.93rem',
                            color: '#334155',
                            fontWeight: 600,
                            lineHeight: 1.5
                          }}>
                            <CheckCircle2 size={16} color="#ea580c" style={{ flexShrink: 0, marginTop: '2px' }} />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* SECTION: Pipe Rack Fabrication & Conveyor Frame Fabrication */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                      gap: '1.25rem',
                      marginBottom: '2.75rem'
                    }}>
                      <div style={{
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '10px',
                        padding: '1.65rem',
                        borderLeft: '4px solid #ea580c'
                      }}>
                        <h3 style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.25rem',
                          fontWeight: 700,
                          color: '#0f172a',
                          marginBottom: '0.75rem'
                        }}>
                          Pipe Rack Fabrication
                        </h3>
                        <div style={{ color: '#475569', fontSize: '0.93rem', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          <p>
                            What is a pipe rack? It is a steel frame that carries a plant&apos;s pipes at a safe height and spacing, so the lines stay supported and clear of people and vehicles.
                          </p>
                          <p>
                            Good pipe rack design starts with the weight of the pipes when they are full, the number of levels and the space left for a walkway. Pipe rack fabrication is mostly about repeating the same member accurately, so that every bay lines up with the next one.
                          </p>
                        </div>
                      </div>

                      <div style={{
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '10px',
                        padding: '1.65rem',
                        borderLeft: '4px solid #0284c7'
                      }}>
                        <h3 style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.25rem',
                          fontWeight: 700,
                          color: '#0f172a',
                          marginBottom: '0.75rem'
                        }}>
                          Conveyor Frame Fabrication
                        </h3>
                        <div style={{ color: '#475569', fontSize: '0.93rem', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          <p>
                            A conveyor frame has one job: stay straight. If the frame twists even slightly, the belt drifts to one side and wears out early.
                          </p>
                          <p>
                            Conveyor frame fabrication therefore starts with careful marking and ends with an alignment check before the frame leaves our workshop. We build these frames to your drawings, in lengths that can be transported and joined on site.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* SECTION: Industrial Platform Fabrication, Walkways and Stairs */}
                    <div style={{
                      backgroundColor: '#fff7ed',
                      border: '1px solid #fed7aa',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<Layers size={14} />} text="Safe Plant Access" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.85rem'
                      }}>
                        Industrial Platform Fabrication, Walkways and Stairs
                      </h3>
                      <div style={{
                        color: '#475569',
                        fontSize: '0.96rem',
                        lineHeight: 1.75,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem'
                      }}>
                        <p>
                          Operators and maintenance crews need safe access to machines, and that is what a platform is for. Our industrial platform fabrication covers working platforms, plus walkways and catwalks with handrails.
                        </p>
                        <p>
                          Catwalk and walkway fabrication looks simple, but the supports, the handrail and the angle of the stair all have to be right, because people use them every shift. We also take up industrial staircase fabrication, including staircase towers that connect levels, so the platform and the way up to it are built to match.
                        </p>
                      </div>
                    </div>

                    {/* SECTION: Hopper Fabrication & Machinery Base Frames */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                      gap: '1.25rem',
                      marginBottom: '2.75rem'
                    }}>
                      <div style={{
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '10px',
                        padding: '1.65rem',
                        borderLeft: '4px solid #d97706'
                      }}>
                        <h3 style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.25rem',
                          fontWeight: 700,
                          color: '#0f172a',
                          marginBottom: '0.75rem'
                        }}>
                          Hopper Fabrication and Storage Silos
                        </h3>
                        <div style={{ color: '#475569', fontSize: '0.93rem', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          <p>
                            What is the difference between a hopper and a silo? A hopper is a funnel-shaped container that feeds material downward in a controlled way. A silo is a tall vessel that stores a large quantity until it is needed. In the hopper vs silo question, the hopper moves material and the silo holds it, and many plants use both together.
                          </p>
                          <p>
                            Hopper fabrication needs well-shaped plate and strong welds, because the weight of the material works on every seam. Our storage silo fabrication follows the same care at a larger scale.
                          </p>
                        </div>
                      </div>

                      <div style={{
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '10px',
                        padding: '1.65rem',
                        borderLeft: '4px solid #16a34a'
                      }}>
                        <h3 style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.25rem',
                          fontWeight: 700,
                          color: '#0f172a',
                          marginBottom: '0.75rem'
                        }}>
                          Machinery Base Frames
                        </h3>
                        <div style={{ color: '#475569', fontSize: '0.93rem', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          <p>
                            A machine is only as steady as what it sits on. Machinery base frame fabrication means a flat, rigid frame that takes the weight and the vibration without shifting.
                          </p>
                          <p>
                            Heavy base frames are made from thick plate and sections, and our oxy-acetylene and plasma torches cut steel plate up to 100 mm thick. When the frame is flat and square in the workshop, the machine goes down easily on site.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* SECTION: Steel Fabrication Cost per Kg */}
                    <div style={{
                      backgroundColor: '#0f172a',
                      color: '#ffffff',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<Zap size={14} />} text="Pricing & Estimates" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#ffffff',
                        marginBottom: '0.85rem'
                      }}>
                        Steel Fabrication Cost per Kg
                      </h3>
                      <div style={{
                        color: '#cbd5e1',
                        fontSize: '0.96rem',
                        lineHeight: 1.75,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem'
                      }}>
                        <p>
                          Many plants price fabrication by weight, so steel fabrication cost per kg is a common question. The rate covers the steel itself plus the cutting, welding and finishing, which means a plain frame costs less per kg than a complicated one with many small parts.
                        </p>
                        <p>
                          We read the weight from your drawings, add the work involved, and give you a quote you can compare with confidence. Send the drawings, and we will price them.
                        </p>
                      </div>
                    </div>

                    {/* SECTION: Industrial Fabrication Contractor in Rajasthan */}
                    <div style={{ marginBottom: '2.75rem' }}>
                      <SectionEyebrow icon={<MapPin size={14} />} text="Local Workshop & Regional Supply" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.5rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.75rem'
                      }}>
                        Industrial Fabrication Contractor in Rajasthan
                      </h3>
                      <div style={{
                        color: '#475569',
                        fontSize: '0.96rem',
                        lineHeight: 1.75,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem',
                        marginBottom: '1.25rem'
                      }}>
                        <p>
                          Our workshop is in Khudala on the Bali–Falna road, so industrial fabrication in Pali and Falna is on our doorstep. As an industrial fabrication contractor in Rajasthan, we also supply plants and mills elsewhere in the state, with in-house crews who handle the work from drawing to installation.
                        </p>
                        <p>
                          The people who read your drawings are the people who build the steel, so a question about a detail is answered by someone who will actually hold the torch.
                        </p>
                      </div>
                      <CityChips />
                    </div>

                    <ServiceFaqAccordion faqs={INDUSTRIAL_FAQS} openFaq={openFaq} setOpenFaq={setOpenFaq} />

                    <ServiceCtaBox
                      title="Planning Industrial Fabrication Work?"
                      description="Send Mahadev Weld your drawings, or a few lines about what your plant needs. Call +91 76651 25621 for industrial fabrication work, and we will tell you how we would build it."
                      buttonLabel="Request Industrial Fabrication Quote"
                      onQuote={openQuote}
                    />
                  </div>
                </div>
              ) : activeService.id === 'customized-steel-structures' ? (
                /* SPECIALIZED VIEW: CUSTOM STEEL STRUCTURES */
                <div style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 16px rgba(15,23,42,0.06)'
                }}>
                  <ServiceHeroBanner
                    image="/images/custom_metal_work.jpg"
                    badge="Bespoke Steel Fabrication"
                    title="Custom Steel Structures in Rajasthan: MS Grills, Gates and Staircases"
                  />

                  <div style={{ padding: '2rem 2rem 2.5rem 2rem' }}>
                    {/* Introductory Prose */}
                    <div style={{
                      fontSize: '1.02rem',
                      color: '#334155',
                      lineHeight: 1.8,
                      marginBottom: '2.5rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem'
                    }}>
                      <p>
                        Not every steel job fits a catalogue. A gate has to match the width of your entrance, a staircase has to fit the space you actually have, and a grill has to be strong enough for the place it protects. That is where custom steel structures come in: made once, to your measurements and your design.
                      </p>
                      <p>
                        Mahadev Weld makes custom steel structures from its own workshop at Khudala in Pali district. We have been doing heavy steel work for over 15 years, and the same workshop that builds industrial sheds also makes gates, grills, staircases and railings for factories, warehouses and commercial buildings.
                      </p>
                    </div>

                    {/* SECTION: Custom Steel Structures We Make */}
                    <div style={{
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<Sparkles size={14} />} text="Scope of Work" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.5rem'
                      }}>
                        Custom Steel Structures We Make
                      </h3>
                      <p style={{ color: '#475569', fontSize: '0.96rem', marginBottom: '1.15rem' }}>
                        These are the kinds of custom work we take up:
                      </p>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
                        {[
                          'Steel gates, from plain heavy security gates to ornamental designs',
                          'MS grills and security grills',
                          'Spiral staircases',
                          'Heavy railings',
                          'Rolling shutters',
                          'Facade screens and metal jali',
                          'Heavy MS work of every type, made to your design'
                        ].map((item, idx) => (
                          <div key={idx} style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.55rem',
                            backgroundColor: '#ffffff',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            padding: '0.8rem 1rem',
                            fontSize: '0.93rem',
                            color: '#334155',
                            fontWeight: 600,
                            lineHeight: 1.5
                          }}>
                            <CheckCircle2 size={16} color="#ea580c" style={{ flexShrink: 0, marginTop: '2px' }} />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* SECTION: MS Grill Work & Heavy MS Work of Every Type */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                      gap: '1.25rem',
                      marginBottom: '2.75rem'
                    }}>
                      <div style={{
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '10px',
                        padding: '1.65rem',
                        borderLeft: '4px solid #ea580c'
                      }}>
                        <h3 style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.25rem',
                          fontWeight: 700,
                          color: '#0f172a',
                          marginBottom: '0.75rem'
                        }}>
                          MS Grill Work
                        </h3>
                        <div style={{ color: '#475569', fontSize: '0.93rem', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          <p>
                            MS grill work sounds basic, but the right grill depends on where it goes. A grill for a window, a door, a counter and a factory opening each need a different thickness and spacing.
                          </p>
                          <p>
                            Our security grill design starts with two questions: what is it protecting, and from what? We make heavy grills where strength matters most, and lighter, more decorative patterns where the look matters more.
                          </p>
                        </div>
                      </div>

                      <div style={{
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '10px',
                        padding: '1.65rem',
                        borderLeft: '4px solid #0284c7'
                      }}>
                        <h3 style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.25rem',
                          fontWeight: 700,
                          color: '#0f172a',
                          marginBottom: '0.75rem'
                        }}>
                          Heavy MS Work of Every Type
                        </h3>
                        <div style={{ color: '#475569', fontSize: '0.93rem', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          <p>
                            Customers often tell us they want heavy grill work and heavy MS work of all types, and we take it up. Heavy MS work means thicker sections and plate, stronger joints and welds that can carry real load.
                          </p>
                          <p>
                            It covers heavy frames, supports, strong gates and anything else that has to be tougher than ordinary light fabrication. The cutting and welding is done in our workshop with proper equipment, so thick steel is handled the right way.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* SECTION: Steel Gate Fabrication, Spiral Staircase Fabrication, Steel Railing Fabrication */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                      gap: '1.25rem',
                      marginBottom: '2.75rem'
                    }}>
                      <div style={{
                        backgroundColor: '#fff7ed',
                        border: '1px solid #fed7aa',
                        borderRadius: '10px',
                        padding: '1.5rem'
                      }}>
                        <h3 style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.2rem',
                          fontWeight: 700,
                          color: '#0f172a',
                          marginBottom: '0.7rem'
                        }}>
                          Steel Gate Fabrication
                        </h3>
                        <div style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                          <p>
                            Steel gate fabrication begins with the opening: its width, its height and how much room there is for the gate to move. From there we make anything from a plain heavy security gate to an ornamental one with a pattern.
                          </p>
                          <p>
                            The frame is made heavy enough to carry its own weight for years without sagging, and the posts and hinges are planned together with the gate, not added at the end.
                          </p>
                        </div>
                      </div>

                      <div style={{
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '10px',
                        padding: '1.5rem'
                      }}>
                        <h3 style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.2rem',
                          fontWeight: 700,
                          color: '#0f172a',
                          marginBottom: '0.7rem'
                        }}>
                          Spiral Staircase Fabrication
                        </h3>
                        <div style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                          <p>
                            A spiral staircase takes far less floor area than a normal flight of stairs, which is why people choose it for tight spaces. Spiral staircase fabrication needs careful geometry: every step must sit at the same angle around the centre column, or the stairs feel wrong underfoot.
                          </p>
                          <p>
                            We make them in steel to your floor height and your floor opening.
                          </p>
                        </div>
                      </div>

                      <div style={{
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '10px',
                        padding: '1.5rem'
                      }}>
                        <h3 style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.2rem',
                          fontWeight: 700,
                          color: '#0f172a',
                          marginBottom: '0.7rem'
                        }}>
                          Steel Railing Fabrication
                        </h3>
                        <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.7 }}>
                          Steel railing fabrication covers heavy security railings for staircases, terraces and platforms. A railing is a safety item, so the posts, the top rail and the way it is fixed to the floor are all built to take a person&apos;s weight leaning on it.
                        </p>
                      </div>
                    </div>

                    {/* SECTION: Rolling Shutters, Facade Screens and Jali */}
                    <div style={{
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<Layers size={14} />} text="Architectural & Commercial Fitouts" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.85rem'
                      }}>
                        Rolling Shutters, Facade Screens and Jali
                      </h3>
                      <div style={{
                        color: '#475569',
                        fontSize: '0.96rem',
                        lineHeight: 1.75,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem'
                      }}>
                        <p>
                          Rolling shutter fabrication is done to the size of your opening, so the shutter fits without gaps.
                        </p>
                        <p>
                          For a building facade steel structure, we make steel frames and facade screens that give a plain wall some character. Metal jali design is the patterned version of this: the pattern is cut and welded in our workshop, and the screen lets light and air through while still giving privacy.
                        </p>
                      </div>
                    </div>

                    {/* SECTION: How a Custom Job Goes */}
                    <div style={{
                      backgroundColor: '#0f172a',
                      color: '#ffffff',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<Wrench size={14} />} text="Workshop to Site" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#ffffff',
                        marginBottom: '0.85rem'
                      }}>
                        How a Custom Job Goes
                      </h3>
                      <p style={{
                        color: '#cbd5e1',
                        fontSize: '0.96rem',
                        lineHeight: 1.75
                      }}>
                        Every custom job starts with your idea: a drawing, a sketch or even a photo. We confirm the dimensions and the loads, then cut, bend and weld the steel in our workshop and finish it with a primer. Installation at your site comes last, so what reaches you is already made and fitted to your measurements.
                      </p>
                    </div>

                    {/* SECTION: Custom Steel Structures in Rajasthan */}
                    <div style={{ marginBottom: '2.75rem' }}>
                      <SectionEyebrow icon={<MapPin size={14} />} text="Workshop Location & Reach" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.5rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.75rem'
                      }}>
                        Custom Steel Structures in Rajasthan
                      </h3>
                      <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: 1.75, marginBottom: '1.25rem' }}>
                        Our workshop is at Khudala on the Bali–Falna road in Pali district, and we take up custom steel structures across Rajasthan. If you are in or near Pali and Falna, you can talk to the workshop team directly about your design.
                      </p>
                      <CityChips />
                    </div>

                    <ServiceFaqAccordion faqs={CUSTOM_STEEL_FAQS} openFaq={openFaq} setOpenFaq={setOpenFaq} />

                    <ServiceCtaBox
                      title="Tell Us What You Want Built"
                      description="Share your design, a sketch or a photo with Mahadev Weld, along with the size you need. Call +91 76651 25621 about custom steel structures, and we will explain how we would make it."
                      buttonLabel="Request Custom Steel Quote"
                      onQuote={openQuote}
                    />
                  </div>
                </div>
              ) : activeService.id === 'on-site-fabrication-installation' ? (
                /* SPECIALIZED VIEW: ON-SITE FABRICATION & INSTALLATION */
                <div style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 16px rgba(15,23,42,0.06)'
                }}>
                  <ServiceHeroBanner
                    image="/images/hero_welding.jpg"
                    badge="Mobile Units & Steel Erection"
                    title="On Site Fabrication & Installation in Rajasthan"
                  />

                  <div style={{ padding: '2rem 2rem 2.5rem 2rem' }}>
                    {/* Introductory Prose */}
                    <div style={{
                      fontSize: '1.02rem',
                      color: '#334155',
                      lineHeight: 1.8,
                      marginBottom: '2.5rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem'
                    }}>
                      <p>
                        Some steel cannot be brought to the workshop. A roof frame is already standing, a plant platform has to be fitted around running machinery, a girder has to go up over a highway. For jobs like these, on site fabrication means our crew and our machines come to you.
                      </p>
                      <p>
                        Mahadev Weld carries out on site fabrication and installation across Rajasthan, working from its own workshop at Khudala in Pali district. We have been doing heavy steel work for over 15 years, and our crews are in-house, so the people who plan the job are the ones who arrive at your site with the equipment.
                      </p>
                    </div>

                    {/* SECTION: On Site Fabrication Across Rajasthan */}
                    <div style={{
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<Truck size={14} />} text="Scope of Site Work" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.5rem'
                      }}>
                        On Site Fabrication Across Rajasthan
                      </h3>
                      <p style={{ color: '#475569', fontSize: '0.96rem', marginBottom: '1.15rem' }}>
                        Our crews are sent directly to construction and industrial sites for:
                      </p>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
                        {[
                          'Steel structure erection',
                          'Crane gantry erection',
                          'High altitude steel erection',
                          'Bridge steel erection',
                          'Welding with mobile units',
                          'Emergency welding repair'
                        ].map((item, idx) => (
                          <div key={idx} style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.55rem',
                            backgroundColor: '#ffffff',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            padding: '0.8rem 1rem',
                            fontSize: '0.93rem',
                            color: '#334155',
                            fontWeight: 600,
                            lineHeight: 1.5
                          }}>
                            <CheckCircle2 size={16} color="#ea580c" style={{ flexShrink: 0, marginTop: '2px' }} />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* SECTION: What Is Steel Erection? */}
                    <div style={{
                      backgroundColor: '#fff7ed',
                      border: '1px solid #fed7aa',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<Layers size={14} />} text="Erection Fundamentals" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.85rem'
                      }}>
                        What Is Steel Erection?
                      </h3>
                      <div style={{
                        color: '#475569',
                        fontSize: '0.96rem',
                        lineHeight: 1.75,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem'
                      }}>
                        <p>
                          What is steel erection? It is the work of putting a steel structure together on the site where it will stand. The pieces are usually made in a workshop, then lifted into position one by one, lined up and joined, in an order that keeps the half-built frame stable at every stage.
                        </p>
                        <p>
                          Erection is where good workshop work pays off. If the members were made accurately, they meet cleanly in the air. If not, crews end up forcing and cutting on site.
                        </p>
                      </div>
                    </div>

                    {/* SECTION: Steel Structure Erection, Crane Gantry Erection, High Altitude & Bridge Steel Erection */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                      gap: '1.25rem',
                      marginBottom: '2.75rem'
                    }}>
                      <div style={{
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '10px',
                        padding: '1.5rem',
                        borderLeft: '4px solid #ea580c'
                      }}>
                        <h3 style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.2rem',
                          fontWeight: 700,
                          color: '#0f172a',
                          marginBottom: '0.7rem'
                        }}>
                          Steel Structure Erection
                        </h3>
                        <div style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                          <p>
                            For steel structure erection we plan the lifting sequence first, then support the load with 50-ton crane slings and rigging before any member is released. We handle complete erection with safety rigging for sheds, factory frames and other steel buildings.
                          </p>
                          <p>
                            When the steel was fabricated in our own workshop, we already know every joint, which makes the work on site faster and cleaner.
                          </p>
                        </div>
                      </div>

                      <div style={{
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '10px',
                        padding: '1.5rem',
                        borderLeft: '4px solid #0284c7'
                      }}>
                        <h3 style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.2rem',
                          fontWeight: 700,
                          color: '#0f172a',
                          marginBottom: '0.7rem'
                        }}>
                          Crane Gantry Erection
                        </h3>
                        <div style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                          <p>
                            A crane gantry carries a heavy moving load every working day, so its alignment matters more than that of most structures. Crane gantry erection means setting the girders and supports level and true, so the crane runs smoothly along its whole length.
                          </p>
                          <p>
                            We have done this kind of work for processing plants around Udaipur and Rajsamand.
                          </p>
                        </div>
                      </div>

                      <div style={{
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '10px',
                        padding: '1.5rem',
                        borderLeft: '4px solid #d97706'
                      }}>
                        <h3 style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.2rem',
                          fontWeight: 700,
                          color: '#0f172a',
                          marginBottom: '0.7rem'
                        }}>
                          High Altitude and Bridge Steel Erection
                        </h3>
                        <div style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                          <p>
                            Some steel has to go up high or span a gap. Our high altitude steel erection work is done with full fall-arrest rigging, so the crew is secured at every stage.
                          </p>
                          <p>
                            Bridge steel erection comes up on highway expansion jobs, such as work around Sirohi and Abu Road, where girders and steelwork have to be placed precisely and safely.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* SECTION: On-Site Welding Service with Mobile Units & Emergency Welding Repair */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                      gap: '1.25rem',
                      marginBottom: '2.75rem'
                    }}>
                      <div style={{
                        backgroundColor: '#0f172a',
                        color: '#ffffff',
                        borderRadius: '12px',
                        padding: '1.65rem'
                      }}>
                        <SectionEyebrow icon={<Truck size={14} />} text="Self-Powered 60 kVA Vans" />
                        <h3 style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.3rem',
                          fontWeight: 800,
                          color: '#ffffff',
                          marginBottom: '0.75rem'
                        }}>
                          On-Site Welding Service with Mobile Units
                        </h3>
                        <p style={{ color: '#cbd5e1', fontSize: '0.93rem', lineHeight: 1.7 }}>
                          Our on-site welding service runs on mobile units: 60 kVA diesel generator vans that carry welding machines and their own power. This mobile welding service lets us work at remote locations and construction projects where no connection is available, so welding does not have to wait for a power line.
                        </p>
                      </div>

                      <div style={{
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '12px',
                        padding: '1.65rem'
                      }}>
                        <SectionEyebrow icon={<Flame size={14} />} text="24/7 Highway & Plant Support" />
                        <h3 style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.3rem',
                          fontWeight: 800,
                          color: '#0f172a',
                          marginBottom: '0.75rem'
                        }}>
                          Emergency Welding Repair
                        </h3>
                        <p style={{ color: '#475569', fontSize: '0.93rem', lineHeight: 1.7 }}>
                          When a structure fails or a machine frame cracks, waiting is expensive. Emergency welding repair is part of our on-site work, and highway emergencies are covered round the clock, so a crew can be sent when the situation cannot wait.
                        </p>
                      </div>
                    </div>

                    {/* SECTION: Steel Erection Safety */}
                    <div style={{
                      backgroundColor: '#f0fdf4',
                      border: '1px solid #bbf7d0',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<ShieldCheck size={14} />} text="Site Safety Protocols" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.75rem'
                      }}>
                        Steel Erection Safety
                      </h3>
                      <p style={{ color: '#166534', fontSize: '0.96rem', lineHeight: 1.75, fontWeight: 500 }}>
                        Steel erection safety is never optional, because a mistake at height is costly. Every job runs with hot-work permits, a person assigned to watch for fire, and fall-arrest rigging for anyone working at height. The load is supported with slings before any cutting begins.
                      </p>
                    </div>

                    {/* SECTION: Steel Erection Cost per Sq Ft */}
                    <div style={{
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <SectionEyebrow icon={<Zap size={14} />} text="Transparent Quoting" />
                      <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.85rem'
                      }}>
                        Steel Erection Cost per Sq Ft
                      </h3>
                      <div style={{
                        color: '#475569',
                        fontSize: '0.96rem',
                        lineHeight: 1.75,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem'
                      }}>
                        <p>
                          Steel erection cost per sq ft depends on what the price includes. Labour, lifting equipment, rigging, access to the site and the height of the structure all change the figure, and a quote that leaves some of them out looks cheaper than it really is.
                        </p>
                        <p style={{ fontWeight: 600, color: '#0f172a' }}>
                          Tell us the structure, its height and the site conditions, and we will give you a quote that states clearly what is covered.
                        </p>
                      </div>
                    </div>

                    <CityChips />
                    <div style={{ height: '2.75rem' }} />

                    <ServiceFaqAccordion faqs={ON_SITE_FAQS} openFaq={openFaq} setOpenFaq={setOpenFaq} />

                    <ServiceCtaBox
                      title="Need Our Crew at Your Site?"
                      description="Tell Mahadev Weld where the site is, what needs to be erected or repaired, and when. Call +91 76651 25621 about on site fabrication, and we will plan the crew and the equipment."
                      buttonLabel="Request On-Site Crew"
                      onQuote={openQuote}
                    />
                  </div>
                </div>
              ) : (
                /* STANDARD VIEW FOR OTHER SERVICES */
                <div style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 16px rgba(15,23,42,0.06)'
                }}>

                  {/* Image */}
                  <div style={{ position: 'relative', height: '300px', overflow: 'hidden' }}>
                    <img
                      src={activeService.image}
                      alt={activeService.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{
                      position: 'absolute', inset: 0,
                      background: 'linear-gradient(180deg, transparent 40%, rgba(15,23,42,0.85) 100%)'
                    }} />
                    <div style={{ position: 'absolute', bottom: '1.25rem', left: '1.5rem', right: '1.5rem' }}>
                      <span style={{
                        display: 'inline-block',
                        backgroundColor: 'rgba(255,255,255,0.95)',
                        color: '#ea580c',
                        padding: '0.2rem 0.6rem',
                        borderRadius: '4px',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        marginBottom: '0.5rem'
                      }}>
                        {activeService.subtitle}
                      </span>
                      <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: '#fff', fontWeight: 800, lineHeight: 1.1 }}>
                        {activeService.title}
                      </h2>
                    </div>
                  </div>

                  {/* Content */}
                  <div style={{ padding: '2rem' }}>
                    <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '2rem' }}>
                      {activeService.detailedDescription}
                    </p>

                    <h4 style={{ fontFamily: 'var(--font-heading)', color: '#0f172a', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: 700, marginBottom: '1rem' }}>
                      Key Capabilities
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.6rem', marginBottom: '2rem' }}>
                      {activeService.features.map((feat, idx) => (
                        <div key={idx} style={{
                          display: 'flex', alignItems: 'flex-start', gap: '0.5rem',
                          fontSize: '0.85rem', color: '#334155',
                          padding: '0.65rem 0.9rem',
                          background: '#f8fafc', border: '1px solid #e2e8f0',
                          borderRadius: '7px', transition: 'all 0.2s'
                        }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = '#fed7aa'; e.currentTarget.style.background = '#fff7ed'; }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.background = '#f8fafc'; }}
                        >
                          <CheckCircle2 size={13} color="#ea580c" style={{ flexShrink: 0, marginTop: '2px' }} />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    <h4 style={{ fontFamily: 'var(--font-heading)', color: '#0f172a', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: 700, marginBottom: '1rem' }}>
                      Technical Specifications
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '2rem' }}>
                      {activeService.specs.map((sp, idx) => (
                        <div key={idx} style={{
                          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
                          flexWrap: 'wrap', gap: '0.5rem',
                          padding: '0.85rem 1.1rem',
                          background: idx % 2 === 0 ? '#f8fafc' : '#ffffff',
                          border: '1px solid #e2e8f0',
                          borderRadius: '7px', fontSize: '0.88rem',
                          transition: 'border-color 0.2s'
                        }}
                        onMouseEnter={e => e.currentTarget.style.borderColor = '#fed7aa'}
                        onMouseLeave={e => e.currentTarget.style.borderColor = '#e2e8f0'}
                        >
                          <span style={{ color: '#64748b', fontWeight: 600 }}>{sp.key}</span>
                          <span style={{ color: '#0f172a', fontWeight: 700, textAlign: 'right', maxWidth: '60%' }}>{sp.val}</span>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={openQuote}
                      className="btn-primary"
                      style={{ width: '100%', justifyContent: 'center', padding: '0.85rem', fontSize: '1rem' }}
                    >
                      <Zap size={16} />
                      <span>Request Quote for {activeService.title}</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}

            </div>

          </div>
        </div>
      </section>

      {/* ── ALL SERVICES QUICK GRID ── */}
      <section style={{
        padding: '3.5rem 0',
        backgroundColor: '#ffffff',
        borderTop: '1px solid #e2e8f0'
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.7rem, 3vw, 2.2rem)', fontWeight: 800, color: '#0f172a' }}>
              All <span style={{ color: '#ea580c' }}>{SERVICES_LIST.length} Core Services</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            {SERVICES_LIST.map(s => (
              <div
                key={s.id}
                onClick={() => { handleSelectTab(s.id); window.scrollTo({ top: 300, behavior: 'smooth' }); }}
                style={{
                  backgroundColor: s.id === selectedTab ? '#fff7ed' : '#f8fafc',
                  border: s.id === selectedTab ? '1px solid #fed7aa' : '1px solid #e2e8f0',
                  borderRadius: '11px',
                  padding: '1.25rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={e => { if (s.id !== selectedTab) { e.currentTarget.style.borderColor = '#fed7aa'; e.currentTarget.style.transform = 'translateY(-2px)'; } }}
                onMouseLeave={e => { if (s.id !== selectedTab) { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.transform = 'translateY(0)'; } }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.65rem' }}>
                  <div style={{ background: '#fff7ed', border: '1px solid #fed7aa', padding: '0.45rem', borderRadius: '7px' }}>
                    {getIcon(s.icon)}
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem', color: '#0f172a', fontWeight: 700 }}>{s.title}</h3>
                </div>
                <p style={{ color: '#64748b', fontSize: '0.8rem', lineHeight: '1.5' }}>{s.shortDesc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        @media (max-width: 860px) {
          .services-grid {
            grid-template-columns: 1fr !important;
          }
          .services-grid > div:first-child {
            position: static !important;
            flex-direction: row !important;
            flex-wrap: wrap !important;
            display: flex !important;
          }
        }
      `}</style>
    </div>
  );
}
