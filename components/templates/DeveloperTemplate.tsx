import React, { useRef, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, ArrowUpRight, Code2, Layers, Cpu } from 'lucide-react';
import { TemplateProps } from './types';

const DeveloperTemplate: React.FC<TemplateProps> = ({ data }) => {
  const hasSocials = data.github || data.linkedin || data.email;

  return (
    <div className="relative bg-[#03010a] text-white min-h-screen font-sans overflow-x-hidden selection:bg-violet-500/40">

      {/* ── Animated background ── */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Large ambient orbs */}
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full bg-violet-700/20 blur-[160px] animate-pulse" style={{ animationDuration: '6s' }} />
        <div className="absolute bottom-[-15%] left-[-5%]  w-[600px] h-[600px] rounded-full bg-indigo-600/15 blur-[140px] animate-pulse" style={{ animationDuration: '9s', animationDelay: '2s' }} />
        <div className="absolute top-[40%] left-[40%]    w-[400px] h-[400px] rounded-full bg-fuchsia-700/10 blur-[120px] animate-pulse" style={{ animationDuration: '12s', animationDelay: '1s' }} />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `linear-gradient(#7c3aed 1px, transparent 1px), linear-gradient(90deg, #7c3aed 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">

        {/* ── HERO ── */}
        <header className="pt-36 pb-24">
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-violet-500/30 mb-12 text-[11px] font-mono uppercase tracking-widest text-violet-300 backdrop-blur-md shadow-[0_0_20px_rgba(124,58,237,0.2)]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
            Available for work — {new Date().getFullYear()}
          </div>

          <h1 className="text-[clamp(3.5rem,10vw,8rem)] font-black leading-none tracking-tighter mb-8">
            <span className="block text-white">{data.name?.split(' ')[0] || 'Developer'}</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400">
              {data.name?.split(' ').slice(1).join(' ') || 'Portfolio'}
            </span>
          </h1>

          <div className="flex flex-col md:flex-row md:items-end gap-8 md:gap-16">
            <div className="max-w-xl">
              <p className="text-xl md:text-2xl text-slate-300 leading-relaxed font-light">
                {data.title || 'Full-Stack Engineer'}
              </p>
              <p className="mt-4 text-slate-500 leading-relaxed text-base">{data.bio}</p>
            </div>
            {/* Socials */}
            {hasSocials && (
              <div className="flex items-center gap-3 mt-auto flex-shrink-0">
                {data.github && (
                  <a href={data.github} target="_blank" rel="noreferrer"
                    className="group flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/5 hover:bg-violet-600/80 border border-white/10 hover:border-violet-500 text-slate-300 hover:text-white transition-all duration-300 text-sm font-medium backdrop-blur-md">
                    <Github className="w-4 h-4" /> <span className="hidden sm:inline">GitHub</span>
                  </a>
                )}
                {data.linkedin && (
                  <a href={data.linkedin} target="_blank" rel="noreferrer"
                    className="group flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/5 hover:bg-blue-600/80 border border-white/10 hover:border-blue-500 text-slate-300 hover:text-white transition-all duration-300 text-sm font-medium backdrop-blur-md">
                    <Linkedin className="w-4 h-4" /> <span className="hidden sm:inline">LinkedIn</span>
                  </a>
                )}
                {data.email && (
                  <a href={`mailto:${data.email}`}
                    className="group flex items-center gap-2 px-5 py-3 rounded-2xl bg-violet-600 hover:bg-violet-500 border border-violet-500 text-white transition-all duration-300 text-sm font-bold shadow-[0_0_30px_rgba(124,58,237,0.5)] hover:shadow-[0_0_50px_rgba(124,58,237,0.7)]">
                    <Mail className="w-4 h-4" /> Let's Talk
                  </a>
                )}
              </div>
            )}
          </div>
        </header>

        {/* ── SKILLS ── */}
        {data.skills?.length > 0 && (
          <section id="about" className="py-16 border-t border-white/5">
            <h2 className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.3em] text-violet-400 mb-10">
              <Cpu className="w-4 h-4" /> Tech Stack
            </h2>
            <div className="flex flex-wrap gap-3">
              {data.skills.map((skill, i) => (
                <span
                  key={skill}
                  className="group relative px-5 py-2.5 rounded-2xl text-sm font-semibold text-slate-200 border border-white/[0.07] bg-white/[0.03] hover:bg-violet-500/20 hover:border-violet-500/50 hover:text-white transition-all duration-300 cursor-default backdrop-blur-sm"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* ── PROJECTS ── */}
        {data.projects?.length > 0 && (
          <section id="work" className="py-20 border-t border-white/5">
            <div className="flex items-center justify-between mb-14">
              <h2 className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.3em] text-violet-400">
                <Layers className="w-4 h-4" /> Selected Projects
              </h2>
              <span className="text-[11px] font-mono text-slate-600">{String(data.projects.length).padStart(2, '0')} works</span>
            </div>

            <div className="space-y-6">
              {data.projects.map((proj, i) => (
                <a
                  key={proj.id}
                  href={proj.link || '#'}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative flex flex-col md:flex-row items-stretch rounded-3xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05] hover:border-violet-500/30 transition-all duration-500 overflow-hidden backdrop-blur-sm"
                >
                  {/* Index */}
                  <div className="flex-shrink-0 w-full md:w-16 flex md:flex-col items-center justify-center p-4 md:p-0 border-b md:border-b-0 md:border-r border-white/[0.06] group-hover:border-violet-500/30 transition-colors">
                    <span className="text-2xl font-black text-white/10 group-hover:text-violet-500/50 transition-colors font-mono">{String(i + 1).padStart(2, '0')}</span>
                  </div>

                  {/* Thumbnail */}
                  {proj.imageUrl && (
                    <div className="flex-shrink-0 w-full md:w-64 h-44 md:h-auto overflow-hidden">
                      <img
                        src={proj.imageUrl}
                        alt={proj.name}
                        className="w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                      />
                    </div>
                  )}

                  {/* Body */}
                  <div className="flex-1 p-8 flex flex-col justify-center">
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-violet-200 transition-colors">{proj.name}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xl">{proj.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {proj.techStack?.map(t => (
                        <span key={t} className="text-[11px] px-3 py-1 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-300 font-mono">{t}</span>
                      ))}
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="flex-shrink-0 flex items-center justify-center p-6">
                    <ArrowUpRight className="w-6 h-6 text-slate-600 group-hover:text-violet-400 group-hover:-translate-y-1 group-hover:translate-x-1 transition-all duration-300" />
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* ── EXPERIENCE ── */}
        {data.experiences?.length > 0 && (
          <section id="experience" className="py-20 border-t border-white/5">
            <h2 className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.3em] text-violet-400 mb-14">
              <Code2 className="w-4 h-4" /> Experience
            </h2>

            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-violet-500/20 to-transparent" />

              <div className="space-y-12 pl-12">
                {data.experiences.map((exp, i) => (
                  <div key={exp.id} className="relative group">
                    {/* Dot on timeline */}
                    <div className="absolute -left-12 top-1.5 w-7 h-7 rounded-full bg-[#03010a] border-2 border-violet-500/50 group-hover:border-violet-400 group-hover:shadow-[0_0_20px_rgba(124,58,237,0.6)] transition-all duration-300 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-violet-500 group-hover:scale-150 transition-transform duration-300" />
                    </div>

                    <div className="flex flex-col md:flex-row md:items-start gap-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-violet-200 transition-colors">{exp.role}</h3>
                        <div className="flex items-center gap-3 mb-4">
                          <span className="text-violet-400 font-semibold text-sm">{exp.company}</span>
                          <span className="w-1 h-1 rounded-full bg-slate-600" />
                          <span className="text-slate-500 text-sm font-mono">{exp.duration}</span>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">{exp.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── CONTACT FOOTER ── */}
        <footer id="contact" className="py-32 border-t border-white/5 text-center">
          <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-violet-400 mb-6">Get In Touch</p>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-8 leading-none">
            Let's Build<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Something Great</span>
          </h2>
          {data.email && (
            <a
              href={`mailto:${data.email}`}
              className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-bold text-lg transition-all duration-300 shadow-[0_0_60px_rgba(124,58,237,0.4)] hover:shadow-[0_0_80px_rgba(124,58,237,0.6)] hover:scale-105 active:scale-100"
            >
              <Mail className="w-5 h-5" />
              {data.email}
            </a>
          )}
          <p className="mt-16 text-slate-700 text-sm font-mono">{data.name} — Built with Portfoli AI</p>
        </footer>
      </div>
    </div>
  );
};

export default DeveloperTemplate;
