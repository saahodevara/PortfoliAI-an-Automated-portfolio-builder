import React from 'react';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { TemplateProps } from './types';

const MonochromeTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white antialiased">
      {/* Fixed vertical nav label */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-10 text-[9px] tracking-[0.35em] uppercase z-40"
        style={{ writingMode: 'vertical-rl', transform: 'translateY(-50%) rotate(180deg)' }}>
        <a href="#about" className="opacity-30 hover:opacity-100 transition-opacity">About</a>
        <a href="#work" className="font-bold hover:opacity-100 transition-opacity">Work</a>
        <a href="#experience" className="opacity-30 hover:opacity-100 transition-opacity">Career</a>
        <a href="#contact" className="opacity-30 hover:opacity-100 transition-opacity">Contact</a>
      </div>

      {/* Top nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-8 bg-white/95 backdrop-blur-sm border-b border-black/5">
        <div className="text-sm font-black tracking-widest uppercase">{data.name}</div>
        <div className="hidden md:flex gap-8 text-[10px] tracking-[0.4em] uppercase font-bold">
          <a href="#about" className="hover:line-through transition-all">Info</a>
          <a href="#work" className="hover:line-through transition-all">Work</a>
          <a href="#experience" className="hover:line-through transition-all">Career</a>
          <a href="#contact" className="hover:line-through transition-all">Contact</a>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-8 pt-52 pb-40">

        {/* HERO */}
        <section id="about" className="mb-64">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8">
              <h1 className="text-[6rem] md:text-[9rem] lg:text-[11rem] leading-[0.88] font-black tracking-tight mb-16">
                {data.title?.split(' ').map((word, i) => (
                  <span key={i} className={`block ${i % 2 === 1 ? 'ml-16 md:ml-28' : ''}`}>
                    {word}.
                  </span>
                ))}
              </h1>
            </div>
            <div className="lg:col-span-4 flex flex-col justify-end pb-4 space-y-8">
              <p className="text-xl leading-relaxed font-light text-neutral-600">{data.bio}</p>
              <div className="space-y-2">
                <p className="text-xs tracking-widest uppercase font-bold text-black/30">{data.name}</p>
                <div className="flex flex-wrap gap-4">
                  {data.github && (
                    <a href={`https://github.com/${data.github}`} target="_blank" rel="noreferrer"
                      className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-neutral-600 hover:text-black border-b border-neutral-200 hover:border-black pb-0.5 transition-all">
                      <Github className="w-3 h-3" /> GitHub
                    </a>
                  )}
                  {data.linkedin && (
                    <a href={`https://linkedin.com/in/${data.linkedin}`} target="_blank" rel="noreferrer"
                      className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-neutral-600 hover:text-black border-b border-neutral-200 hover:border-black pb-0.5 transition-all">
                      <Linkedin className="w-3 h-3" /> LinkedIn
                    </a>
                  )}
                  {data.email && (
                    <a href={`mailto:${data.email}`}
                      className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-neutral-600 hover:text-black border-b border-neutral-200 hover:border-black pb-0.5 transition-all">
                      <Mail className="w-3 h-3" /> Email
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="w-full h-px bg-black mb-64" />

        {/* SKILLS */}
        {data.skills?.length > 0 && (
          <section className="mb-64">
            <div className="mb-24">
              <h2 className="text-xs uppercase tracking-[0.5em] font-black mb-4 opacity-30">Expertise</h2>
              <div className="h-px w-24 bg-black" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-12 gap-y-6">
              {data.skills.map((skill, i) => (
                <div key={skill} className="group flex items-center gap-4 border-b border-black/10 hover:border-black pb-3 transition-all">
                  <span className="text-xs font-mono text-black/20 group-hover:text-black/60 transition-colors">[{String(i+1).padStart(2,'0')}]</span>
                  <span className="text-sm font-semibold tracking-wide">{skill}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PROJECTS */}
        {data.projects?.length > 0 && (
          <section id="work" className="mb-64">
            <div className="mb-24">
              <h2 className="text-xs uppercase tracking-[0.5em] font-black mb-4 opacity-30">Selected Projects</h2>
              <div className="h-px w-24 bg-black" />
            </div>
            <div className="space-y-64">
              {data.projects.map((proj, idx) => (
                <div key={proj.id} className="group">
                  {proj.imageUrl && (
                    <div className="mb-16 overflow-hidden aspect-video">
                      <img src={proj.imageUrl} alt={proj.name}
                        className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-1000" />
                    </div>
                  )}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-24">
                    <div className="lg:col-span-1 text-xs font-mono pt-2 opacity-20 group-hover:opacity-100 transition-opacity">
                      [{String(idx+1).padStart(2,'0')}]
                    </div>
                    <div className="lg:col-span-7">
                      <h3 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-8 group-hover:italic transition-all duration-500">
                        {proj.name}
                      </h3>
                      <div className="flex flex-wrap gap-x-6 gap-y-2 mb-12">
                        {proj.techStack?.map((t) => (
                          <span key={t} className="text-[10px] uppercase tracking-widest font-black">{t}</span>
                        ))}
                      </div>
                    </div>
                    <div className="lg:col-span-4 flex flex-col justify-between items-start py-2">
                      <p className="text-lg text-neutral-500 leading-relaxed mb-12 font-light">{proj.description}</p>
                      <div className="flex gap-4">
                        {proj.link && (
                          <a href={proj.link} target="_blank" rel="noreferrer"
                            className="flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] font-black py-5 px-10 border border-black hover:bg-black hover:text-white transition-all">
                            View Project <ArrowUpRight className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* EXPERIENCE */}
        {data.experiences?.length > 0 && (
          <section id="experience" className="mb-64">
            <div className="mb-24">
              <h2 className="text-xs uppercase tracking-[0.5em] font-black mb-4 opacity-30">Career</h2>
              <div className="h-px w-24 bg-black" />
            </div>
            <div className="space-y-24">
              {data.experiences.map((exp, i) => (
                <div key={exp.id} className="group grid grid-cols-1 lg:grid-cols-12 gap-12">
                  <div className="lg:col-span-4">
                    <p className="text-xs uppercase tracking-[0.3em] font-black text-black/30 mb-2">{exp.company}</p>
                    <p className="text-xs text-neutral-400 font-mono">{exp.duration}</p>
                  </div>
                  <div className="lg:col-span-8">
                    <h3 className="text-3xl md:text-4xl font-black tracking-tight mb-6 group-hover:italic transition-all duration-500">{exp.role}</h3>
                    <p className="text-neutral-500 leading-relaxed font-light text-lg">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* FOOTER */}
      <footer id="contact" className="bg-black text-white px-8 py-40">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-end mb-32">
            <h2 className="text-7xl md:text-9xl font-black tracking-tighter leading-none">
              Let's<br />Talk.
            </h2>
            <div className="flex flex-col gap-6 text-2xl font-light">
              {data.email && (
                <a href={`mailto:${data.email}`}
                  className="hover:opacity-50 flex items-center gap-3 group transition-opacity">
                  {data.email}
                  <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              )}
              {data.github && (
                <a href={`https://github.com/${data.github}`} target="_blank" rel="noreferrer"
                  className="hover:opacity-50 text-xl transition-opacity">github.com/{data.github}</a>
              )}
              {data.linkedin && (
                <a href={`https://linkedin.com/in/${data.linkedin}`} target="_blank" rel="noreferrer"
                  className="hover:opacity-50 text-xl transition-opacity">linkedin/{data.linkedin}</a>
              )}
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between pt-12 border-t border-white/10 gap-8">
            <div className="text-[10px] tracking-[0.4em] uppercase opacity-40">Crafted with Precision.</div>
            <div className="text-[10px] tracking-[0.4em] uppercase opacity-40">&copy; {new Date().getFullYear()} {data.name}</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MonochromeTemplate;
