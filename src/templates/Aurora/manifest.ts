import { TemplateManifest } from '../types';
import { AuroraTemplate } from './index';

export const AuroraManifest: TemplateManifest = {
  id: 'aurora',
  name: 'Aurora',
  configSchema: [
    {
      id: 'accentHue',
      label: 'Accent Color Hue',
      type: 'slider',
      defaultValue: 280,
      min: 0,
      max: 360,
    },
    {
      id: 'layoutStyle',
      label: 'Hero Layout',
      type: 'select',
      defaultValue: 'split',
      options: [
        { label: 'Split (Name + Avatar)', value: 'split' },
        { label: 'Centered', value: 'centered' },
      ],
    },
  ],
  defaultConfig: {
    accentHue: 280,
    layoutStyle: 'split',
  },
  dummyData: {
    name: 'Mia Chen',
    title: 'Creative Developer & 3D Artist',
    bio: 'I build immersive digital experiences at the boundary of code and art. Ex-Apple, ex-Figma. Passionate about WebGL, generative design, and shipping fast.',
    email: 'mia@miac.design',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    skills: ['React', 'Three.js', 'WebGL', 'TypeScript', 'GLSL', 'Figma', 'Framer', 'Swift'],
    experiences: [
      {
        id: 'e1',
        company: 'Apple',
        role: 'Senior Creative Developer',
        duration: '2021 – Present',
        description: 'Led the interactive design layer for Apple.com product launch pages, reaching 80M+ users globally.',
      },
      {
        id: 'e2',
        company: 'Figma',
        role: 'Design Engineer',
        duration: '2018 – 2021',
        description: 'Built core canvas rendering optimizations that improved editing FPS by 40% on large files.',
      },
    ],
    projects: [
      {
        id: 'p1',
        name: 'COSMOS',
        description: 'A real-time particle simulation rendered in WebGL, visualizing gravitational forces between stars. Supports up to 200K particles at 60fps.',
        techStack: ['Three.js', 'GLSL', 'React'],
        imageUrl: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=1600&auto=format&fit=crop',
        link: 'https://dribbble.com',
      },
      {
        id: 'p2',
        name: 'Pulse Dashboard',
        description: 'A high-density analytics dashboard with fluid micro-animations, built for real-time financial data at sub-100ms latency.',
        techStack: ['React', 'D3.js', 'TypeScript'],
        imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
        link: 'https://github.com',
      },
    ],
  },
  Component: AuroraTemplate,
};
