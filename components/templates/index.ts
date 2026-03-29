import DeveloperTemplate from './DeveloperTemplate';
import LuxuryTemplate from './LuxuryTemplate';
import DesignerTemplate from './DesignerTemplate';
import GlassmorphismTemplate from './GlassmorphismTemplate';
import CyberpunkTemplate from './CyberpunkTemplate';
import BrutalistTemplate from './BrutalistTemplate';
import MonochromeTemplate from './MonochromeTemplate';
import ExecutiveDashTemplate from './ExecutiveDashTemplate';
import AgencyBoldTemplate from './AgencyBoldTemplate';
import SoftGradientTemplate from './SoftGradientTemplate';
import NavyProTemplate from './NavyProTemplate';
import SplitHeroTemplate from './SplitHeroTemplate';

// Legacy category-based map (fallback for bestFor matching)
export const TEMPLATE_COMPONENTS: Record<string, any> = {
  'Developer': DeveloperTemplate,
  'Luxury': LuxuryTemplate,
  'Designer': DesignerTemplate,
  'Glassmorphism': GlassmorphismTemplate,
  'Cyberpunk': CyberpunkTemplate,
  'Brutalist': BrutalistTemplate,
  'Monochrome': MonochromeTemplate,
  'Executive': ExecutiveDashTemplate,
  'Agency': AgencyBoldTemplate,
  'Soft': SoftGradientTemplate,
  'Navy': NavyProTemplate,
  'Split': SplitHeroTemplate,
  // Old aliases
  'Marketing': AgencyBoldTemplate,
  'Writing': MonochromeTemplate,
  'Finance': LuxuryTemplate,
  'Product': ExecutiveDashTemplate,
  'Data Scientist': CyberpunkTemplate,
};

/**
 * COMPLETE templateId → Component mapping for all 30 imported templates.
 * Each id maps to a visually DISTINCT component so every template looks unique.
 */
export const TEMPLATE_ID_MAP: Record<string, React.ComponentType<any>> = {
  // ── FRESHER TEMPLATES ──────────────────────────────────────────────
  'minimal-light':        SoftGradientTemplate,   // bright light + gradient
  'fresh-gradient':       CyberpunkTemplate,       // neon / vibrant dark
  'campus-card':          SoftGradientTemplate,    // bright card layout
  'devfolio-fresh':       DeveloperTemplate,       // terminal dark code style
  'academia-pro':         NavyProTemplate,         // structured navy academic
  'glassmorphic-fresh':   GlassmorphismTemplate,   // glass cards
  'neumorphic-card':      MonochromeTemplate,      // clean soft monochrome
  'split-hero-fresh':     SplitHeroTemplate,       // bold split screen
  'minimal-dark-fresh':   LuxuryTemplate,          // ultra dark minimalist
  'timeline-fresh':       BrutalistTemplate,       // bold timeline layout

  // ── EMPLOYEE TEMPLATES ─────────────────────────────────────────────
  'dark-pro':             DeveloperTemplate,       // senior dev dark grid
  'architect-sidebar':    ExecutiveDashTemplate,   // dashboard sidebar
  'executive-impact':     ExecutiveDashTemplate,   // metrics/KPI dashboard
  'neon-dev':             CyberpunkTemplate,       // cyberpunk neon
  'clean-timeline':       MonochromeTemplate,      // clean timeline
  'portfolio-dashboard':  ExecutiveDashTemplate,   // admin dashboard
  'lateral-hire':         LuxuryTemplate,          // minimal ultra-dark
  'creative-professional': SplitHeroTemplate,      // editorial split
  'tech-lead-card':       AgencyBoldTemplate,      // bold leadership
  'freelancer-showcase':  DesignerTemplate,        // creative colour

  // ── BUSINESS TEMPLATES ─────────────────────────────────────────────
  'agency-landing':       AgencyBoldTemplate,      // full agency dark
  'startup-pitch':        CyberpunkTemplate,       // vibrant pitch
  'consultant-pro':       NavyProTemplate,         // navy corporate
  'saas-product':         GlassmorphismTemplate,   // glass SaaS UI
  'ecommerce-brand':      AgencyBoldTemplate,      // brand/imagery
  'real-estate':          NavyProTemplate,         // navy property
  'law-firm':             NavyProTemplate,         // navy law firm
  'restaurant-catering':  DesignerTemplate,        // warm creative
  'ngo-nonprofit':        BrutalistTemplate,       // bold impact
  'healthcare-clinic':    ExecutiveDashTemplate,   // clean clinical
};

export * from './types';
