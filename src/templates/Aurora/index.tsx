import React from 'react';
import { PortfolioData } from '../../../types';
import { Github, Linkedin, Mail, Twitter, ArrowUpRight, Sparkles, Briefcase, User } from 'lucide-react';

interface AuroraProps {
  data: PortfolioData;
  config: Record<string, any>;
}

export const AuroraTemplate: React.FC<AuroraProps> = ({ data, config }) => {
  const accentHue = config.accentHue || 280;
  const layoutStyle = config.layoutStyle || 'split';

  const accent = `hsl(${accentHue}, 85%, 65%)`;
  const accentDim = `hsl(${accentHue}, 80%, 50%)`;
  const accentGlow = `hsla(${accentHue}, 85%, 65%, 0.25)`;

  const initials = data.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'PF';

  return (
    <div
      className="min-h-screen relative overflow-x-hidden"
      style={{ background: 'linear-gradient(135deg, #04010e 0%, #0a0218 50%, #01050f 100%)' }}
    >
      {/* ── Aurora background light blobs ── */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-[5%] right-[5%] w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] rounded-full opacity-30 animate-pulse"
          style={{ background: `radial-gradient(circle, ${accent}50 0%, transparent 70%)`, animationDuration: '8s' }}
        />
        <div
          className="absolute bottom-[10%] left-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] rounded-full opacity-20 animate-pulse"
          style={{ background: `radial-gradient(circle, hsl(${accentHue - 40}, 90%, 60%) 0%, transparent 70%)`, animationDuration: '12s', animationDelay: '3s' }}
        />
        <div
          className="absolute top-[40%] left-[30%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] rounded-full opacity-15 animate-pulse"
          style={{ background: `radial-gradient(circle, hsl(${accentHue + 40}, 80%, 55%) 0%, transparent 70%)`, animationDuration: '10s', animationDelay: '6s' }}
        />
        {/* Noise texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: '200px 200px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">

        {/* ── HERO ── */}
        <section className="min-h-screen flex flex-col justify-center pt-24 pb-16">
          <div className={`flex ${layoutStyle === 'centered' ? 'flex-col items-center text-center' : 'flex-col lg:flex-row items-center gap-16'}`}>

            {/* Avatar / Name Initial */}
            <div className="relative flex-shrink-0">
              <div
                className="w-40 h-40 lg:w-56 lg:h-56 rounded-[3rem] flex items-center justify-center text-5xl font-black shadow-2xl"
                style={{
                  background: `linear-gradient(135deg, ${accent}30 0%, ${accentDim}20 100%)`,
                  border: `1px solid ${accent}40`,
                  boxShadow: `0 0 60px ${accentGlow}, 0 0 120px ${accentGlow}`,
                  color: accent,
                }}
              >
                {initials}
              </div>
              {/* Floating badge */}
              <div
                className="absolute -bottom-3 -right-3 px-4 py-1.5 rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-xl backdrop-blur-md"
                style={{ background: `${accent}20`, border: `1px solid ${accent}40`, color: accent }}
              >
                <Sparkles className="w-3 h-3 inline mr-1 -mt-0.5" />Open to Work
              </div>
            </div>

            {/* Name & Bio */}
            <div className="flex-1">
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-[0.2em] mb-6 backdrop-blur-md"
                style={{ background: `${accent}15`, border: `1px solid ${accent}30`, color: accent }}
              >
                <User className="w-3 h-3" />
                {data.title || 'Creative Professional'}
              </div>

              <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tighter text-white mb-8">
                {data.name?.split(' ')[0] || 'Hi!'}<br />
                <span style={{ WebkitTextStroke: `2px ${accent}`, color: 'transparent' }}>
                  {data.name?.split(' ').slice(1).join(' ') || ''}
                </span>
              </h1>

              <p className="text-slate-400 text-xl leading-relaxed max-w-2xl mb-8">{data.bio}</p>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-4">
                {data.email && (
                  <a
                    href={`mailto:${data.email}`}
                    className="flex items-center gap-2 px-8 py-4 rounded-2xl text-sm font-bold text-black transition-all hover:scale-105 shadow-2xl"
                    style={{ background: `linear-gradient(135deg, ${accent}, hsl(${accentHue + 30}, 85%, 65%))`, boxShadow: `0 0 40px ${accentGlow}` }}
                  >
                    <Mail className="w-4 h-4" /> Contact Me
                  </a>
                )}
                {data.github && (
                  <a href={data.github} target="_blank" rel="noreferrer"
                    className="flex items-center gap-2 px-8 py-4 rounded-2xl text-sm font-bold text-white transition-all hover:scale-105 backdrop-blur-md"
                    style={{ background: `${accent}15`, border: `1px solid ${accent}30` }}
                  >
                    <Github className="w-4 h-4" /> GitHub
                  </a>
                )}
                {data.linkedin && (
                  <a href={data.linkedin} target="_blank" rel="noreferrer"
                    className="flex items-center gap-2 px-8 py-4 rounded-2xl text-sm font-bold text-white transition-all hover:scale-105 backdrop-blur-md"
                    style={{ background: `${accent}15`, border: `1px solid ${accent}30` }}
                  >
                    <Linkedin className="w-4 h-4" /> LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ── SKILLS ── */}
        {data.skills?.length > 0 && (
          <section id="skills" className="py-20 border-t border-white/[0.06]">
            <h2 className="text-[10px] font-mono uppercase tracking-[0.3em] mb-10" style={{ color: accent }}>
              ● Skills & Expertise
            </h2>
            <div className="flex flex-wrap gap-3">
              {data.skills.map(skill => (
                <span
                  key={skill}
                  className="px-5 py-2.5 rounded-2xl text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 cursor-default"
                  style={{ background: `${accent}12`, border: `1px solid ${accent}25` }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = `${accent}30`;
                    (e.currentTarget as HTMLElement).style.borderColor = `${accent}60`;
                    (e.currentTarget as HTMLElement).style.color = accent;
                    (e.currentTarget as HTMLElement).style.boxShadow = `0 0 20px ${accentGlow}`;
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = `${accent}12`;
                    (e.currentTarget as HTMLElement).style.borderColor = `${accent}25`;
                    (e.currentTarget as HTMLElement).style.color = 'white';
                    (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* ── PROJECTS — Magazine Grid ── */}
        {data.projects?.length > 0 && (
          <section id="work" className="py-20 border-t border-white/[0.06]">
            <div className="flex items-center justify-between mb-14">
              <h2 className="text-[10px] font-mono uppercase tracking-[0.3em]" style={{ color: accent }}>● Projects</h2>
              <span className="text-xs font-mono text-white/20">{String(data.projects.length).padStart(2, '0')} total</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.projects.map((proj, i) => (
                <a
                  key={proj.id}
                  href={proj.link || '#'}
                  target="_blank"
                  rel="noreferrer"
                  className={`group relative rounded-3xl overflow-hidden flex flex-col transition-all duration-500 hover:-translate-y-2 ${i === 0 ? 'md:col-span-2' : ''}`}
                  style={{ background: `${accent}08`, border: `1px solid ${accent}15` }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = `${accent}40`}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = `${accent}15`}
                >
                  {/* Image */}
                  <div className={`overflow-hidden w-full ${i === 0 ? 'h-72' : 'h-52'}`}>
                    {proj.imageUrl ? (
                      <img
                        src={proj.imageUrl}
                        alt={proj.name}
                        className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-6xl font-black" style={{ background: `${accent}20`, color: `${accent}50` }}>
                        {String(i + 1).padStart(2, '0')}
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-8 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <h3 className="text-2xl font-bold text-white group-hover:text-transparent transition-colors" style={{ WebkitTextFillColor: 'inherit' }}
                        onMouseEnter={e => (e.currentTarget as HTMLElement).style.webkitTextFillColor = accent}
                        onMouseLeave={e => (e.currentTarget as HTMLElement).style.webkitTextFillColor = 'inherit'}
                      >{proj.name}</h3>
                      <ArrowUpRight className="flex-shrink-0 w-5 h-5 text-white/20 group-hover:text-white/70 group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">{proj.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {proj.techStack?.map(t => (
                        <span key={t} className="text-[11px] px-3 py-1 rounded-xl font-mono text-white/50" style={{ background: `${accent}10`, border: `1px solid ${accent}20` }}>{t}</span>
                      ))}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* ── EXPERIENCE ── */}
        {data.experiences?.length > 0 && (
          <section id="experience" className="py-20 border-t border-white/[0.06]">
            <h2 className="text-[10px] font-mono uppercase tracking-[0.3em] mb-14" style={{ color: accent }}>
              ● Experience
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.experiences.map((exp, i) => (
                <div
                  key={exp.id}
                  className="group p-8 rounded-3xl backdrop-blur-sm transition-all duration-300 hover:-translate-y-1"
                  style={{ background: `${accent}08`, border: `1px solid ${accent}15` }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = `${accent}15`;
                    (e.currentTarget as HTMLElement).style.borderColor = `${accent}40`;
                    (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 60px ${accentGlow}`;
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = `${accent}08`;
                    (e.currentTarget as HTMLElement).style.borderColor = `${accent}15`;
                    (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                  }}
                >
                  <div
                    className="text-4xl font-black mb-6 opacity-30 font-mono"
                    style={{ color: accent }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{exp.role}</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <Briefcase className="w-3.5 h-3.5" style={{ color: accent }} />
                    <span className="text-sm font-semibold" style={{ color: accent }}>{exp.company}</span>
                    <span className="text-white/20">·</span>
                    <span className="text-xs font-mono text-slate-500">{exp.duration}</span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── CONTACT FOOTER ── */}
        <footer id="contact" className="py-32 border-t border-white/[0.06] text-center">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-6">
            Let's <span style={{ color: accent }}>Connect</span>
          </h2>
          <p className="text-slate-500 mb-12 max-w-md mx-auto">Open to exciting projects, collaborations, and new opportunities.</p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            {data.email && (
              <a href={`mailto:${data.email}`}
                className="flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-black text-sm transition-all hover:scale-105"
                style={{ background: `linear-gradient(135deg, ${accent}, hsl(${accentHue + 30}, 85%, 65%))`, boxShadow: `0 0 40px ${accentGlow}` }}
              >
                <Mail className="w-4 h-4" /> {data.email}
              </a>
            )}
            {data.twitter && (
              <a href={data.twitter} target="_blank" rel="noreferrer"
                className="flex items-center gap-2 px-6 py-4 rounded-2xl font-bold text-white text-sm transition-all hover:scale-105 backdrop-blur-md"
                style={{ background: `${accent}15`, border: `1px solid ${accent}30` }}
              >
                <Twitter className="w-4 h-4" />
              </a>
            )}
          </div>
          <p className="mt-20 text-white/15 text-sm font-mono">{data.name} · Powered by Portfoli AI</p>
        </footer>
      </div>
    </div>
  );
};
