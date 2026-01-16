export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website?: string;
  linkedin?: string;
  github?: string;
  profileImage?: string;
  birthDate?: string;
}

export interface Experience {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  bulletPoints: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  graduationYear: string;
  gpa?: string;
  honors?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  startDate?: string;
  endDate?: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  skills: string[];
}

export interface Skills {
  mode: 'simple' | 'categorized';
  simple: string[];
  categorized: SkillCategory[];
}

export interface CustomSection {
  id: string;
  title: string;
  content: string;
  type: 'paragraph' | 'bullets';
  visible: boolean;
  order: number;
  placement?: 'left' | 'right';
}

export interface ResumeColors {
  primary: string;
  secondary: string;
  accent: string;
  text: string;
  background: string;
}

export interface ResumeSection {
  id: string;
  title: string;
  visible: boolean;
  order: number;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  projects: Project[];
  skills: Skills;
  customSections: CustomSection[];
  sections: ResumeSection[];
  colors: ResumeColors;
  template: TemplateType;
  pageFormat: 'letter' | 'a4';
  fontSize: number | 'small' | 'medium' | 'large';
  fontFamily: string;
}

export type TemplateType =
  | 'tech-sidebar'
  | 'business-professional'
  | 'modern-minimal'
  | 'elegant-timeline'
  | 'creative-modern'
  | 'minimal-compact'
  | 'vibrant-gradient'
  | 'executive-sidebar'
  | 'bold-banner'
  | 'timeline-focus'
  | 'dual-tone'
  | 'compact-grid'
  | 'executive-classic'
  | 'harvard-column'
  | 'simply-blue'
  | 'blue-steel'
  | 'finance'
  | 'steady-form'
  | 'quicksilver'
  | 'obsidian-edge'
  | 'classic';

export interface TemplateConfig {
  id: TemplateType;
  name: string;
  description: string;
  category: 'tech' | 'business' | 'creative';
  layout: 'single-column' | 'two-column' | 'sidebar';
  fontFamily: string;
  colorScheme: string[];
  features: string[];
}

export const DEFAULT_COLORS: ResumeColors = {
  primary: '#3b82f6',
  secondary: '#6b7280',
  accent: '#10b981',
  text: '#1f2937',
  background: '#ffffff'
};

export const DEFAULT_SECTIONS: ResumeSection[] = [
  { id: 'summary', title: 'Professional Summary', visible: true, order: 1 },
  { id: 'experience', title: 'Experience', visible: true, order: 2 },
  { id: 'projects', title: 'Projects', visible: true, order: 3 },
  { id: 'education', title: 'Education', visible: true, order: 4 },
  { id: 'skills', title: 'Skills', visible: true, order: 5 },
  { id: 'custom', title: '', visible: true, order: 6 }
];

export const TEMPLATE_CONFIGS: TemplateConfig[] = [
  {
    id: 'tech-sidebar',
    name: 'Tech Sidebar',
    description: 'Perfect for developers and engineers with sidebar layout',
    category: 'tech',
    layout: 'sidebar',
    fontFamily: 'Inter',
    colorScheme: ['#3b82f6', '#06b6d4', '#8b5cf6'],
    features: ['Profile photo', 'Two-column layout', 'Tech-focused design']
  },
  {
    id: 'business-professional',
    name: 'Business Professional',
    description: 'Clean and formal design for corporate roles',
    category: 'business',
    layout: 'single-column',
    fontFamily: 'Georgia',
    colorScheme: ['#1f2937', '#4b5563', '#6b7280'],
    features: ['Single column', 'Professional typography', 'Minimal design']
  },
  {
    id: 'modern-minimal',
    name: 'Modern Minimal',
    description: 'Balanced design for creative and technical roles',
    category: 'creative',
    layout: 'two-column',
    fontFamily: 'Poppins',
    colorScheme: ['#10b981', '#f59e0b', '#ef4444'],
    features: ['Bold sections', 'Modern typography', 'Color accents']
  },
  {
    id: 'elegant-timeline',
    name: 'Elegant Timeline',
    description: 'Timeline-based layout focusing on career progression',
    category: 'business',
    layout: 'single-column',
    fontFamily: 'Lato',
    colorScheme: ['#6366f1', '#8b5cf6', '#ec4899'],
    features: ['Timeline design', 'Career-focused', 'Elegant styling']
  },
  {
    id: 'creative-modern',
    name: 'Creative Modern',
    description: 'Bold and creative design for creative professionals',
    category: 'creative',
    layout: 'two-column',
    fontFamily: 'Source Sans Pro',
    colorScheme: ['#f59e0b', '#ef4444', '#8b5cf6'],
    features: ['Creative layout', 'Bold colors', 'Modern design']
  },
  {
    id: 'minimal-compact',
    name: 'Minimal Compact',
    description: 'Concise two-column layout that keeps key content above the fold',
    category: 'business',
    layout: 'two-column',
    fontFamily: 'Helvetica Neue',
    colorScheme: ['#0f172a', '#1d4ed8', '#38bdf8'],
    features: ['Dense information layout', 'Clear hierarchy', 'Compact spacing']
  },
  {
    id: 'vibrant-gradient',
    name: 'Vibrant Gradient',
    description: 'Colorful stacked cards with gradient headings for creative roles',
    category: 'creative',
    layout: 'single-column',
    fontFamily: 'Nunito',
    colorScheme: ['#f43f5e', '#f97316', '#facc15'],
    features: ['Card-based sections', 'Subtle gradients', 'Emphasis on achievements']
  },
  {
    id: 'executive-sidebar',
    name: 'Executive Sidebar',
    description: 'Premium sidebar layout with generous whitespace for leadership roles',
    category: 'business',
    layout: 'sidebar',
    fontFamily: 'Playfair Display',
    colorScheme: ['#0f172a', '#475569', '#e2e8f0'],
    features: ['Prominent contact column', 'Serif typography', 'ATS-friendly blocks']
  },
  {
    id: 'bold-banner',
    name: 'Bold Banner',
    description: 'Hero banner header with strong typography and stacked content blocks',
    category: 'creative',
    layout: 'single-column',
    fontFamily: 'Montserrat',
    colorScheme: ['#0f172a', '#2563eb', '#fbbf24'],
    features: ['Full-width header banner', 'Labeled content blocks', 'Highlight badges']
  },
  {
    id: 'timeline-focus',
    name: 'Timeline Focus',
    description: 'Vertical timeline that emphasizes career progression and achievements',
    category: 'business',
    layout: 'single-column',
    fontFamily: 'Lato',
    colorScheme: ['#1e293b', '#14b8a6', '#94a3b8'],
    features: ['Vertical spine timeline', 'Date badges', 'Compact detail cards']
  },
  {
    id: 'dual-tone',
    name: 'Dual Tone',
    description: 'Two-tone split layout highlighting contact + skills on a tinted column',
    category: 'tech',
    layout: 'two-column',
    fontFamily: 'Inter',
    colorScheme: ['#0f172a', '#0ea5e9', '#6366f1'],
    features: ['Tinted sidebar', 'Chip-based tags', 'Emphasized metrics']
  },
  {
    id: 'compact-grid',
    name: 'Compact Grid',
    description: 'Dense modular grid for showcasing multiple projects and skills quickly',
    category: 'tech',
    layout: 'two-column',
    fontFamily: 'Rubik',
    colorScheme: ['#111827', '#22c55e', '#f97316'],
    features: ['Card grid layout', 'Metric badges', 'Quick-scan sections']
  },
  {
    id: 'executive-classic',
    name: 'Executive Classic',
    description: 'Traditional single-column layout with clean serif headings for leadership roles',
    category: 'business',
    layout: 'single-column',
    fontFamily: 'Merriweather',
    colorScheme: ['#111827', '#4b5563', '#9ca3af'],
    features: ['Serif header', 'Section dividers', 'ATS-friendly typography']
  },
  {
    id: 'harvard-column',
    name: 'Harvard Column',
    description: 'Two-column academic look with emphasized education and skills stack',
    category: 'business',
    layout: 'two-column',
    fontFamily: 'Lora',
    colorScheme: ['#0f172a', '#0ea5e9', '#64748b'],
    features: ['Emphasized education block', 'Section rulers', 'Condensed spacing']
  },
  {
    id: 'simply-blue',
    name: 'Simply Blue',
    description: 'Soft blue section headers with generous spacing for readability',
    category: 'creative',
    layout: 'single-column',
    fontFamily: 'Nunito',
    colorScheme: ['#2563eb', '#1d4ed8', '#94a3b8'],
    features: ['Color-coded blocks', 'Rounded badges', 'Language strip']
  },
  {
    id: 'blue-steel',
    name: 'Blue Steel',
    description: 'Two-column layout with bold profile card and tinted info sidebar',
    category: 'business',
    layout: 'two-column',
    fontFamily: 'Source Sans Pro',
    colorScheme: ['#0f172a', '#3b82f6', '#e2e8f0'],
    features: ['Hero profile card', 'Contact ribbon', 'Sidebar languages & courses']
  },
  {
    id: 'finance',
    name: 'Finance',
    description: 'Crisp black-and-white stack for finance/legal roles',
    category: 'business',
    layout: 'single-column',
    fontFamily: 'Libre Baskerville',
    colorScheme: ['#111827', '#374151', '#9ca3af'],
    features: ['Strict grids', 'Indented bullets', 'Uppercase headings']
  },
  {
    id: 'steady-form',
    name: 'Steady Form',
    description: 'Balanced two-column engineering format with clear metrics',
    category: 'tech',
    layout: 'two-column',
    fontFamily: 'Karla',
    colorScheme: ['#0f172a', '#0ea5e9', '#10b981'],
    features: ['Metric pills', 'Timeline chips', 'Split summary/experience']
  },
  {
    id: 'quicksilver',
    name: 'Quicksilver',
    description: 'Modern sidebar with rounded cards and language badges',
    category: 'creative',
    layout: 'sidebar',
    fontFamily: 'Work Sans',
    colorScheme: ['#111827', '#f59e0b', '#f97316'],
    features: ['Rounded sidebar', 'Callout cards', 'Photo optional']
  },
  {
    id: 'obsidian-edge',
    name: 'Obsidian Edge',
    description: 'Dark hero header with high-contrast sections for engineering portfolios',
    category: 'tech',
    layout: 'single-column',
    fontFamily: 'Inter',
    colorScheme: ['#0b1120', '#1f2937', '#f8fafc'],
    features: ['Full-width dark hero', 'Iconized section titles', 'Stacked content blocks']
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Traditional ATS-optimized layout with bold section dividers and dense content columns',
    category: 'business',
    layout: 'single-column',
    fontFamily: 'Times New Roman',
    colorScheme: ['#111827', '#4b5563', '#1f2937'],
    features: ['Uppercase headings', 'Dense bullet sections', 'Iconized contact row']
  },
  
];

// Obsidian-specific print settings. This configuration is intended to be permanent
// for the `obsidian-edge` template and should not be modified by other code.
export const OBSIDIAN_PRINT_CONFIG = {
  // Top margin (in inches) to apply for subsequent pages (page 2+).
  subsequentTopMarginIn: 0.5,
  // CSS selectors that should avoid being split across printed pages.
  // These are applied in print CSS as `page-break-inside: avoid` / `break-inside: avoid`.
  avoidBreakSelectors: [
    'article',
    '.article',
    '.rounded-2xl',
    '.bg-white',
    '.bg-black/20',
    '.p-4',
    '.p-5',
    '.p-6'
  ] as string[]
};
