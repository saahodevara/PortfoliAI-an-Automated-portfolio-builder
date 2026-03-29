import React from 'react';
import { Github, Linkedin, Mail, ExternalLink, ArrowUpRight } from 'lucide-react';
import { TemplateProps } from './types';

const GlassmorphismTemplate: React.FC<TemplateProps> = ({ data }) => {
  const hasSocials = data.github || data.linkedin || data.email;

  return (
    <div className="min-h-screen bg-[#0f172a] text-white font-sans selection:bg-indigo-500/30 overflow-x-hidden relative">
      {/* Animated background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-15%] left-[-10%] w-[55%] h-[55%] bg-purple-600/20 rounded-full blur-[130px] animate-pulse" />
        <div className="absolute bottom-[5%] right-[-5%] w-[45%] h-[45%] bg-blue-600/20 rounded-full blur-[130px] animate-pulse" style={{animationDuration:'9s', animationDelay:'1s'}} />
        <div className="absolute top-[45%] left-[55%] w-[35%] h-[35%] bg-pink-600/10 rounded-full blur-[120px] animate-pulse" style={{animationDuration:'7s', animationDelay:'3s'}} />
      </div>

      {/* Floating Navbar */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-4xl">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-8 py-4 flex justify-between items-center shadow-2xl">
          <div className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            {data.name?.split(' ')[0] || 'Portfolio'}
          </div>
          <div className="hidden md:flex gap-6 text-sm font-medium text-white/70">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#work" className="hover:text-white transition-colors">Works</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#contact" className="bg-white/10 hover:bg-white/20 px-5 py-1.5 rounded-xl border border-white/10 transition-all text-white">Contact</a>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-8 pt-44 pb-32 relative z-10">

        {/* HERO */}
        <section id="about" className="mb-32">
          <div className="inline-block px-4 py-1.5 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-xs font-semibold tracking-widest uppercase text-blue-400 mb-8 shadow-inner">
            ✦ Available for opportunities
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight tracking-tight">
            I'm <span className="bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">{data.name?.split(' ')[0] || 'Creative'}</span>,
            <br />a {data.title || 'Digital Creator'}.
          </h1>
          <p className="text-xl md:text-2xl text-white/50 max-w-3xl leading-relaxed font-light mb-10">
            {data.bio}
          </p>

          {hasSocials && (
            <div className="flex flex-wrap gap-3">
              {data.github && (
                <a href={`https://github.com/${data.github}`} target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 rounded-xl text-sm text-white/70 hover:text-white transition-all">
                  <Github className="w-4 h-4" /> GitHub
                </a>
              )}
              {data.linkedin && (
                <a href={`https://linkedin.com/in/${data.linkedin}`} target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 rounded-xl text-sm text-white/70 hover:text-white transition-all">
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
              )}
              {data.email && (
                <a href={`mailto:${data.email}`}
                  className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-xl text-sm text-white font-semibold transition-all shadow-lg shadow-blue-500/20">
                  <Mail className="w-4 h-4" /> Get in Touch
                </a>
              )}
            </div>
          )}
        </section>

        {/* SKILLS */}
        {data.skills?.length > 0 && (
          <section className="mb-32 border-t border-white/5 pt-20">
            <h2 className="text-xs uppercase tracking-[0.4em] font-bold text-blue-400 mb-12">// Tech Stack</h2>
            <div className="flex flex-wrap gap-3">
              {data.skills.map((skill) => (
                <span key={skill}
                  className="px-5 py-2.5 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl text-sm font-medium text-white/80 hover:bg-white/10 hover:border-blue-400/40 hover:text-white transition-all cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* PROJECTS */}
        {data.projects?.length > 0 && (
          <section id="work" className="mb-32 border-t border-white/5 pt-20">
            <div className="flex items-center gap-4 mb-16">
              <h2 className="text-xs uppercase tracking-[0.4em] font-bold text-blue-400 whitespace-nowrap">// Selected Projects</h2>
              <div className="h-px flex-1 bg-gradient-to-r from-blue-500/30 to-transparent" />
              <span className="text-white/20 font-mono text-xs">{String(data.projects.length).padStart(2,'0')} works</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {data.projects.map((proj, idx) => (
                <div key={proj.id} className="group relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl blur opacity-0 group-hover:opacity-20 transition-all duration-700" />
                  <div className="relative bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden h-full flex flex-col shadow-2xl hover:-translate-y-1 transition-transform duration-500">
                    {proj.imageUrl && (
                      <div className="aspect-video overflow-hidden">
                        <img src={proj.imageUrl} alt={proj.name}
                          className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                      </div>
                    )}
                    <div className="p-8 flex flex-col flex-1">
                      <div className="flex justify-between items-start mb-4">
                        <span className="text-[10px] text-white/30 font-mono uppercase tracking-widest">Project {String(idx+1).padStart(2,'0')}</span>
                        {proj.link && (
                          <a href={proj.link} target="_blank" rel="noreferrer"
                            className="w-8 h-8 flex items-center justify-center bg-white/5 rounded-lg border border-white/10 text-white/40 hover:text-white hover:border-blue-400/50 transition-all">
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                      <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors">
                        {proj.name}
                      </h3>
                      <p className="text-white/50 leading-relaxed mb-8 flex-1 font-light">{proj.description}</p>
                      <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5">
                        {proj.techStack?.map((t) => (
                          <span key={t} className="text-[10px] bg-white/5 px-3 py-1.5 rounded-lg border border-white/5 text-white/60 font-medium">{t}</span>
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
          <section id="experience" className="mb-32 border-t border-white/5 pt-20">
            <h2 className="text-xs uppercase tracking-[0.4em] font-bold text-blue-400 mb-16">// Experience</h2>
            <div className="space-y-8">
              {data.experiences.map((exp, i) => (
                <div key={exp.id}
                  className="p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl hover:bg-white/8 hover:border-white/20 transition-all group">
                  <div className="flex flex-col md:flex-row md:items-start gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-1 group-hover:text-blue-300 transition-colors">{exp.role}</h3>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-blue-400 font-semibold text-sm">{exp.company}</span>
                        <span className="w-1 h-1 rounded-full bg-white/20" />
                        <span className="text-white/40 text-sm font-mono">{exp.duration}</span>
                      </div>
                      <p className="text-white/50 leading-relaxed">{exp.description}</p>
                    </div>
                    <span className="text-4xl font-black text-white/5 font-mono flex-shrink-0">{String(i+1).padStart(2,'0')}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* FOOTER / CONTACT */}
      <footer id="contact" className="relative border-t border-white/5 py-32 px-8 overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <p className="text-xs uppercase tracking-[0.4em] text-blue-400 mb-8">Get In Touch</p>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-10">
            Ready to <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Connect?</span>
          </h2>
          {data.email && (
            <a href={`mailto:${data.email}`}
              className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-full text-white font-bold text-lg transition-all shadow-[0_0_60px_rgba(99,102,241,0.3)] hover:shadow-[0_0_80px_rgba(99,102,241,0.5)] hover:scale-105">
              <Mail className="w-5 h-5" /> {data.email}
            </a>
          )}
          <div className="flex justify-center gap-4 mt-10">
            {data.github && <a href={`https://github.com/${data.github}`} target="_blank" rel="noreferrer" className="text-white/30 hover:text-white text-sm font-mono transition-colors">github/{data.github}</a>}
            {data.linkedin && <span className="text-white/10">·</span>}
            {data.linkedin && <a href={`https://linkedin.com/in/${data.linkedin}`} target="_blank" rel="noreferrer" className="text-white/30 hover:text-white text-sm font-mono transition-colors">linkedin/{data.linkedin}</a>}
          </div>
          <p className="mt-16 text-white/20 text-sm font-mono">{data.name} — Built with Portfoli AI</p>
        </div>
      </footer>
    </div>
  );
};

export default GlassmorphismTemplate;
