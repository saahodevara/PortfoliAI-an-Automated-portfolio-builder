// src/templates/types.ts
import { PortfolioData } from '@/types';

export type FieldType = 'text' | 'textarea' | 'color' | 'switch' | 'slider' | 'select';

export interface ConfigField {
  id: string;
  label: string;
  type: FieldType;
  defaultValue: any;
  placeholder?: string;
  options?: { label: string; value: string | number }[]; // for 'select' type
  min?: number; // for 'slider' type
  max?: number; // for 'slider' type
}

export type ConfigSchema = ConfigField[];

export interface TemplateManifest {
  /** The unique ID of the template */
  id: string;
  /** The human-readable name of the template */
  name: string;
  /** Template-specific settings and UI field configurations */
  configSchema: ConfigSchema;
  /** Dummy data to showcase the design. It uses a Partial PortfolioData. */
  dummyData: Partial<PortfolioData>;
  /** Default custom config for this template */
  defaultConfig: Record<string, any>;
  /** The unique React layout component for this template */
  Component: React.FC<{ data: PortfolioData; config: Record<string, any> }>;
}
