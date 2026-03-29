import React from 'react';
import { PortfolioData } from '@/types';
// We use CSS Modules to ensure the .hero class here doesn't conflict with .hero in DarkPro
import styles from './Minimal.module.css';

interface MinimalProps {
  data: PortfolioData;
  config: Record<string, any>;
}

export const MinimalTemplate: React.FC<MinimalProps> = ({ data, config }) => {
  // Extract custom template config values or use defaults
  const sidebarPosition = config.sidebarPosition || 'left';
  const glassmorphismStrength = config.glassmorphismStrength || 50;

  return (
    // Alternatively, use Tailwind group scoping: className="group/minimal bg-white text-gray-900"
    // and style inner elements like className="group-hover/minimal:text-blue-500"
    <div className={`${styles.container} ${sidebarPosition === 'right' ? styles.reverse : ''}`}>
      <aside
        className={styles.sidebar}
        style={{
          backgroundColor: `rgba(255, 255, 255, ${glassmorphismStrength / 100})`,
          backdropFilter: `blur(${glassmorphismStrength / 10}px)`
        }}
      >
        <h1 className={styles.name}>{data.name}</h1>
        <p className={styles.title}>{data.title}</p>
        <div className={styles.bio}>{data.bio}</div>
      </aside>

      <main className={styles.main}>
        <section className={styles.hero}>
          <h2>Experience</h2>
          {data.experiences?.map(exp => (
            <div key={exp.id} className={styles.experienceItem}>
              <h3>{exp.company}</h3>
              <p>{exp.role}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
};
