import React from 'react';
import { PortfolioData } from '../../types';

interface Props { data: PortfolioData; theme?: any; isScrolled?: boolean; isDark?: boolean; }

const ExecutiveDashTemplate: React.FC<Props> = ({ data }) => {
  const accent = '#2563eb';
  const skills = data.skills?.length ? data.skills : ['Strategy', 'Leadership', 'Analytics', 'Product', 'Growth'];
  const exps = data.experiences?.length ? data.experiences : [
    { id: '1', company: 'MegaCorp Inc.', role: 'VP Engineering', duration: '2020–Present', description: 'Led 40-person engineering org scaling from Series B to IPO.' },
    { id: '2', company: 'TechVentures', role: 'Senior Director', duration: '2017–2020', description: 'Rebuilt the data infrastructure processing 10M events/day.' },
  ];
  const projects = data.projects?.length ? data.projects : [
    { id: '1', name: 'Enterprise Platform', techStack: ['React', 'Node'], description: 'Full rebuild of core B2B SaaS serving 200+ enterprise customers.', imageUrl: '', link: '#' },
    { id: '2', name: 'Growth Dashboard', techStack: ['Python', 'D3.js'], description: 'Real-time analytics dashboard reducing reporting time by 80%.', imageUrl: '', link: '#' },
  ];

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: '#f1f5f9', minHeight: '100vh', color: '#0f172a' }}>
      {/* Top bar */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '0 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64, position: 'sticky', top: 0, zIndex: 50, boxShadow: '0 1px 3px rgba(0,0,0,0.07)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 16 }}>
            {(data.name || 'E')[0]}
          </div>
          <span style={{ fontWeight: 700, fontSize: 15, color: '#0f172a' }}>{data.name || 'Executive Portfolio'}</span>
        </div>
        <nav style={{ display: 'flex', gap: 28 }}>
          {['Overview', 'Experience', 'Projects', 'Skills', 'Contact'].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ fontSize: 13, fontWeight: 500, color: '#64748b', textDecoration: 'none', transition: 'color .2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = accent)} onMouseLeave={e => (e.currentTarget.style.color = '#64748b')}>{l}</a>
          ))}
        </nav>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2.5rem 2rem' }}>
        {/* Hero / KPI row */}
        <div id="overview" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 20, marginBottom: 32 }}>
          {[
            { label: 'Years Experience', value: exps.length * 3 + '+', icon: '📈' },
            { label: 'Projects Delivered', value: projects.length * 8 + '+', icon: '🚀' },
            { label: 'Skills Mastered', value: skills.length + '+', icon: '🎯' },
            { label: 'Companies', value: exps.length, icon: '🏢' },
          ].map(k => (
            <div key={k.label} style={{ background: '#fff', borderRadius: 16, padding: '1.5rem 1.5rem', border: '1px solid #e2e8f0', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
              <div style={{ fontSize: 28 }}>{k.icon}</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: accent, lineHeight: 1.1, marginTop: 8 }}>{k.value}</div>
              <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 4, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{k.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* About panel */}
            <div style={{ background: '#fff', borderRadius: 16, padding: '2rem', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <div style={{ width: 4, height: 24, borderRadius: 2, background: accent }} />
                <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>About</h2>
              </div>
              <h1 style={{ fontSize: 28, fontWeight: 800, margin: '0 0 8px', letterSpacing: '-0.5px' }}>{data.name || 'Executive Leader'}</h1>
              <div style={{ fontSize: 14, color: accent, fontWeight: 600, marginBottom: 16, background: `${accent}15`, display: 'inline-block', padding: '4px 12px', borderRadius: 20 }}>{data.title || 'Senior Director'}</div>
              <p style={{ color: '#475569', lineHeight: 1.7, fontSize: 14, margin: 0 }}>{data.bio || 'Results-driven executive with a proven track record of building and scaling high-performance engineering organizations.'}</p>
              <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
                {data.email && <a href={`mailto:${data.email}`} style={{ padding: '10px 20px', background: accent, color: '#fff', borderRadius: 10, fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>Contact Me</a>}
                {data.linkedin && <a href={`https://linkedin.com/in/${data.linkedin}`} target="_blank" rel="noopener noreferrer" style={{ padding: '10px 20px', border: `1.5px solid ${accent}`, color: accent, borderRadius: 10, fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>LinkedIn</a>}
              </div>
            </div>

            {/* Experience */}
            <div id="experience" style={{ background: '#fff', borderRadius: 16, padding: '2rem', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <div style={{ width: 4, height: 24, borderRadius: 2, background: '#8b5cf6' }} />
                <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>Experience</h2>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {exps.map((e, i) => (
                  <div key={e.id} style={{ display: 'flex', gap: 20, paddingBottom: i < exps.length - 1 ? 24 : 0, marginBottom: i < exps.length - 1 ? 24 : 0, borderBottom: i < exps.length - 1 ? '1px solid #f1f5f9' : 'none' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <div style={{ width: 40, height: 40, borderRadius: 10, background: `${accent}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>🏢</div>
                      {i < exps.length - 1 && <div style={{ width: 2, flex: 1, background: '#e2e8f0', marginTop: 8, marginBottom: 0 }} />}
                    </div>
                    <div>
                      <h3 style={{ fontWeight: 700, fontSize: 15, margin: '0 0 3px', color: '#0f172a' }}>{e.role}</h3>
                      <div style={{ fontSize: 13, color: accent, fontWeight: 600, marginBottom: 6 }}>{e.company}</div>
                      <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 500, marginBottom: 8 }}>📅 {e.duration}</div>
                      <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.6, margin: 0 }}>{e.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects */}
            <div id="projects" style={{ background: '#fff', borderRadius: 16, padding: '2rem', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <div style={{ width: 4, height: 24, borderRadius: 2, background: '#10b981' }} />
                <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>Projects</h2>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                {projects.map(p => (
                  <div key={p.id} style={{ border: '1px solid #e2e8f0', borderRadius: 12, padding: '1.25rem', transition: 'all .2s' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = accent; (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 20px ${accent}20`; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#e2e8f0'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}>
                    <h4 style={{ fontWeight: 700, fontSize: 14, margin: '0 0 8px', color: '#0f172a' }}>{p.name}</h4>
                    <p style={{ fontSize: 12, color: '#64748b', lineHeight: 1.6, margin: '0 0 12px' }}>{p.description}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap' as any, gap: 6 }}>
                      {(Array.isArray(p.techStack) ? p.techStack : [p.techStack]).slice(0, 3).map((t: string) => (
                        <span key={t} style={{ fontSize: 10, padding: '3px 8px', borderRadius: 6, background: `${accent}10`, color: accent, fontWeight: 600 }}>{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Skills */}
            <div id="skills" style={{ background: '#fff', borderRadius: 16, padding: '1.5rem', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <div style={{ width: 4, height: 20, borderRadius: 2, background: '#f59e0b' }} />
                <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>Core Skills</h2>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {skills.slice(0, 8).map((s, i) => (
                  <div key={s}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                      <span style={{ fontSize: 12, fontWeight: 600, color: '#374151' }}>{s}</span>
                      <span style={{ fontSize: 11, color: '#94a3b8' }}>{85 + (i % 3) * 5}%</span>
                    </div>
                    <div style={{ height: 6, borderRadius: 3, background: '#f1f5f9', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${85 + (i % 3) * 5}%`, borderRadius: 3, background: `linear-gradient(90deg, ${accent}, #7c3aed)`, transition: 'width 1s ease' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact card */}
            <div id="contact" style={{ background: `linear-gradient(135deg, ${accent}, #7c3aed)`, borderRadius: 16, padding: '1.5rem', color: '#fff' }}>
              <h3 style={{ fontWeight: 700, fontSize: 16, margin: '0 0 12px' }}>Let's Connect</h3>
              {data.email && <div style={{ fontSize: 13, opacity: 0.9, marginBottom: 8 }}>📧 {data.email}</div>}
              {data.linkedin && <div style={{ fontSize: 13, opacity: 0.9, marginBottom: 16 }}>💼 linkedin.com/in/{data.linkedin}</div>}
              <a href={`mailto:${data.email}`} style={{ display: 'block', textAlign: 'center', padding: '10px', background: 'rgba(255,255,255,0.2)', borderRadius: 10, fontSize: 13, fontWeight: 600, color: '#fff', textDecoration: 'none', backdropFilter: 'blur(10px)' }}>Send Message</a>
            </div>

            {/* Tags */}
            <div style={{ background: '#fff', borderRadius: 16, padding: '1.5rem', border: '1px solid #e2e8f0' }}>
              <h3 style={{ fontWeight: 700, fontSize: 14, margin: '0 0 12px', color: '#374151' }}>Technology Tags</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap' as any, gap: 8 }}>
                {skills.map(s => (
                  <span key={s} style={{ fontSize: 11, padding: '5px 10px', borderRadius: 20, background: '#f8fafc', border: '1px solid #e2e8f0', color: '#475569', fontWeight: 500 }}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ExecutiveDashTemplate;
