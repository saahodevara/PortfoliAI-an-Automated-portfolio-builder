import { TemplateManifest } from '../types';
import { BentoTemplate } from './index';

export const BentoManifest: TemplateManifest = {
  id: 'bento',
  name: 'Bento Mosaic',
  configSchema: [
    {
      id: 'accentColor',
      label: 'Accent Color',
      type: 'color',
      defaultValue: '#ff4f00' // vibrant orange/red by default
    },
    {
      id: 'gridDensity',
      label: 'Grid Density',
      type: 'select',
      defaultValue: 'compact',
      options: [
        { label: 'Compact Layout', value: 'compact' },
        { label: 'Spacious Layout', value: 'spacious' }
      ]
    }
  ],
  defaultConfig: {
    accentColor: '#ff4f00',
    gridDensity: 'compact'
  },
  dummyData: {
    name: 'Alex Rivera',
    title: 'Senior UI/UX Designer',
    bio: 'I design digital hyper-experiences that merge aesthetic minimalism with extreme functional logic. Exploring the intersection of art and interactivity.',
    skills: ['Figma', 'Framer', 'Prototyping', 'Design Systems', 'User Research', 'CSS/JS', 'Motion Design', 'Webflow'],
    experiences: [
      { id: '1', company: 'Linear', role: 'Staff Product Designer', duration: '2022 - Present', description: 'Driving the core interaction paradigm for the next generation of issue tracking. Unified the design system across web and desktop.' },
      { id: '2', company: 'Vercel', role: 'Senior Designer', duration: '2019 - 2022', description: 'Designed high-conversion marketing surfaces and the core deployment dashboard architecture.' }
    ],
    projects: [
      {
        id: 'p1',
        name: 'Nexus Design System',
        description: 'A comprehensive react-based design system powering over 40+ internal tools with a focus on dark-mode first accessibility.',
        techStack: ['Figma', 'React', 'Storybook'],
        imageUrl: 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?q=80&w=800&auto=format&fit=crop',
        link: 'https://dribbble.com'
      },
      {
        id: 'p2',
        name: 'Fintech Mobile App',
        description: 'Complete reimagining of consumer banking interactions prioritizing speed, clarity, and delightful micro-interactions.',
        techStack: ['Framer', 'Prototyping', 'User Testing'],
        imageUrl: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800&auto=format&fit=crop',
        link: 'https://behance.net'
      }
    ],
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'hello@alexrivera.design',
    twitter: 'https://twitter.com'
  },
  Component: BentoTemplate
};
