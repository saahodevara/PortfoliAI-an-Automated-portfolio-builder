import React from 'react';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { TemplateProps } from './types';

const BrutalistTemplate: React.FC<TemplateProps> = ({ data }) => {
  const firstName = data.name?.split(' ')[0] || 'Me';

  return (
    <div className="min-h-screen bg-[#FFFF00] text-black font-black selection:bg-black selection:text-[#FFFF00]">
      {/* Heavy Border Wrapper */}
      <div className="border-[10px] border-black min-h-screen flex flex-col">

        {/* NAV */}
        <nav className="border-b-[10px] border-black p-5 flex justify-between items-center bg-white">
          <div className="text-xl uppercase tracking-tighter">{data.name}</div>
          <div className="hidden md:flex gap-0">
            {[['#about','About'],['#work','Work'],['#experience','Log'],['#contact','Contact']].map(([href, label]) => (
              <a key={href} href={href}
                className="text-xs uppercase tracking-widest px-5 py-2.5 border-l-[4px] border-black font-black hover:bg-black hover:text-[#FFFF00] transition-colors">
                {label}
              </a>
            ))}
          </div>
        </nav>

        {/* HERO */}
        <header id="about" className="border-b-[10px] border-black p-10 md:p-20 bg-[#FFFF00]">
          <div className="inline-block bg-black text-[#FFFF00] px-5 py-2 mb-10 text-lg uppercase tracking-widest transform -rotate-1">
            PORTFOLIO_v{new Date().getFullYear()}
          </div>
          <h1 className="text-7xl md:text-[9rem] lg:text-[12rem] leading-[0.82] tracking-tighter uppercase break-words mb-10">
            {data.name}
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t-[6px] border-black mt-0">
            <div className="border-b-[6px] md:border-b-0 md:border-r-[6px] border-black p-8">
              <div className="text-3xl uppercase leading-tight mb-6 font-black">{data.title}</div>
              <p className="text-xl font-bold uppercase leading-tight text-black/70">{data.bio}</p>
            </div>
            <div className="p-8 flex flex-col gap-4">
              <div className="text-sm uppercase tracking-widest font-black mb-4">Connect</div>
              {data.github && (
                <a href={`https://github.com/${data.github}`} target="_blank" rel="noreferrer"
                  className="flex items-center gap-3 px-5 py-3 bg-black text-[#FFFF00] text-sm uppercase tracking-widest hover:-translate-y-0.5 shadow-[4px_4px_0_0_rgba(0,0,0,0.4)] active:shadow-none active:translate-y-0 transition-all border-2 border-black font-black">
                  <Github className="w-4 h-4" /> /{data.github}
                </a>
              )}
              {data.linkedin && (
                <a href={`https://linkedin.com/in/${data.linkedin}`} target="_blank" rel="noreferrer"
                  className="flex items-center gap-3 px-5 py-3 bg-[#0000FF] text-white text-sm uppercase tracking-widest hover:-translate-y-0.5 shadow-[4px_4px_0_0_rgba(0,0,0,0.5)] active:shadow-none transition-all border-2 border-black font-black">
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
              )}
              {data.email && (
                <a href={`mailto:${data.email}`}
                  className="flex items-center gap-3 px-5 py-3 bg-[#FF0000] text-white text-sm uppercase tracking-widest hover:-translate-y-0.5 shadow-[4px_4px_0_0_rgba(0,0,0,0.5)] active:shadow-none transition-all border-2 border-black font-black">
                  <Mail className="w-4 h-4" /> Email Me
                </a>
              )}
            </div>
          </div>
        </header>

        {/* SKILLS */}
        {data.skills?.length > 0 && (
          <section className="border-b-[10px] border-black bg-white">
            <div className="p-8 md:p-14 border-b-[6px] border-black bg-[#FF00FF]">
              <h2 className="text-5xl md:text-7xl uppercase tracking-tighter text-white">Skill_Matrix_</h2>
            </div>
            <div className="p-8 md:p-14">
              <div className="flex flex-wrap gap-0">
                {data.skills.map((skill) => (
                  <span key={skill}
                    className="text-lg uppercase tracking-tight font-black px-5 py-3 border-[4px] border-black hover:bg-black hover:text-[#FFFF00] transition-colors cursor-default m-1">
                    #{skill}
                  </span>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* PROJECTS */}
        {data.projects?.length > 0 && (
          <section id="work" className="border-b-[10px] border-black flex-1">
            <div className="p-8 md:p-14 border-b-[10px] border-black bg-[#0000FF] text-white">
              <h2 className="text-5xl md:text-8xl uppercase tracking-tighter">Selected_Works_</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {data.projects.map((proj, idx) => (
                <div key={proj.id}
                  className="border-b-[8px] border-r-0 md:border-r-[8px] last:border-r-0 border-black bg-white hover:bg-[#00FF00] transition-colors duration-100 group cursor-crosshair overflow-hidden">
                  {proj.imageUrl && (
                    <div className="aspect-video overflow-hidden border-b-[6px] border-black">
                      <img src={proj.imageUrl} alt={proj.name}
                        className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-300" />
                    </div>
                  )}
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-8">
                      <span className="text-4xl font-black">[{String(idx+1).padStart(2,'0')}]</span>
                      {proj.link && (
                        <a href={proj.link} target="_blank" rel="noreferrer"
                          className="w-10 h-10 border-[4px] border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                          <ArrowUpRight className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                    <h3 className="text-4xl uppercase leading-tight mb-4 group-hover:translate-x-1 transition-transform">{proj.name}</h3>
                    <p className="text-lg leading-tight uppercase mb-8 font-bold text-black/70">{proj.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {proj.techStack?.map((t) => (
                        <span key={t} className="bg-black text-[#FFFF00] px-3 py-1 text-xs uppercase tracking-tight font-black">#{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
              {/* fillers */}
              {[...Array(data.projects.length % 3 === 0 ? 0 : 3 - (data.projects.length % 3))].map((_, i) => (
                <div key={`f-${i}`} className="hidden md:block bg-[#FFFF00] border-r-[8px] border-black last:border-r-0 min-h-[200px]" />
              ))}
            </div>
          </section>
        )}

        {/* EXPERIENCE */}
        {data.experiences?.length > 0 && (
          <section id="experience" className="border-b-[10px] border-black bg-white">
            <div className="p-8 md:p-14 border-b-[8px] border-black bg-black text-[#FFFF00]">
              <h2 className="text-5xl md:text-7xl uppercase tracking-tighter">Career_Log_</h2>
            </div>
            {data.experiences.map((exp, i) => (
              <div key={exp.id}
                className="border-b-[6px] last:border-b-0 border-black p-8 md:p-14 grid grid-cols-1 md:grid-cols-3 gap-8 hover:bg-[#FFFF00] transition-colors group">
                <div>
                  <div className="text-4xl font-black mb-2">[{String(i+1).padStart(2,'0')}]</div>
                  <div className="text-xs uppercase tracking-widest font-black text-black/60">{exp.duration}</div>
                </div>
                <div className="md:col-span-2">
                  <h3 className="text-3xl uppercase mb-2">{exp.role}</h3>
                  <div className="inline-block bg-black text-[#FFFF00] px-3 py-1 text-sm uppercase tracking-tight font-black mb-4">{exp.company}</div>
                  <p className="text-lg font-bold uppercase leading-tight text-black/70">{exp.description}</p>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* FOOTER */}
        <footer id="contact" className="p-10 md:p-20 bg-white border-t-0 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-3xl uppercase leading-none">&copy;{new Date().getFullYear()} / {data.name}</div>
          {data.email && (
            <a href={`mailto:${data.email}`}
              className="bg-black text-[#FFFF00] px-10 py-5 text-2xl uppercase hover:-translate-x-1 hover:-translate-y-1 shadow-[8px_8px_0_0_rgba(0,0,0,0.3)] active:shadow-none active:translate-x-0 active:translate-y-0 transition-all border-4 border-black font-black">
              Contact_Me
            </a>
          )}
        </footer>
      </div>
    </div>
  );
};

export default BrutalistTemplate;
