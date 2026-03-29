import React from 'react';
import { PortfolioData } from '../../types';

interface Props { data: PortfolioData; theme?: any; isScrolled?: boolean; isDark?: boolean; }

const NavyProTemplate: React.FC<Props> = ({ data }) => {
  const navy = '#0f2554';
  const gold = '#c9a84c';
  const skills = data.skills?.length ? data.skills : ['Corporate Law', 'M&A', 'Real Estate', 'Contract Review', 'Due Diligence', 'Litigation'];
  const exps = data.experiences?.length ? data.experiences : [
    { id: '1', company: 'Sullivan & Cromwell LLP', role: 'Senior Associate', duration: '2019–Present', description: 'Led transactions exceeding $500M in total deal value across technology and healthcare sectors.' },
    { id: '2', company: 'Clifford Chance', role: 'Associate', duration: '2015–2019', description: 'Advised on cross-border M&A transactions and regulatory compliance across 12 jurisdictions.' },
  ];
  const projects = data.projects?.length ? data.projects : [
    { id: '1', name: 'Mergers & Acquisitions', techStack: ['M&A', 'Due Diligence'], description: 'Advised on $1.2B acquisition of mid-market pharma company.', imageUrl: '', link: '#' },
    { id: '2', name: 'Real Estate Portfolio', techStack: ['Real Estate', 'Contracts'], description: 'Structured and negotiated 40+ commercial lease agreements.', imageUrl: '', link: '#' },
    { id: '3', name: 'IPO Compliance', techStack: ['SEC', 'Regulatory'], description: 'Guided fintech startup through SEC registration and IPO process.', imageUrl: '', link: '#' },
  ];

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: '#f8f6f0', minHeight: '100vh', color: navy }}>
      {/* Header band */}
      <div style={{ background: navy, color: '#fff', position: 'sticky', top: 0, zIndex: 50, borderBottom: `3px solid ${gold}` }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 2.5rem' }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 17, letterSpacing: 1 }}>{data.name || 'Attorney at Law'}</div>
            <div style={{ fontSize: 11, color: gold, letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: 2 }}>{data.title || 'Senior Legal Counsel'}</div>
          </div>
          <nav style={{ display: 'flex', gap: 32 }}>
            {['Practice', 'Experience', 'Credentials', 'Contact'].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} style={{ fontSize: 12, fontWeight: 500, color: 'rgba(255,255,255,0.7)', textDecoration: 'none', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{l}</a>
            ))}
          </nav>
          {data.email && <a href={`mailto:${data.email}`} style={{ padding: '8px 20px', background: gold, color: navy, borderRadius: 2, fontSize: 12, fontWeight: 700, textDecoration: 'none', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Consult</a>}
        </div>
      </div>

      {/* Hero strip */}
      <div style={{ background: `linear-gradient(135deg, ${navy} 0%, #1a3a7a 100%)`, color: '#fff', padding: '5rem 2.5rem' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 380px', gap: 60, alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 11, color: gold, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 20 }}>Established Practice</div>
            <h1 style={{ fontSize: 'clamp(2rem,4vw,3.5rem)', fontWeight: 700, lineHeight: 1.1, margin: '0 0 24px', letterSpacing: '-0.5px' }}>{data.name || 'Professional Excellence'}</h1>
            <p style={{ lineHeight: 1.9, color: 'rgba(255,255,255,0.75)', fontSize: 16, margin: '0 0 36px', fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
              {data.bio || 'Dedicated legal professional with over a decade of experience in corporate transactions, regulatory compliance, and dispute resolution across global markets.'}
            </p>
            <div style={{ display: 'flex', gap: 8 }}>
              {[['15+', 'Years Experience'], ['$2B+', 'Deal Value'], ['200+', 'Cases Won']].map(([val, lab]) => (
                <div key={lab} style={{ padding: '16px 24px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 4, textAlign: 'center' }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: gold }}>{val}</div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 4, fontFamily: "'Inter', sans-serif" }}>{lab}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.05)', border: `1px solid ${gold}40`, borderRadius: 4, padding: '2rem' }}>
            <div style={{ fontSize: 12, color: gold, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 20, fontFamily: "'Inter', sans-serif" }}>Areas of Practice</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {skills.slice(0, 6).map(s => (
                <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: "'Inter', sans-serif", fontSize: 13 }}>
                  <div style={{ width: 6, height: 6, background: gold, borderRadius: 1, flexShrink: 0 }} />
                  <span style={{ color: 'rgba(255,255,255,0.85)' }}>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '4rem 2.5rem' }}>
        {/* Experience */}
        <div id="experience" style={{ marginBottom: '4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 36 }}>
            <div style={{ width: 40, height: 1, background: gold }} />
            <h2 style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', margin: 0, color: gold, fontFamily: "'Inter', sans-serif" }}>Professional History</h2>
            <div style={{ flex: 1, height: 1, background: `${gold}30` }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {exps.map((e, i) => (
              <div key={e.id} style={{ display: 'grid', gridTemplateColumns: '200px 1fr', borderTop: `1px solid ${navy}15`, padding: '2rem 0' }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: navy, fontFamily: "'Inter', sans-serif" }}>{e.company}</div>
                  <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 4, fontFamily: "'Inter', sans-serif", letterSpacing: '0.05em' }}>{e.duration}</div>
                </div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 10 }}>{e.role}</div>
                  <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.8, margin: 0, fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>{e.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Practice areas / projects */}
        <div id="practice" style={{ marginBottom: '4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 36 }}>
            <div style={{ width: 40, height: 1, background: gold }} />
            <h2 style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', margin: 0, color: gold, fontFamily: "'Inter', sans-serif" }}>Notable Matters</h2>
            <div style={{ flex: 1, height: 1, background: `${gold}30` }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {projects.map((p, i) => (
              <div key={p.id} style={{ background: '#fff', border: `1px solid ${navy}10`, borderTop: `3px solid ${i % 2 === 0 ? navy : gold}`, borderRadius: '0 0 4px 4px', padding: '1.5rem' }}>
                <h3 style={{ fontWeight: 700, fontSize: 15, margin: '0 0 10px', letterSpacing: '-0.3px' }}>{p.name}</h3>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.7, margin: '0 0 16px', fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>{p.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap' as any, gap: 6 }}>
                  {(Array.isArray(p.techStack) ? p.techStack : [p.techStack]).map((t: string) => (
                    <span key={t} style={{ fontSize: 10, padding: '3px 10px', border: `1px solid ${navy}30`, borderRadius: 2, color: navy, fontFamily: "'Inter', sans-serif", letterSpacing: '0.05em', textTransform: 'uppercase' }}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Credentials */}
        <div id="credentials" style={{ background: navy, color: '#fff', borderRadius: 4, padding: '3rem', marginBottom: '4rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          <div>
            <div style={{ fontSize: 11, color: gold, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 20, fontFamily: "'Inter', sans-serif" }}>Skills & Expertise</div>
            <div style={{ columns: 2, gap: 12 }}>
              {skills.map(s => (
                <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, fontFamily: "'Inter', sans-serif", fontSize: 13, breakInside: 'avoid' }}>
                  <div style={{ width: 4, height: 4, background: gold, borderRadius: '50%', flexShrink: 0 }} />
                  <span style={{ color: 'rgba(255,255,255,0.8)' }}>{s}</span>
                </div>
              ))}
            </div>
          </div>
          <div id="contact">
            <div style={{ fontSize: 11, color: gold, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 20, fontFamily: "'Inter', sans-serif" }}>Contact</div>
            {data.email && <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 10, fontFamily: "'Inter', sans-serif" }}>📧 {data.email}</div>}
            {data.phone && <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 10, fontFamily: "'Inter', sans-serif" }}>📞 {data.phone}</div>}
            {data.location && <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 20, fontFamily: "'Inter', sans-serif" }}>📍 {data.location}</div>}
            {data.email && <a href={`mailto:${data.email}`} style={{ display: 'inline-block', padding: '12px 28px', background: gold, color: navy, borderRadius: 2, fontSize: 13, fontWeight: 700, textDecoration: 'none', fontFamily: "'Inter', sans-serif", letterSpacing: '0.05em', textTransform: 'uppercase' }}>Request Consultation</a>}
          </div>
        </div>
      </div>
    </div>
  );
};
export default NavyProTemplate;
