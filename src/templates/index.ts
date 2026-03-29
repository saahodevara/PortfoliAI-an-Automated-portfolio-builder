import { TemplateManifest } from './types';
import { MinimalManifest } from './Minimal/manifest';
import { BentoManifest } from './Bento/manifest';
import { AuroraManifest } from './Aurora/manifest';

// Architecture Requirement: Add a new template by just dropping a new folder into /templates/ 
// and adding one line to this Registry. The builder/ logic never needs to be edited again.
export const TemplateRegistry: Record<string, TemplateManifest> = {
  [MinimalManifest.id]: MinimalManifest,
  [BentoManifest.id]: BentoManifest,
  [AuroraManifest.id]: AuroraManifest,
  // [DarkProManifest.id]: DarkProManifest,
  // [ArchitectManifest.id]: ArchitectManifest
};

export const getTemplateManifest = (id: string): TemplateManifest | undefined => {
  return TemplateRegistry[id];
};

export const getAllTemplates = (): TemplateManifest[] => {
  return Object.values(TemplateRegistry);
};
