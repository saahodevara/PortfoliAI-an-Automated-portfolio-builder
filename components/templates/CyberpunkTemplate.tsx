import React from 'react';
import { Github, Linkedin, Mail, ArrowUpRight, Terminal } from 'lucide-react';
import { TemplateProps } from './types';

const CyberpunkTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div className="min-h-screen bg-black text-cyan-400 font-mono overflow-x-hidden selection:bg-pink-500 selection:text-white">
      {/* Scanline effect */}
      <div className="fixed inset-0 pointer-events-none z-50 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.08)_50%)] bg-[length:100%_2px] opacity-30" />
      {/* Grid Background */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:40px_40px] opacity-10 z-0" />

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-40 border-b border-cyan-900/50 bg-black/90 backdrop-blur-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-xl font-black italic tracking-tighter">
            <span className="text-pink-500">SYS://</span>
            <span className="text-cyan-400">{data.name?.replace(/\s+/g,'_').toUpperCase() || 'USER'}</span>
          </div>
          <div className="hidden md:flex gap-6 text-[11px] uppercase tracking-widest text-cyan-600">
            <a href="#about" className="hover:text-cyan-300 transition-colors">&gt; About</a>
            <a href="#work" className="hover:text-cyan-300 transition-colors">&gt; Work</a>
            <a href="#experience" className="hover:text-cyan-300 transition-colors">&gt; Log</a>
            <a href="#contact" className="border border-pink-500/50 px-4 py-1 text-pink-400 hover:bg-pink-500/10 transition-all">&gt; Contact</a>
          </div>
          <div className="text-[10px] text-cyan-900 uppercase tracking-[0.4em]">
            Status: <span className="text-green-500 animate-pulse">ONLINE</span>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-36 pb-20 relative z-10">

        {/* HERO */}
        <section id="about" className="mb-32 relative">
          <div className="absolute -left-6 top-0 text-[12rem] font-black text-cyan-500/4 select-none pointer-events-none leading-none">01</div>
          <div className="relative">
            <div className="text-[10px] text-pink-500 font-bold mb-4 tracking-[0.3em] uppercase">&gt; IDENTITY_INIT...</div>
            <h1 className="text-6xl md:text-9xl font-black mb-6 tracking-tighter uppercase leading-none">
              <span className="block text-white/80">User:</span>
              <span className="text-pink-500 drop-shadow-[0_0_20px_rgba(236,72,153,0.6)]">{data.name || 'Unknown'}</span>
            </h1>
            <div className="flex items-center gap-4 mb-10">
              <div className="h-px flex-1 max-w-xs bg-gradient-to-r from-cyan-500 to-transparent" />
              <p className="text-xs uppercase tracking-[0.5em] text-cyan-500/60 font-bold">{data.title || 'Digital Entity'}</p>
            </div>
            <div className="max-w-2xl border-l-2 border-pink-500/60 pl-8 py-4 bg-pink-500/5 backdrop-blur-sm mb-12">
              <p className="text-lg text-cyan-100/80 leading-relaxed font-sans">{data.bio}</p>
            </div>
            <div className="flex flex-wrap gap-4">
              {data.github && (
                <a href={`https://github.com/${data.github}`} target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 border border-cyan-500/30 text-cyan-400 hover:border-cyan-400 hover:bg-cyan-500/10 text-xs uppercase tracking-widest transition-all">
                  <Github className="w-3 h-3" /> github/{data.github}
                </a>
              )}
              {data.linkedin && (
                <a href={`https://linkedin.com/in/${data.linkedin}`} target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 border border-cyan-500/30 text-cyan-400 hover:border-cyan-400 hover:bg-cyan-500/10 text-xs uppercase tracking-widest transition-all">
                  <Linkedin className="w-3 h-3" /> LinkedIn
                </a>
              )}
              {data.email && (
                <a href={`mailto:${data.email}`}
                  className="flex items-center gap-2 px-5 py-2.5 bg-pink-500 hover:bg-pink-400 text-white text-xs uppercase tracking-widest font-bold transition-all shadow-[0_0_20px_rgba(236,72,153,0.4)]">
                  <Mail className="w-3 h-3" /> Initialize Contact
                </a>
              )}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        {data.skills?.length > 0 && (
          <section className="mb-32 border-t border-cyan-900/30 pt-20">
            <div className="text-[10px] text-pink-500 font-bold mb-10 tracking-[0.3em] uppercase">&gt; SKILL_MATRIX_LOADED — {data.skills.length} modules</div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {data.skills.map((skill, i) => (
                <div key={skill}
                  className="group relative p-4 border border-cyan-900/30 hover:border-pink-500/50 bg-gray-900/20 hover:bg-pink-500/5 transition-all cursor-default overflow-hidden">
                  <div className="absolute top-0 right-0 w-5 h-5 border-t border-r border-cyan-500/20 group-hover:border-pink-500/50 transition-colors" />
                  <span className="text-[9px] text-pink-500/60 font-bold block mb-1 tracking-widest">{String(i+1).padStart(2,'0')}</span>
                  <span className="text-sm text-cyan-300 font-bold uppercase tracking-tight group-hover:text-white transition-colors">{skill}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PROJECTS */}
        {data.projects?.length > 0 && (
          <section id="work" className="mb-32 border-t border-cyan-900/30 pt-20">
            <div className="flex items-center justify-between mb-16">
              <div className="text-[10px] text-pink-500 font-bold tracking-[0.3em] uppercase">
                &gt; Projects/List — {data.projects.length} entries
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {data.projects.map((proj, idx) => (
                <div key={proj.id}
                  className="group relative border border-cyan-900/30 bg-gray-900/20 backdrop-blur-sm hover:border-pink-500/50 transition-all duration-500 overflow-hidden">
                  <div className="absolute top-0 right-0 w-10 h-10 border-t border-r border-cyan-500/20 group-hover:border-pink-500 transition-colors z-10" />
                  <div className="absolute bottom-0 left-0 w-10 h-10 border-b border-l border-cyan-500/20 group-hover:border-pink-500 transition-colors z-10" />
                  {proj.imageUrl && (
                    <div className="aspect-video overflow-hidden">
                      <img src={proj.imageUrl} alt={proj.name}
                        className="w-full h-full object-cover opacity-30 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700 mix-blend-luminosity" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                    </div>
                  )}
                  <div className="p-8 relative z-10">
                    <div className="text-[10px] text-pink-500 font-bold mb-4 tracking-widest uppercase">project_id: {String(idx+1).padStart(2,'0')}</div>
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-black text-white group-hover:text-pink-400 transition-colors uppercase tracking-tighter italic flex-1 pr-4">
                        {proj.name}
                      </h3>
                      {proj.link && (
                        <a href={proj.link} target="_blank" rel="noreferrer"
                          className="flex-shrink-0 w-8 h-8 border border-cyan-500/30 flex items-center justify-center text-cyan-500/50 hover:border-pink-500 hover:text-pink-500 transition-all">
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                    <p className="text-cyan-100/60 mb-8 font-sans leading-relaxed text-sm">{proj.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {proj.techStack?.map((t) => (
                        <span key={t} className="text-[9px] border border-cyan-500/30 px-2 py-0.5 group-hover:border-pink-500/30 text-cyan-500 group-hover:text-pink-400 transition-colors uppercase tracking-wide">{t}</span>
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
          <section id="experience" className="mb-32 border-t border-cyan-900/30 pt-20">
            <div className="text-[10px] text-pink-500 font-bold mb-16 tracking-[0.3em] uppercase">
              &gt; Employment_Log — {data.experiences.length} records
            </div>
            <div className="space-y-6">
              {data.experiences.map((exp, i) => (
                <div key={exp.id}
                  className="group p-8 border border-cyan-900/30 hover:border-pink-500/30 bg-gray-900/10 hover:bg-pink-500/5 transition-all">
                  <div className="flex flex-col md:flex-row md:items-start gap-4">
                    <span className="text-4xl font-black text-cyan-500/10 font-mono flex-shrink-0">{String(i+1).padStart(2,'0')}</span>
                    <div className="flex-1">
                      <h3 className="text-xl font-black text-white group-hover:text-pink-400 italic uppercase tracking-tight transition-colors mb-1">{exp.role}</h3>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-cyan-400 text-sm">// {exp.company}</span>
                        <span className="text-cyan-900 text-xs font-mono">{exp.duration}</span>
                      </div>
                      <p className="text-cyan-100/50 font-sans text-sm leading-relaxed">{exp.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* FOOTER */}
      <footer id="contact" className="border-t border-cyan-900/30 bg-black py-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="text-[10px] text-pink-500 font-bold mb-8 tracking-[0.3em] uppercase">&gt; CONTACT_INIT</div>
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase mb-6 text-white">
            Let's <span className="text-pink-500 drop-shadow-[0_0_30px_rgba(236,72,153,0.5)]">Connect</span>
          </h2>
          {data.email && (
            <a href={`mailto:${data.email}`}
              className="inline-flex items-center gap-3 px-10 py-5 bg-pink-500 hover:bg-pink-400 text-white font-black text-sm uppercase tracking-widest transition-all shadow-[0_0_40px_rgba(236,72,153,0.3)] hover:shadow-[0_0_60px_rgba(236,72,153,0.5)] hover:scale-105">
              <Terminal className="w-4 h-4" /> {data.email}
            </a>
          )}
          <p className="mt-16 text-cyan-900 text-[10px] tracking-widest uppercase font-bold">
            &copy; {new Date().getFullYear()} // {data.name} // System Online
          </p>
        </div>
      </footer>
    </div>
  );
};

export default CyberpunkTemplate;
