import React from 'react';
import { PortfolioData } from '../../types';

interface Props { data: PortfolioData; theme?: any; isScrolled?: boolean; isDark?: boolean; }

const SoftGradientTemplate: React.FC<Props> = ({ data }) => {
  const accent = '#7c3aed';
  const accent2 = '#ec4899';
  const skills = data.skills?.length ? data.skills : ['React', 'JavaScript', 'Node.js', 'Python', 'Figma', 'AWS', 'Docker', 'TypeScript'];
  const projects = data.projects?.length ? data.projects : [
    { id: '1', name: 'UniConnect App', techStack: ['React Native', 'Firebase'], description: 'Campus social platform with 5000+ student users.', imageUrl: '', link: '#' },
    { id: '2', name: 'AI Lecture Notes', techStack: ['Python', 'OpenAI'], description: 'Auto-summarizes lecture recordings into structured notes.', imageUrl: '', link: '#' },
    { id: '3', name: 'Portfolio Generator', techStack: ['Next.js', 'Vercel'], description: 'One-click portfolio builder for students.', imageUrl: '', link: '#' },
  ];
  const exps = data.experiences?.length ? data.experiences : [
    { id: '1', company: 'Google', role: 'SWE Intern', duration: 'Summer 2024', description: 'Built feature for Google Search impacting 50M+ users.' },
    { id: '2', company: 'Startup X', role: 'Product Intern', duration: 'Winter 2023', description: 'Shipped 3 product features used by 10K DAU.' },
  ];

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: '#fafafa', minHeight: '100vh', color: '#1a1a2e' }}>
      {/* Gradient header bg */}
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: '50vh', background: `linear-gradient(135deg, ${accent}15 0%, ${accent2}10 50%, transparent 100%)`, pointerEvents: 'none', zIndex: 0 }} />

      {/* Nav */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 2.5rem', backdropFilter: 'blur(20px)', background: 'rgba(250,250,250,0.85)', borderBottom: '1px solid rgba(124,58,237,0.1)' }}>
        <div style={{ fontWeight: 800, fontSize: 16, background: `linear-gradient(135deg, ${accent}, ${accent2})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          {data.name || 'Portfolio'}
        </div>
        <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {['About', 'Projects', 'Skills', 'Contact'].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ fontSize: 13, fontWeight: 500, color: '#64748b', textDecoration: 'none' }}>{l}</a>
          ))}
          {data.email && (
            <a href={`mailto:${data.email}`} style={{ padding: '8px 20px', background: `linear-gradient(135deg, ${accent}, ${accent2})`, borderRadius: 50, fontSize: 12, fontWeight: 600, color: '#fff', textDecoration: 'none' }}>Hire Me ✨</a>
          )}
        </div>
      </nav>

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '3rem 2rem', position: 'relative', zIndex: 1 }}>
        {/* Hero */}
        <div id="about" style={{ textAlign: 'center', paddingTop: '3rem', paddingBottom: '4rem' }}>
          <div style={{ width: 100, height: 100, borderRadius: '50%', background: `linear-gradient(135deg, ${accent}, ${accent2})`, margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, color: '#fff', fontWeight: 800, boxShadow: `0 8px 32px ${accent}40` }}>
            {(data.name || 'S')[0]}
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: accent, marginBottom: 12 }}>
            👋 Hi, I'm
          </div>
          <h1 style={{ fontSize: 'clamp(2.5rem,6vw,4rem)', fontWeight: 900, letterSpacing: '-1.5px', margin: '0 0 12px', background: `linear-gradient(135deg, #1a1a2e, ${accent})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {data.name || 'Your Name'}
          </h1>
          <div style={{ fontSize: 16, color: '#64748b', fontWeight: 500, marginBottom: 20 }}>{data.title || 'Software Engineer & Builder'}</div>
          <p style={{ maxWidth: 560, margin: '0 auto 32px', color: '#94a3b8', lineHeight: 1.8, fontSize: 15 }}>{data.bio || 'Turning ideas into beautiful digital products. Currently looking for full-time opportunities in software engineering.'}</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            {data.email && <a href={`mailto:${data.email}`} style={{ padding: '12px 28px', background: `linear-gradient(135deg, ${accent}, ${accent2})`, color: '#fff', borderRadius: 50, fontWeight: 600, fontSize: 13, textDecoration: 'none', boxShadow: `0 4px 20px ${accent}40` }}>Let's Talk 💬</a>}
            {data.github && <a href={`https://github.com/${data.github}`} target="_blank" rel="noopener noreferrer" style={{ padding: '12px 28px', border: `2px solid ${accent}30`, color: accent, borderRadius: 50, fontWeight: 600, fontSize: 13, textDecoration: 'none', background: 'rgba(124,58,237,0.05)' }}>GitHub 🐙</a>}
          </div>
        </div>

        {/* Skills */}
        <div id="skills" style={{ marginBottom: '4rem' }}>
          <h2 style={{ textAlign: 'center', fontSize: 28, fontWeight: 800, letterSpacing: '-0.5px', margin: '0 0 8px' }}>Skills & Tools</h2>
          <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: 14, marginBottom: 32 }}>What I work with</p>
          <div style={{ display: 'flex', flexWrap: 'wrap' as any, gap: 12, justifyContent: 'center' }}>
            {skills.map((s, i) => (
              <div key={s} style={{ padding: '10px 22px', borderRadius: 50, background: i % 3 === 0 ? `linear-gradient(135deg, ${accent}15, ${accent}05)` : i % 3 === 1 ? `linear-gradient(135deg, ${accent2}15, ${accent2}05)` : '#f1f5f9', border: `1.5px solid ${i % 3 === 0 ? accent + '30' : i % 3 === 1 ? accent2 + '30' : '#e2e8f0'}`, fontSize: 13, fontWeight: 600, color: i % 3 === 0 ? accent : i % 3 === 1 ? accent2 : '#475569' }}>
                {s}
              </div>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div id="projects" style={{ marginBottom: '4rem' }}>
          <h2 style={{ textAlign: 'center', fontSize: 28, fontWeight: 800, letterSpacing: '-0.5px', margin: '0 0 8px' }}>Projects</h2>
          <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: 14, marginBottom: 32 }}>Things I've built</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            {projects.map((p, i) => (
              <div key={p.id} style={{ background: '#fff', borderRadius: 20, overflow: 'hidden', border: '1px solid #f0f0f0', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', transition: 'all .3s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLElement).style.boxShadow = `0 12px 40px ${accent}20`; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 24px rgba(0,0,0,0.06)'; }}>
                <div style={{ height: 140, background: `linear-gradient(135deg, ${[`${accent}30,${accent2}20`, `${accent2}30,${accent}20`, `${accent}20,#06b6d420`][i % 3]})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48 }}>
                  {['🚀', '🤖', '💡', '🎨'][i % 4]}
                </div>
                <div style={{ padding: '1.25rem' }}>
                  <h3 style={{ fontWeight: 700, fontSize: 16, margin: '0 0 8px', color: '#1a1a2e' }}>{p.name}</h3>
                  <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.6, margin: '0 0 12px' }}>{p.description}</p>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' as any }}>
                    {(Array.isArray(p.techStack) ? p.techStack : [p.techStack]).slice(0, 3).map((t: string) => (
                      <span key={t} style={{ fontSize: 10, padding: '4px 10px', borderRadius: 50, background: `${accent}10`, color: accent, fontWeight: 600 }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div style={{ marginBottom: '4rem' }}>
          <h2 style={{ textAlign: 'center', fontSize: 28, fontWeight: 800, letterSpacing: '-0.5px', margin: '0 0 8px' }}>Experience</h2>
          <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: 14, marginBottom: 32 }}>Where I've worked</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {exps.map((e, i) => (
              <div key={e.id} style={{ background: '#fff', border: `1px solid ${i % 2 === 0 ? accent + '20' : accent2 + '20'}`, borderLeft: `4px solid ${i % 2 === 0 ? accent : accent2}`, borderRadius: '0 16px 16px 0', padding: '1.5rem', display: 'flex', gap: 20 }}>
                <div style={{ flexShrink: 0 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: i % 2 === 0 ? `${accent}15` : `${accent2}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>
                    {i % 2 === 0 ? '🏢' : '🚀'}
                  </div>
                </div>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: 15, margin: '0 0 4px', color: '#1a1a2e' }}>{e.role}</h3>
                  <div style={{ fontSize: 13, color: i % 2 === 0 ? accent : accent2, fontWeight: 600, marginBottom: 4 }}>{e.company}</div>
                  <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 8 }}>📅 {e.duration}</div>
                  <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.6, margin: 0 }}>{e.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div id="contact" style={{ background: `linear-gradient(135deg, ${accent}, ${accent2})`, borderRadius: 24, padding: '3rem', textAlign: 'center', color: '#fff' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>✉️</div>
          <h2 style={{ fontSize: 28, fontWeight: 800, margin: '0 0 12px' }}>Let's Build Together</h2>
          <p style={{ opacity: 0.85, marginBottom: 28, fontSize: 15 }}>Open to full-time roles, internships, and creative collaborations.</p>
          {data.email && <a href={`mailto:${data.email}`} style={{ display: 'inline-block', padding: '14px 36px', background: '#fff', borderRadius: 50, fontSize: 14, fontWeight: 700, color: accent, textDecoration: 'none' }}>{data.email}</a>}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginTop: 24 }}>
            {data.github && <a href={`https://github.com/${data.github}`} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', textDecoration: 'none' }}>GitHub</a>}
            {data.linkedin && <a href={`https://linkedin.com/in/${data.linkedin}`} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', textDecoration: 'none' }}>LinkedIn</a>}
          </div>
        </div>
      </div>
    </div>
  );
};
export default SoftGradientTemplate;
