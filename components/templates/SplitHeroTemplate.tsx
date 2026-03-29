import React from 'react';
import { PortfolioData } from '../../types';

interface Props { data: PortfolioData; theme?: any; isScrolled?: boolean; isDark?: boolean; }

const SplitHeroTemplate: React.FC<Props> = ({ data }) => {
  const accent = '#e11d48';
  const skills = data.skills?.length ? data.skills : ['Figma', 'Adobe XD', 'React', 'CSS Animation', 'Brand Design', 'Illustration'];
  const projects = data.projects?.length ? data.projects : [
    { id: '1', name: 'Airwave Rebrand', techStack: ['Figma', 'Brand'], description: 'Complete visual identity overhaul for a $50M Series B startup.', imageUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80', link: '#' },
    { id: '2', name: 'Bloom App UI', techStack: ['UI/UX', 'Protopie'], description: 'Mental wellness app UI with 4.9★ rating and 200K downloads.', imageUrl: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?w=800&q=80', link: '#' },
    { id: '3', name: 'Type System', techStack: ['Typography', 'Design Systems'], description: 'Enterprise design system adopted by 6 product teams.', imageUrl: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&q=80', link: '#' },
  ];
  const exps = data.experiences?.length ? data.experiences : [
    { id: '1', company: 'Stripe', role: 'Senior Product Designer', duration: '2022–Present', description: 'Leading design for Stripe Checkout, used by 2M+ merchants globally.' },
    { id: '2', company: 'Airbnb', role: 'Product Designer', duration: '2019–2022', description: 'Redesigned the host onboarding flow, increasing host signups by 35%.' },
  ];

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: '#fff', minHeight: '100vh', color: '#111' }}>
      {/* Sticky split nav */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 100, display: 'grid', gridTemplateColumns: '50% 50%', height: 64 }}>
        <div style={{ background: '#111', display: 'flex', alignItems: 'center', paddingLeft: '3rem' }}>
          <span style={{ color: '#fff', fontWeight: 800, fontSize: 15, letterSpacing: '-0.3px' }}>{data.name?.split(' ')[0] || 'Design'}<span style={{ color: accent }}>.</span></span>
        </div>
        <div style={{ background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: '3rem', borderBottom: '1px solid #f0f0f0', gap: 32 }}>
          {['Work', 'About', 'Contact'].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ fontSize: 12, fontWeight: 600, color: '#888', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{l}</a>
          ))}
        </div>
      </nav>

      {/* Split hero */}
      <div style={{ display: 'grid', gridTemplateColumns: '50% 50%', minHeight: 'calc(100vh - 64px)' }}>
        {/* Left: dark */}
        <div style={{ background: '#111', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '4rem 3rem', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '60%', height: '60%', background: `radial-gradient(ellipse, ${accent}30 0%, transparent 70%)`, pointerEvents: 'none' }} />
          <div style={{ fontSize: 10, fontWeight: 700, color: accent, textTransform: 'uppercase', letterSpacing: '0.3em', marginBottom: 24 }}>Portfolio 2025</div>
          <h1 style={{ fontSize: 'clamp(2.5rem,5vw,4.5rem)', fontWeight: 900, letterSpacing: '-2px', lineHeight: 0.9, color: '#fff', margin: '0 0 24px' }}>
            {data.name || 'Creative\nDesigner'}
          </h1>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' as any, marginBottom: 32 }}>
            {skills.slice(0, 4).map(s => (
              <span key={s} style={{ padding: '6px 14px', border: `1px solid rgba(255,255,255,0.2)`, borderRadius: 50, fontSize: 11, color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>{s}</span>
            ))}
          </div>
          {data.email && <a href={`mailto:${data.email}`} style={{ display: 'inline-block', padding: '14px 28px', background: accent, color: '#fff', borderRadius: 4, fontSize: 13, fontWeight: 700, textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.08em', width: 'fit-content' }}>Get In Touch →</a>}
        </div>
        {/* Right: white */}
        <div style={{ background: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '4rem 3rem', borderLeft: '1px solid #f0f0f0' }}>
          <div style={{ aspectRatio: '4/3', background: `linear-gradient(135deg, #f8f8f8, ${accent}10)`, borderRadius: 8, marginBottom: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80, border: '1px solid #f0f0f0' }}>
            🎨
          </div>
          <div style={{ fontSize: 13, color: '#666', lineHeight: 1.8 }}>{data.bio || 'Senior Product Designer crafting human-centered experiences at the intersection of utility and beauty. 6+ years turning complex problems into intuitive interfaces that people love.'}</div>
          <div style={{ display: 'flex', gap: 16, marginTop: 24 }}>
            {data.linkedin && <a href={`https://linkedin.com/in/${data.linkedin}`} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, fontWeight: 600, color: accent, textDecoration: 'none' }}>LinkedIn ↗</a>}
            {data.github && <a href={`https://github.com/${data.github}`} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, fontWeight: 600, color: '#888', textDecoration: 'none' }}>GitHub ↗</a>}
          </div>
        </div>
      </div>

      {/* Work section — alternating rows */}
      <div id="work" style={{ padding: '6rem 0' }}>
        <div style={{ padding: '0 3rem', marginBottom: 48 }}>
          <h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 900, letterSpacing: '-1.5px', margin: 0 }}>Selected Work</h2>
        </div>
        {projects.map((p, i) => (
          <div key={p.id} style={{ display: 'grid', gridTemplateColumns: i % 2 === 0 ? '1fr 1fr' : '1fr 1fr', borderTop: '1px solid #f0f0f0' }}>
            {i % 2 === 0 ? (
              <>
                <div style={{ background: '#f8f8f8', aspectRatio: '16/9', overflow: 'hidden' }}>
                  {p.imageUrl ? <img src={p.imageUrl} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60, background: `linear-gradient(135deg, #f0f0f0, ${accent}10)` }}>📐</div>}
                </div>
                <div style={{ padding: '4rem 3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div style={{ fontSize: 10, color: '#888', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 12 }}>0{i + 1}</div>
                  <h3 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.5px', margin: '0 0 12px' }}>{p.name}</h3>
                  <p style={{ fontSize: 14, color: '#555', lineHeight: 1.8, margin: '0 0 20px' }}>{p.description}</p>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' as any }}>
                    {(Array.isArray(p.techStack) ? p.techStack : [p.techStack]).map((t: string) => (
                      <span key={t} style={{ fontSize: 11, padding: '5px 12px', border: '1px solid #eee', borderRadius: 50, color: '#555', fontWeight: 500 }}>{t}</span>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <>
                <div style={{ padding: '4rem 3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: '#111', color: '#fff' }}>
                  <div style={{ fontSize: 10, color: accent, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 12 }}>0{i + 1}</div>
                  <h3 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.5px', margin: '0 0 12px' }}>{p.name}</h3>
                  <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, margin: '0 0 20px' }}>{p.description}</p>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {(Array.isArray(p.techStack) ? p.techStack : [p.techStack]).map((t: string) => (
                      <span key={t} style={{ fontSize: 11, padding: '5px 12px', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 50, color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>{t}</span>
                    ))}
                  </div>
                </div>
                <div style={{ background: '#f8f8f8', aspectRatio: '16/9', overflow: 'hidden' }}>
                  {p.imageUrl ? <img src={p.imageUrl} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60 }}>🖼️</div>}
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Experience */}
      <div id="about" style={{ background: '#111', color: '#fff', padding: '5rem 3rem' }}>
        <h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 900, letterSpacing: '-1.5px', margin: '0 0 48px' }}>Experience</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {exps.map((e, i) => (
            <div key={e.id} style={{ borderTop: `2px solid ${i % 2 === 0 ? accent : '#fff'}`, paddingTop: 20 }}>
              <div style={{ fontSize: 11, color: '#888', letterSpacing: '0.1em', marginBottom: 12, textTransform: 'uppercase' }}>{e.duration}</div>
              <h3 style={{ fontSize: 18, fontWeight: 800, margin: '0 0 6px' }}>{e.role}</h3>
              <div style={{ fontSize: 13, color: accent, fontWeight: 600, marginBottom: 12 }}>{e.company}</div>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, margin: 0 }}>{e.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div id="contact" style={{ display: 'grid', gridTemplateColumns: '50% 50%' }}>
        <div style={{ background: accent, padding: '5rem 3rem', color: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h2 style={{ fontSize: 36, fontWeight: 900, letterSpacing: '-1.5px', margin: '0 0 12px' }}>Let's create something remarkable.</h2>
          <p style={{ opacity: 0.85, lineHeight: 1.7, fontSize: 15 }}>Open to senior designer roles and select freelance projects.</p>
        </div>
        <div style={{ background: '#f8f8f8', padding: '5rem 3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16 }}>
          {data.email && <div><div style={{ fontSize: 11, color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>Email</div><a href={`mailto:${data.email}`} style={{ fontSize: 18, fontWeight: 700, color: '#111', textDecoration: 'none' }}>{data.email}</a></div>}
          {data.linkedin && <div><div style={{ fontSize: 11, color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>LinkedIn</div><span style={{ fontSize: 14, color: '#444' }}>linkedin.com/in/{data.linkedin}</span></div>}
        </div>
      </div>
    </div>
  );
};
export default SplitHeroTemplate;
