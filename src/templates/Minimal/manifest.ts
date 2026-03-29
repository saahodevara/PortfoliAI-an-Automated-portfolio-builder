import { TemplateManifest } from '../types';
import { MinimalTemplate } from './index';

export const MinimalManifest: TemplateManifest = {
  id: 'minimal',
  name: 'Minimal Clean',
  configSchema: [
    {
      id: 'sidebarPosition',
      label: 'Sidebar Position',
      type: 'select',
      defaultValue: 'left',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Right', value: 'right' }
      ]
    },
    {
      id: 'glassmorphismStrength',
      label: 'Glassmorphism Strength (%)',
      type: 'slider',
      defaultValue: 50,
      min: 0,
      max: 100
    }
  ],
  defaultConfig: {
    sidebarPosition: 'left',
    glassmorphismStrength: 50
  },
  dummyData: {
    name: 'Jane Doe',
    title: 'Senior Product Designer',
    bio: 'Crafting digital experiences with a minimal and user-centric approach. Expert in design systems and accessible interfaces.',
    experiences: [
      { id: '1', company: 'Google', role: 'UX Designer', duration: '2020 - Present', description: 'Led design for Google Workspace core features.' },
      { id: '2', company: 'Stripe', role: 'Product Designer', duration: '2018 - 2020', description: 'Redesigned the merchant dashboard improving task success rate by 25%.' }
    ]
  },
  Component: MinimalTemplate
};
