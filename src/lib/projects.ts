import type { Locale } from './i18n';

export type ProjectText = string | Record<Locale, string>;

interface ProjectImage {
  image: string;
  width: number;
  height: number;
  alt: ProjectText;
}

interface ProjectDetails {
  platform: ProjectText;
  engine?: ProjectText;
  role: ProjectText;
  team?: ProjectText;
  context?: ProjectText;
  contribution?: ProjectText;
  trailerId?: string;
  trailerPoster?: string | ProjectImage;
  jam?: { name: string; url: string };
  gameplay?: ProjectText[];
  features?: { title: ProjectText; description: ProjectText }[];
  competitionResult?: { award?: ProjectText; summary: ProjectText; url: string };
  controls?: { input: ProjectText; action: ProjectText }[];
  collaborators?: { name: string; role?: ProjectText; me?: boolean }[];
  links?: { label: ProjectText; url: string }[];
  screenshots?: (ProjectImage & { caption?: ProjectText })[];
}

export interface Project {
  type: string;
  title: string;
  slug?: string;
  featured?: boolean;
  status?: ProjectText;
  category: ProjectText;
  description: ProjectText;
  experienceSummary?: ProjectText;
  backgroundImage: string;
  imageAlt: ProjectText;
  imageWidth: number;
  imageHeight: number;
  link: string;
  linkLabel?: ProjectText;
  sourceLabel?: ProjectText;
  sourceUrl?: string;
  details?: ProjectDetails;
}

export type DetailedProject = Project & { slug: string; details: ProjectDetails };

export function projectText(value: ProjectText, locale: Locale): string {
  return typeof value === 'string' ? value : value[locale];
}
