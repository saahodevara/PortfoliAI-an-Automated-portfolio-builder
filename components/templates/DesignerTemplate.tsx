import React from 'react';
import { Github, Linkedin, Mail, ArrowUpRight, ExternalLink } from 'lucide-react';
import { TemplateProps } from './types';

const DesignerTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-pink-500/30 overflow-x-hidden">
      {/* Subtle gradient background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-pink-600/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-purple-600/10 rounded-full blur-[120px]" />
      </div>

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-6 flex items-center justify-between border-b border-white/5 bg-[#050505]/80 backdrop-blur-md">
        <div className="text-sm font-bold tracking-widest uppercase text-white">{data.name?.split(' ')[0] || 'Designer'}</div>
        <div className="hidden md:flex gap-8 text-xs uppercase tracking-widest text-white/40">
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#work" className="hover:text-white transition-colors">Work</a>
          <a href="#experience" className="hover:text-white transition-colors">History</a>
          <a href="#contact" className="px-5 py-2 border border-pink-500/30 text-pink-400 hover:bg-pink-500/10 rounded-full transition-all">Contact</a>
        </div>
      </nav>

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-36">

        {/* HERO */}
        <header id="about" className="py-20 lg:py-32">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-pink-500/20 mb-10 text-[10px] font-mono uppercase tracking-[0.2em] text-pink-400 bg-pink-500/5">
            <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse" /> Designer
          </div>
          <h1 className="text-7xl md:text-[9rem] font-black mb-10 tracking-tighter leading-[0.85] text-white uppercase italic">
            {data.name}
          </h1>
          <div className="flex flex-col md:flex-row items-start gap-8 max-w-3xl">
            <div className="flex-1">
              <p className="text-2xl text-slate-300 mb-4 font-light leading-snug">{data.title}</p>
              <p className="text-slate-500 leading-relaxed">{data.bio}</p>
            </div>
          </div>
          {(data.github || data.linkedin || data.email) && (
            <div className="flex flex-wrap gap-3 mt-12">
              {data.github && (
                <a href={`https://github.com/${data.github}`} target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white/60 hover:text-white hover:border-white/30 transition-all">
                  <Github className="w-4 h-4" /> GitHub
                </a>
              )}
              {data.linkedin && (
                <a href={`https://linkedin.com/in/${data.linkedin}`} target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white/60 hover:text-white hover:border-white/30 transition-all">
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
              )}
              {data.email && (
                <a href={`mailto:${data.email}`}
                  className="flex items-center gap-2 px-5 py-3 bg-pink-500 hover:bg-pink-400 rounded-xl text-sm text-white font-semibold transition-all shadow-[0_0_30px_rgba(236,72,153,0.3)]">
                  <Mail className="w-4 h-4" /> Say Hello
                </a>
              )}
            </div>
          )}
        </header>

        {/* SKILLS */}
        {data.skills?.length > 0 && (
          <section className="py-16 border-t border-white/5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-pink-500/20 mb-10 text-[9px] font-mono uppercase tracking-[0.2em] text-pink-400 bg-pink-500/5">
              Toolkit
            </div>
            <div className="flex flex-wrap gap-3">
              {data.skills.map((skill) => (
                <span key={skill}
                  className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-sm text-white/70 hover:border-pink-500/40 hover:text-white hover:bg-pink-500/10 transition-all cursor-default font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* PROJECTS GRID */}
        {data.projects?.length > 0 && (
          <section id="work" className="py-20 border-t border-white/5">
            <div className="flex items-center justify-between mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-pink-500/20 text-[9px] font-mono uppercase tracking-[0.2em] text-pink-400 bg-pink-500/5">
                Selected Works
              </div>
              <span className="text-xs font-mono text-white/20">{String(data.projects.length).padStart(2,'0')} pieces</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.projects.map((proj) => (
                <div key={proj.id}
                  className="group bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden hover:scale-[1.02] hover:border-pink-500/30 transition-all duration-500">
                  {proj.imageUrl && (
                    <div className="aspect-square overflow-hidden">
                      <img src={proj.imageUrl} alt={proj.name}
                        className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                    </div>
                  )}
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-bold text-white group-hover:text-pink-300 transition-colors">{proj.name}</h3>
                      {proj.link && (
                        <a href={proj.link} target="_blank" rel="noreferrer"
                          className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-pink-500 hover:bg-pink-500 hover:text-white transition-all">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                    <p className="text-slate-500 text-sm mb-6 leading-relaxed">{proj.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {proj.techStack?.map((t) => (
                        <span key={t} className="text-[10px] px-2.5 py-1 rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400 font-medium">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* EXPERIENCE */}
        {data.experiences?.length > 0 && (
          <section id="experience" className="py-20 border-t border-white/5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-pink-500/20 mb-16 text-[9px] font-mono uppercase tracking-[0.2em] text-pink-400 bg-pink-500/5">
              Career Path
            </div>
            <div className="space-y-8">
              {data.experiences.map((exp) => (
                <div key={exp.id}
                  className="p-8 bg-white/[0.02] border border-white/[0.06] rounded-2xl hover:bg-white/5 hover:border-pink-500/20 transition-all group">
                  <div className="flex flex-col md:flex-row md:items-start gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-1 group-hover:text-pink-200 transition-colors">{exp.role}</h3>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-pink-400 text-sm font-semibold">{exp.company}</span>
                        <span className="text-white/20 text-xs font-mono">{exp.duration}</span>
                      </div>
                      <p className="text-slate-500 text-sm leading-relaxed">{exp.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* CONTACT FOOTER */}
      <footer id="contact" className="py-32 border-t border-white/5 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-pink-500/20 mb-8 text-[10px] font-mono uppercase tracking-[0.2em] text-pink-400 bg-pink-500/5">
          Let's Create
        </div>
        <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-10 italic leading-none max-w-2xl mx-auto">
          Have a great<br />project in mind?
        </h2>
        {data.email && (
          <a href={`mailto:${data.email}`}
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-bold text-lg transition-all shadow-[0_0_60px_rgba(236,72,153,0.3)] hover:shadow-[0_0_80px_rgba(236,72,153,0.5)] hover:scale-105">
            <Mail className="w-5 h-5" /> {data.email}
          </a>
        )}
        <p className="mt-16 text-white/20 text-sm font-mono">{data.name} — Built with Portfoli AI</p>
      </footer>
    </div>
  );
};

export default DesignerTemplate;
