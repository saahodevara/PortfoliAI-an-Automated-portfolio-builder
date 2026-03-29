import React from 'react';
import { PortfolioData } from '../../types';

interface Props { data: PortfolioData; theme?: any; isScrolled?: boolean; isDark?: boolean; }

const AgencyBoldTemplate: React.FC<Props> = ({ data }) => {
  const accent = '#ff4d00';
  const skills = data.skills?.length ? data.skills : ['Brand Strategy', 'Web Design', 'Digital Marketing', 'UX/UI', 'Motion', 'Copy'];
  const projects = data.projects?.length ? data.projects : [
    { id: '1', name: 'Brand Overhaul', techStack: ['Strategy', 'Figma'], description: 'Full identity refresh for a fortune 500 company.', imageUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80', link: '#' },
    { id: '2', name: 'E-Commerce Launch', techStack: ['Shopify', 'React'], description: '7-figure launch campaign for a DTC skincare brand.', imageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80', link: '#' },
    { id: '3', name: 'Campaign — Rise', techStack: ['Social', 'Video'], description: 'Award-winning social campaign reaching 10M+ impressions.', imageUrl: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80', link: '#' },
    { id: '4', name: 'SaaS Dashboard', techStack: ['React', 'Tailwind'], description: 'Product redesign increasing activation by 42%.', imageUrl: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80', link: '#' },
  ];
  const exps = data.experiences?.length ? data.experiences : [
    { id: '1', company: 'Apex Studio', role: 'Creative Director', duration: '2021–Present', description: 'Leading a 15-person creative team delivering world-class brand identities.' },
    { id: '2', company: 'Ogilvy', role: 'Senior Art Director', duration: '2018–2021', description: 'Directed campaigns for Nike, P&G, and Unilever global markets.' },
  ];

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: '#0a0a0a', minHeight: '100vh', color: '#fff', overflowX: 'hidden' }}>
      {/* Nav */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.5rem 3rem', backdropFilter: 'blur(20px)', background: 'rgba(10,10,10,0.8)' }}>
        <span style={{ fontWeight: 900, fontSize: 18, letterSpacing: '-0.5px', color: '#fff' }}>{data.name?.split(' ')[0] || 'AGENCY'}<span style={{ color: accent }}>.</span></span>
        <div style={{ display: 'flex', gap: 40 }}>
          {['Work', 'About', 'Services', 'Contact'].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ fontSize: 12, fontWeight: 600, color: '#888', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.1em', transition: 'color .2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#fff')} onMouseLeave={e => (e.currentTarget.style.color = '#888')}>{l}</a>
          ))}
        </div>
        <a href={`mailto:${data.email}`} style={{ padding: '10px 24px', background: accent, borderRadius: 4, fontSize: 12, fontWeight: 700, color: '#fff', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Hire Us</a>
      </nav>

      {/* Hero */}
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '0 3rem', paddingTop: 80, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-20%', right: '-10%', width: '60vw', height: '80vh', background: `radial-gradient(ellipse at center, ${accent}25 0%, transparent 65%)`, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '10%', left: '-5%', width: '30vw', height: '40vh', background: `radial-gradient(ellipse at center, #8b5cf630 0%, transparent 70%)`, pointerEvents: 'none' }} />
        <div style={{ maxWidth: 900, position: 'relative' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: accent, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 24 }}>— Creative Studio</div>
          <h1 style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', fontWeight: 900, lineHeight: 0.95, letterSpacing: '-3px', margin: 0 }}>
            {data.name || 'We Build'}<br />
            <span style={{ WebkitTextStroke: `2px ${accent}`, color: 'transparent' }}>Bold Brands.</span>
          </h1>
          <p style={{ maxWidth: 520, marginTop: 32, lineHeight: 1.7, color: '#888', fontSize: 16 }}>
            {data.bio || 'Award-winning creative agency crafting compelling brand identities, digital experiences, and campaigns that move culture.'}
          </p>
          <div style={{ display: 'flex', gap: 16, marginTop: 40 }}>
            <a href="#work" style={{ padding: '16px 36px', background: accent, color: '#fff', borderRadius: 4, fontWeight: 700, fontSize: 13, textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.1em' }}>View Work</a>
            <a href="#contact" style={{ padding: '16px 36px', border: '1.5px solid #333', color: '#fff', borderRadius: 4, fontWeight: 700, fontSize: 13, textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.1em', backdropFilter: 'blur(10px)' }}>Get In Touch</a>
          </div>
          <div style={{ display: 'flex', gap: 48, marginTop: 60 }}>
            {[['15+', 'Awards'], ['200+', 'Clients'], ['8', 'Years'], ['98%', 'Retention']].map(([val, lab]) => (
              <div key={lab}>
                <div style={{ fontSize: 28, fontWeight: 900, color: '#fff' }}>{val}</div>
                <div style={{ fontSize: 11, color: '#555', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 4 }}>{lab}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Work grid */}
      <div id="work" style={{ padding: '6rem 3rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48 }}>
          <h2 style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, letterSpacing: '-2px', margin: 0 }}>Selected<br /><span style={{ color: accent }}>Work</span></h2>
          <span style={{ fontSize: 12, color: '#555', textTransform: 'uppercase', letterSpacing: '0.15em' }}>— {projects.length} Projects</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {projects.map((p, i) => (
            <div key={p.id} style={{ position: 'relative', borderRadius: 8, overflow: 'hidden', aspectRatio: i % 3 === 0 ? '16/9' : '4/3', cursor: 'pointer', background: '#111' }}
              onMouseEnter={e => (e.currentTarget.querySelector('.overlay') as HTMLElement).style.opacity = '1'}
              onMouseLeave={e => (e.currentTarget.querySelector('.overlay') as HTMLElement).style.opacity = '0'}>
              {p.imageUrl && <img src={p.imageUrl} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7, transition: 'transform .5s', transform: 'scale(1)' }} />}
              {!p.imageUrl && <div style={{ width: '100%', height: 260, background: `linear-gradient(135deg, #1a1a1a, #${(i * 111).toString(16).padStart(6,'0').slice(0,6)})` }} />}
              <div className="overlay" style={{ position: 'absolute', inset: 0, background: `linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 50%)`, opacity: 0, transition: 'opacity .3s', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '1.5rem' }}>
                <h3 style={{ fontWeight: 800, fontSize: 18, margin: '0 0 6px' }}>{p.name}</h3>
                <p style={{ fontSize: 13, color: '#ccc', margin: '0 0 12px' }}>{p.description}</p>
                <div style={{ display: 'flex', gap: 8 }}>
                  {(Array.isArray(p.techStack) ? p.techStack : [p.techStack]).map((t: string) => (
                    <span key={t} style={{ fontSize: 11, padding: '3px 10px', borderRadius: 20, background: `${accent}30`, color: accent, fontWeight: 600, border: `1px solid ${accent}50` }}>{t}</span>
                  ))}
                </div>
              </div>
              <div style={{ position: 'absolute', top: 16, right: 16, fontSize: 11, color: '#888', fontFamily: 'monospace' }}>0{i + 1}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Services */}
      <div id="services" style={{ padding: '6rem 3rem', background: '#0f0f0f', borderTop: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a' }}>
        <h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 900, letterSpacing: '-1.5px', margin: '0 0 48px' }}>What We <span style={{ color: accent }}>Do</span></h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {skills.slice(0, 6).map((s, i) => (
            <div key={s} style={{ padding: '2rem', border: '1px solid #1e1e1e', borderRadius: 8, cursor: 'default', transition: 'all .3s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = accent; (e.currentTarget as HTMLElement).style.background = `${accent}08`; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#1e1e1e'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}>
              <div style={{ fontSize: 32, marginBottom: 16 }}>{['🎨', '💻', '📈', '🎬', '✍️', '🚀'][i] || '⚡'}</div>
              <h3 style={{ fontWeight: 700, fontSize: 16, margin: '0 0 8px' }}>{s}</h3>
              <p style={{ fontSize: 13, color: '#555', lineHeight: 1.6, margin: 0 }}>World-class {s.toLowerCase()} services tailored to your business goals.</p>
            </div>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div id="about" style={{ padding: '6rem 3rem' }}>
        <h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 900, letterSpacing: '-1.5px', margin: '0 0 48px' }}>Our <span style={{ color: accent }}>Story</span></h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {exps.map(e => (
            <div key={e.id} style={{ background: '#0f0f0f', border: '1px solid #1e1e1e', borderRadius: 8, padding: '2rem' }}>
              <div style={{ fontSize: 11, color: accent, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>{e.duration}</div>
              <h3 style={{ fontWeight: 800, fontSize: 18, margin: '0 0 6px' }}>{e.role}</h3>
              <div style={{ fontSize: 13, color: '#666', marginBottom: 12 }}>{e.company}</div>
              <p style={{ fontSize: 13, color: '#888', lineHeight: 1.7, margin: 0 }}>{e.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div id="contact" style={{ padding: '6rem 3rem', background: '#0f0f0f', textAlign: 'center' }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: accent, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 20 }}>— Get In Touch</div>
        <h2 style={{ fontSize: 'clamp(2.5rem,6vw,5rem)', fontWeight: 900, letterSpacing: '-2px', margin: '0 0 24px' }}>Start a Project</h2>
        <p style={{ fontSize: 16, color: '#555', maxWidth: 500, margin: '0 auto 40px' }}>Ready to create something extraordinary together?</p>
        {data.email && <a href={`mailto:${data.email}`} style={{ display: 'inline-block', padding: '18px 48px', background: accent, color: '#fff', borderRadius: 4, fontWeight: 800, fontSize: 14, textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{data.email}</a>}
      </div>
    </div>
  );
};
export default AgencyBoldTemplate;
