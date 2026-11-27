'use client';

import React, { useState, useEffect } from 'react';
import { SERVICES_LIST, COMPANY_INFO } from '../../data/companyData';
import { useModal } from '../../context/ModalContext';
import {
  Flame, CheckCircle2, ArrowRight, Wrench, Warehouse, Compass,
  Factory, ShieldAlert, Sparkles, Truck, Zap, ChevronDown,
  MapPin, ShieldCheck, Hammer, AlertTriangle, Layers, Phone, HelpCircle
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

export default function ServicesPage() {
  const [selectedTab, setSelectedTab] = useState(SERVICES_LIST[0].id);
  const [openFaq, setOpenFaq] = useState(0);
  const { openQuote } = useModal();

  useEffect(() => {
    // If there is a hash like #demolition-work in URL, switch to that tab
    if (typeof window !== 'undefined' && window.location.hash) {
      const hash = window.location.hash.replace('#', '');
      if (SERVICES_LIST.some(s => s.id === hash)) {
        setSelectedTab(hash);
      }
    }
  }, []);

  const activeService = SERVICES_LIST.find(s => s.id === selectedTab) || SERVICES_LIST[0];

  const demolitionFaqs = [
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
            Specializing in demolition work, industrial fabrication, structural sheds, domes, toll plazas, and customized metal works in Rajasthan.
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
                    onClick={() => setSelectedTab(s.id)}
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
                  {/* Hero Image Header */}
                  <div style={{ position: 'relative', height: '320px', overflow: 'hidden' }}>
                    <img
                      src="/images/demolition_work.jpg"
                      alt="Demolition Work in Rajasthan: Industrial, Factory & Old Building Demolition"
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
                        Demolition Services in Rajasthan
                      </span>
                      <h2 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: 'clamp(1.5rem, 3.2vw, 2.2rem)',
                        color: '#ffffff',
                        fontWeight: 800,
                        lineHeight: 1.2
                      }}>
                        Demolition Work in Rajasthan: Industrial, Factory & Old Building Demolition
                      </h2>
                    </div>
                  </div>

                  {/* Body Content */}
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
                        Demolition work looks simple from the road: knock it down, haul it away. On an actual site it rarely is. Old factory sheds hang on rusted bolts, plants still have machinery fixed to the floor, and a building beside a working road leaves very little room for mistakes.
                      </p>
                      <p>
                        Mahadev Weld provides demolition services in Rajasthan from our own workshop at Khudala in Pali district. We have done heavy steel work for over 15 years, so we know how a structure holds itself up. That is what tells us where to cut first, and what to leave standing until last.
                      </p>
                    </div>

                    {/* SECTION: Our Demolition Services */}
                    <div style={{ marginBottom: '2.75rem' }}>
                      <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        color: '#ea580c',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '1.5px',
                        marginBottom: '0.4rem'
                      }}>
                        <Hammer size={14} />
                        <span>Scope of Work</span>
                      </div>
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
                        {/* Industrial Demolition Services */}
                        <div style={{
                          backgroundColor: '#f8fafc',
                          border: '1px solid #e2e8f0',
                          borderRadius: '10px',
                          padding: '1.5rem',
                          borderLeft: '4px solid #ea580c'
                        }}>
                          <h4 style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '1.15rem',
                            fontWeight: 700,
                            color: '#0f172a',
                            marginBottom: '0.65rem'
                          }}>
                            Industrial Demolition Services
                          </h4>
                          <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.65 }}>
                            Our industrial demolition services cover old plants, processing units, storage sheds and workshops that are no longer in use. We bring the structure down, clear out heavy equipment and leave the plot ready for the next stage. The same crew also handles plant demolition services where machinery needs to be cut loose before the building itself can go.
                          </p>
                        </div>

                        {/* Factory Demolition Services */}
                        <div style={{
                          backgroundColor: '#f8fafc',
                          border: '1px solid #e2e8f0',
                          borderRadius: '10px',
                          padding: '1.5rem',
                          borderLeft: '4px solid #0284c7'
                        }}>
                          <h4 style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '1.15rem',
                            fontWeight: 700,
                            color: '#0f172a',
                            marginBottom: '0.65rem'
                          }}>
                            Factory Demolition Services
                          </h4>
                          <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.65 }}>
                            A factory usually means a steel frame, roof sheeting, a crane gantry and machine foundations all in one place. For factory demolition services we work in stages: roof and cladding first, then purlins and trusses, then columns. Nothing comes down in an order we did not plan.
                          </p>
                        </div>

                        {/* Building Demolition Services and Old Building Demolition */}
                        <div style={{
                          backgroundColor: '#f8fafc',
                          border: '1px solid #e2e8f0',
                          borderRadius: '10px',
                          padding: '1.5rem',
                          borderLeft: '4px solid #d97706'
                        }}>
                          <h4 style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '1.15rem',
                            fontWeight: 700,
                            color: '#0f172a',
                            marginBottom: '0.65rem'
                          }}>
                            Building Demolition Services and Old Building Demolition
                          </h4>
                          <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.65 }}>
                            Before any old building demolition, we check what is carrying what, and what is shared with the structure next door. Building demolition services in a tight space are done in sections, with the load supported at every step, so the job does not turn into a risk for the neighbours.
                          </p>
                        </div>

                        {/* Controlled Demolition Services */}
                        <div style={{
                          backgroundColor: '#f8fafc',
                          border: '1px solid #e2e8f0',
                          borderRadius: '10px',
                          padding: '1.5rem',
                          borderLeft: '4px solid #16a34a'
                        }}>
                          <h4 style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '1.15rem',
                            fontWeight: 700,
                            color: '#0f172a',
                            marginBottom: '0.65rem'
                          }}>
                            Controlled Demolition Services
                          </h4>
                          <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.65 }}>
                            Controlled demolition services mean the structure comes down in the sequence we choose, not the one gravity picks. We use this approach wherever there is a working building, a road or live equipment close by.
                          </p>
                        </div>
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
                      <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        color: '#c2410c',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        marginBottom: '0.4rem'
                      }}>
                        <Layers size={14} />
                        <span>Specialized Expertise</span>
                      </div>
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
                      <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        color: '#ea580c',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '1.5px',
                        marginBottom: '0.4rem'
                      }}>
                        <ShieldCheck size={14} />
                        <span>Step-By-Step Process</span>
                      </div>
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
                        ].map((step, idx) => (
                          <div key={idx} style={{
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
                      <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        color: '#ea580c',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        marginBottom: '0.4rem'
                      }}>
                        <Wrench size={14} />
                        <span>Machinery & Personnel</span>
                      </div>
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
                      <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        color: '#ea580c',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '1.5px',
                        marginBottom: '0.4rem'
                      }}>
                        <MapPin size={14} />
                        <span>Service Coverage</span>
                      </div>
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

                      {/* City pills */}
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {[
                          'Pali', 'Falna', 'Bali', 'Sumerpur',
                          'Jodhpur', 'Udaipur', 'Rajsamand', 'Sirohi', 'Abu Road'
                        ].map((city, idx) => (
                          <span
                            key={idx}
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
                    </div>

                    {/* SECTION: What Decides the Cost of Demolition Work */}
                    <div style={{
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      padding: '1.75rem',
                      marginBottom: '2.75rem'
                    }}>
                      <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        color: '#ea580c',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        marginBottom: '0.4rem'
                      }}>
                        <Zap size={14} />
                        <span>Pricing Clarity</span>
                      </div>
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

                    {/* SECTION: Frequently Asked Questions */}
                    <div style={{ marginBottom: '2.75rem' }}>
                      <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        color: '#ea580c',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '1.5px',
                        marginBottom: '0.4rem'
                      }}>
                        <HelpCircle size={14} />
                        <span>Common Inquiries</span>
                      </div>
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
                        {demolitionFaqs.map((faq, idx) => {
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
                                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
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

                    {/* SECTION: Get Your Demolition Work Quote (CTA) */}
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
                          Get Your Demolition Work Quote
                        </h3>
                        <p style={{
                          color: '#94a3b8',
                          fontSize: '0.96rem',
                          lineHeight: 1.75,
                          marginBottom: '1.5rem',
                          maxWidth: '680px'
                        }}>
                          Planning demolition work in Rajasthan? Call Mahadev Weld on +91 76651 25621, or send us photos of the structure and a few lines about what needs to come down. We will visit the site, tell you what the job really needs and give you a clear quote.
                        </p>

                        <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                          <button
                            onClick={openQuote}
                            className="btn-primary"
                            style={{ padding: '0.75rem 1.5rem', fontSize: '0.96rem' }}
                          >
                            <Zap size={16} />
                            <span>Request Demolition Quote</span>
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
              All <span style={{ color: '#ea580c' }}>8 Core Services</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            {SERVICES_LIST.map(s => (
              <div
                key={s.id}
                onClick={() => { setSelectedTab(s.id); window.scrollTo({ top: 300, behavior: 'smooth' }); }}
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
