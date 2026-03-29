import React from 'react';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { TemplateProps } from './types';

const LuxuryTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-stone-200 antialiased">
      {/* Fixed minimal nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 py-8">
        <div className="text-sm font-semibold tracking-[0.3em] uppercase text-stone-800">
          {data.name}
        </div>
        <div className="hidden md:flex items-center gap-10 text-[10px] tracking-[0.25em] uppercase text-stone-400">
          <a href="#about" className="hover:text-stone-900 transition-colors">About</a>
          <a href="#work" className="hover:text-stone-900 transition-colors">Work</a>
          <a href="#experience" className="hover:text-stone-900 transition-colors">Career</a>
          <a href="#contact" className="px-6 py-2 bg-stone-900 text-stone-50 hover:bg-stone-700 transition-colors">
            Contact
          </a>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-10 pt-36 pb-24 md:pt-52 md:pb-40">

        {/* HERO */}
        <section id="about" className="mb-40 md:mb-64">
          <div className="text-[10px] tracking-[0.4em] uppercase text-stone-400 mb-10">
            {data.title || 'Portfolio'}
          </div>
          <h1 className="mb-16 text-6xl font-light leading-tight tracking-tight md:text-8xl lg:text-[7rem]">
            {data.name}
          </h1>
          <div className="grid grid-cols-1 gap-12 border-t border-stone-200 pt-14 md:grid-cols-12">
            <div className="md:col-span-4 text-[10px] font-semibold tracking-[0.3em] uppercase text-stone-400 pt-1">
              Biography
            </div>
            <div className="md:col-span-8 text-xl leading-relaxed text-stone-600 md:text-2xl font-light">
              <p className="max-w-xl">{data.bio}</p>
              {(data.github || data.linkedin || data.email) && (
                <div className="flex flex-wrap gap-4 mt-12">
                  {data.github && (
                    <a href={`https://github.com/${data.github}`} target="_blank" rel="noreferrer"
                      className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-stone-500 hover:text-stone-900 border-b border-stone-200 hover:border-stone-900 pb-0.5 transition-all">
                      <Github className="w-3.5 h-3.5" /> GitHub
                    </a>
                  )}
                  {data.linkedin && (
                    <a href={`https://linkedin.com/in/${data.linkedin}`} target="_blank" rel="noreferrer"
                      className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-stone-500 hover:text-stone-900 border-b border-stone-200 hover:border-stone-900 pb-0.5 transition-all">
                      <Linkedin className="w-3.5 h-3.5" /> LinkedIn
                    </a>
                  )}
                  {data.email && (
                    <a href={`mailto:${data.email}`}
                      className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-stone-500 hover:text-stone-900 border-b border-stone-200 hover:border-stone-900 pb-0.5 transition-all">
                      <Mail className="w-3.5 h-3.5" /> Email
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        {data.skills?.length > 0 && (
          <section className="mb-40 md:mb-64">
            <div className="flex items-baseline justify-between border-b border-stone-200 pb-5 mb-16">
              <h2 className="text-[10px] font-semibold tracking-[0.4em] uppercase text-stone-400">Expertise</h2>
              <span className="text-xs tabular-nums text-stone-300 font-light">{String(data.skills.length).padStart(2,'0')} specialties</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-12 gap-y-6">
              {data.skills.map((skill, i) => (
                <div key={skill} className="flex items-center gap-4 group py-2 border-b border-stone-100 hover:border-stone-300 transition-colors">
                  <span className="text-[10px] tabular-nums text-stone-300 font-light">{String(i+1).padStart(2,'0')}</span>
                  <span className="text-stone-700 font-medium tracking-wide group-hover:text-stone-900 transition-colors">{skill}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PROJECTS */}
        {data.projects?.length > 0 && (
          <section id="work" className="mb-40 md:mb-64">
            <div className="flex items-baseline justify-between border-b border-stone-200 pb-5 mb-24">
              <h2 className="text-[10px] font-semibold tracking-[0.4em] uppercase text-stone-400">Selected Works</h2>
              <span className="text-xs tabular-nums text-stone-300 font-light">01 — {String(data.projects.length).padStart(2,'0')}</span>
            </div>
            <div className="space-y-32 md:space-y-48">
              {data.projects.map((proj, idx) => (
                <div key={proj.id} className="group relative">
                  {proj.imageUrl && (
                    <div className="mb-12 overflow-hidden aspect-video">
                      <img src={proj.imageUrl} alt={proj.name}
                        className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-1000" />
                    </div>
                  )}
                  <div className="flex flex-col gap-8 md:flex-row md:items-start md:gap-24">
                    <div className="text-xs tabular-nums text-stone-300 pt-2 font-light flex-shrink-0">{String(idx+1).padStart(2,'0')}</div>
                    <div className="flex-1 space-y-6">
                      <div className="flex items-start justify-between">
                        <h3 className="text-4xl font-light tracking-tight md:text-6xl group-hover:italic transition-all duration-700 text-stone-900">
                          {proj.name}
                        </h3>
                        {proj.link && (
                          <a href={proj.link} target="_blank" rel="noreferrer"
                            className="flex-shrink-0 ml-4 w-10 h-10 border border-stone-200 flex items-center justify-center text-stone-400 hover:border-stone-900 hover:text-stone-900 transition-all hover:-translate-y-1 hover:translate-x-1">
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                      <p className="max-w-md text-stone-500 leading-relaxed font-light">{proj.description}</p>
                      <div className="flex flex-wrap gap-2 pt-4">
                        {proj.techStack?.map((t) => (
                          <span key={t} className="text-[10px] tracking-wider uppercase px-3 py-1.5 border border-stone-200 text-stone-400 font-medium">{t}</span>
                        ))}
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
          <section id="experience" className="mb-40 md:mb-64">
            <div className="flex items-baseline justify-between border-b border-stone-200 pb-5 mb-24">
              <h2 className="text-[10px] font-semibold tracking-[0.4em] uppercase text-stone-400">Career</h2>
              <span className="text-xs tabular-nums text-stone-300 font-light">{String(data.experiences.length).padStart(2,'0')} positions</span>
            </div>
            <div className="space-y-20">
              {data.experiences.map((exp, i) => (
                <div key={exp.id} className="group grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
                  <div className="md:col-span-4">
                    <p className="text-[10px] tracking-[0.3em] uppercase text-stone-400 mb-2">{exp.company}</p>
                    <p className="text-xs text-stone-300 font-light">{exp.duration}</p>
                  </div>
                  <div className="md:col-span-8">
                    <h3 className="text-2xl font-light text-stone-900 mb-4 group-hover:italic transition-all duration-500">{exp.role}</h3>
                    <p className="text-stone-500 leading-relaxed font-light">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* FOOTER */}
      <footer id="contact" className="border-t border-stone-100 bg-white px-10 py-24">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-end mb-20">
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-stone-400 mb-6">Let's work together</p>
              <h2 className="text-5xl md:text-7xl font-light tracking-tight leading-none text-stone-900">Ready to<br />connect?</h2>
            </div>
            <div className="flex flex-col gap-4">
              {data.email && (
                <a href={`mailto:${data.email}`}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-stone-900 text-stone-50 hover:bg-stone-700 text-sm tracking-widest uppercase font-medium transition-colors w-fit">
                  <Mail className="w-4 h-4" /> {data.email}
                </a>
              )}
              <div className="flex gap-4 mt-2">
                {data.github && <a href={`https://github.com/${data.github}`} target="_blank" rel="noreferrer" className="text-stone-400 hover:text-stone-900 text-xs uppercase tracking-widest transition-colors">GitHub</a>}
                {data.linkedin && <a href={`https://linkedin.com/in/${data.linkedin}`} target="_blank" rel="noreferrer" className="text-stone-400 hover:text-stone-900 text-xs uppercase tracking-widest transition-colors">LinkedIn</a>}
              </div>
            </div>
          </div>
          <div className="border-t border-stone-100 pt-8 flex flex-col md:flex-row justify-between gap-4">
            <p className="text-xs uppercase tracking-wider text-stone-300">{data.name} — {new Date().getFullYear()}</p>
            <p className="text-xs uppercase tracking-wider text-stone-300">Built with Portfoli AI</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LuxuryTemplate;
