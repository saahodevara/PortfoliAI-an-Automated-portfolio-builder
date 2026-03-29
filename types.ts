
export interface User {
  id: string;
  name: string;
  title: string;
  email: string;
  emailVerified: boolean;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  techStack: string[];
  imageUrl: string;
  description: string;
  link: string;
  userStory?: string;        // Portfolio page: user stories
}

/* ── Business-specific interfaces ──────────────────── */
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl?: string;
  linkedin?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  imageUrl?: string;
  link?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;             // e.g. "$49/mo" or "Contact for pricing"
  imageUrl?: string;
  purchaseLink?: string;
  featured?: boolean;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  content: string;
  rating: number;            // 1-5
  avatarUrl?: string;
}

export type DynamicFieldType =
    | 'text' | 'textarea' | 'url' | 'email' | 'select' | 'list'
    | 'color' | 'switch' | 'slider';

export interface DynamicField {
    id: string;
    label: string;
    type: DynamicFieldType;
    placeholder?: string;
    required?: boolean;
    options?: string[];
    hint?: string;
    default?: string;
    min?: number;
    max?: number;
    step?: number;
}

export type TemplateCategory = 'fresher' | 'employee' | 'business';

export interface Template {
  id: string;
  name: string;
  description: string;
  bestFor: string;
  speedScore?: number;
  previewImage: string;
  tags: string[];
  category?: TemplateCategory | string;
  accentColor?: string;
  dynamicFields?: DynamicField[];
}

export type PortfolioPurpose = 'Job Search' | 'Business';

export interface PortfolioData {
  templateId?: string;
  templateConfig?: Record<string, any>;
  purpose: PortfolioPurpose;
  name: string;             // Personal or Business Name
  bio: string;              // Personal Bio or About Business / Brand Story
  title: string;
  skills: string[];
  github: string;
  linkedin: string;
  email: string;
  // Socials
  instagram?: string;
  twitter?: string;
  // Professional
  experiences: Experience[];
  projects: Project[];

  // ── Business: Homepage ──
  logoUrl?: string;              // Company logo
  heroHeadline?: string;         // Featured headline / tagline
  heroSubtext?: string;          // Featured sub-copy

  // ── Business: About Us ──
  companyInfo?: string;          // Company information paragraph
  brandStory?: string;           // Brand origin / narrative
  teamMembers?: TeamMember[];    // Team members list

  // ── Business: Contact page ──
  phone?: string;                // Phone number
  location?: string;             // Physical address / city
  mapEmbedUrl?: string;          // Google Maps embed URL

  // ── Business: Portfolio / Project page ──
  // (uses existing `projects` array — userStory field added there)

  // ── Business: Blog ──
  blogPosts?: BlogPost[];

  // ── Business: Product page ──
  products?: Product[];

  // ── Business: Landing page ──
  ctaHeadline?: string;          // Call-to-action headline
  ctaSubtext?: string;           // Persuasive supporting copy
  ctaButtonText?: string;        // CTA button label
  ctaButtonLink?: string;        // CTA button URL
  leadCapturePlaceholder?: string; // Lead form placeholder text

  // ── Business: FAQ page ──
  faqs?: FAQ[];

  // ── Business: Testimonials ──
  testimonials?: Testimonial[];

  // Legacy numeric fields
  customersCount?: string;
  reviews?: string;
}

export interface GalleryItem {
  id: string;
  name: string;
  title: string;
  category: 'Developer' | 'Designer' | 'Data Scientist' | 'Marketing' | 'Finance' | 'Writing' | 'Product';
  tech: string[];
  image: string;
  fullData: PortfolioData;
}
