import React from 'react';
import { PortfolioData } from '../../../types';
import styles from './Bento.module.css';
import { Github, Linkedin, Mail, Twitter, ChevronRight } from 'lucide-react';

interface BentoProps {
  data: PortfolioData;
  config: Record<string, any>;
}

export const BentoTemplate: React.FC<BentoProps> = ({ data, config }) => {
  const accentColor = config.accentColor || '#ff4f00';
  const gridDensity = config.gridDensity || 'compact';
  const gap = gridDensity === 'spacious' ? '2rem' : '1rem';

  return (
    <div className="bg-[#0a0a0a] min-h-screen py-16 text-white font-sans selection:bg-white selection:text-black">
      <div 
        className={styles.container} 
        style={{ 
          '--accent-color': accentColor,
          '--grid-gap': gap
        } as React.CSSProperties}
      >
        {/* --- HERO TILE --- */}
        <div className={`${styles.tile} ${styles.heroTile}`}>
          <h1 className={styles.heroName}>{data.name}</h1>
          <p className={styles.heroTitle}>{data.title}</p>
          <p className="opacity-90 leading-relaxed text-[15px] font-medium max-w-md">
            {data.bio}
          </p>
        </div>

        {/* --- EXPERIENCE TILE --- */}
        <div className={`${styles.tile} ${styles.experienceTile} bg-[#111] border-[#222]`}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold font-display tracking-tight text-white">Experience</h2>
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
              <ChevronRight className="w-4 h-4 text-white/40" />
            </div>
          </div>
          <div className={`space-y-5 pr-2 overflow-y-auto ${styles.hideScroll}`}>
            {data.experiences?.map(exp => (
              <div key={exp.id} className="relative pl-4 border-l-2 border-[var(--accent-color)]">
                <div className="absolute w-2.5 h-2.5 rounded-full bg-[var(--accent-color)] -left-[5.5px] top-1.5 shadow-[0_0_10px_var(--accent-color)]" />
                <h3 className="font-bold text-[15px] text-white leading-tight">{exp.role}</h3>
                <p className="text-[11px] text-neutral-400 font-mono mt-1 mb-2 uppercase tracking-wider">{exp.company} • {exp.duration}</p>
                <p className="text-[13px] text-neutral-400 leading-snug line-clamp-3">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- SKILLS TILE --- */}
        <div className={`${styles.tile} ${styles.skillsTile} bg-gradient-to-br from-[#161616] to-[#0a0a0a] border-[#222]`}>
          <h2 className="text-xl font-bold mb-6 font-display tracking-tight">Toolkit</h2>
          <div className={`flex flex-wrap gap-2.5 overflow-y-auto ${styles.hideScroll}`}>
            {data.skills?.map((skill, i) => (
              <span key={i} className="px-4 py-2 bg-white/5 hover:bg-[var(--accent-color)] hover:text-black hover:scale-105 transition-all cursor-default rounded-2xl text-xs font-semibold border border-white/10 shadow-sm backdrop-blur-md">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* --- PROJECT TILES --- */}
        {data.projects?.slice(0, 2).map((proj, i) => (
          <div 
            key={proj.id} 
            className={`${styles.tile} ${styles.projectTile} group cursor-pointer`}
            style={{ backgroundImage: `url(${proj.imageUrl || 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?q=80&w=800&auto=format&fit=crop'})` }}
          >
            <div className={`${styles.projectOverlay} group-hover:bg-black/60 transition-colors duration-500`}>
              <h3 className="text-3xl font-bold font-display tracking-tight group-hover:-translate-y-2 transition-transform duration-500">{proj.name}</h3>
              <p className="text-[15px] opacity-80 mt-2 line-clamp-2 max-w-lg group-hover:-translate-y-2 transition-transform duration-500 delay-75">{proj.description}</p>
              <div className="flex gap-2 mt-5 group-hover:-translate-y-2 transition-transform duration-500 delay-100">
                {proj.techStack?.slice(0, 3).map(t => (
                  <span key={t} className="text-[11px] px-3 py-1.5 font-bold uppercase tracking-wider bg-black/40 backdrop-blur-md rounded-xl border border-white/20">{t}</span>
                ))}
              </div>
            </div>
            {proj.link && (
              <a href={proj.link} target="_blank" rel="noreferrer" className="absolute top-6 right-6 w-12 h-12 bg-white text-black rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:-rotate-45 shadow-2xl">
                <ChevronRight className="w-6 h-6" />
              </a>
            )}
          </div>
        ))}

        {/* --- SOCIAL TILES --- */}
        {data.github && (
          <a href={data.github} target="_blank" rel="noreferrer" className={`${styles.tile} ${styles.socialTile} bg-[#111] hover:bg-white hover:text-black transition-colors group cursor-pointer border-[#222]`}>
             <Github className="w-10 h-10 group-hover:scale-125 transition-transform duration-300" />
          </a>
        )}
        {data.linkedin && (
          <a href={data.linkedin} target="_blank" rel="noreferrer" className={`${styles.tile} ${styles.socialTile} bg-[#0A66C2] hover:bg-[#004182] transition-colors group cursor-pointer text-white border-transparent`}>
             <Linkedin className="w-10 h-10 group-hover:scale-125 transition-transform duration-300" />
          </a>
        )}
        {data.email && (
           <a href={`mailto:${data.email}`} className={`${styles.tile} ${styles.socialTile} bg-[var(--accent-color)] hover:brightness-110 transition-colors group cursor-pointer text-black border-transparent`}>
             <Mail className="w-10 h-10 group-hover:scale-125 transition-transform duration-300" />
          </a>
        )}
        {data.twitter && (
          <a href={data.twitter} target="_blank" rel="noreferrer" className={`${styles.tile} ${styles.socialTile} bg-[#111] hover:bg-[#1DA1F2] transition-colors group cursor-pointer text-white border-[#222]`}>
             <Twitter className="w-10 h-10 group-hover:scale-125 group-hover:text-white transition-all duration-300" />
          </a>
        )}

      </div>
    </div>
  );
};
