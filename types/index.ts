import type { StaticImageData } from 'next/image';

export type DeviceView = 'desktop' | 'tablet' | 'mobile';

export interface Screenshot {
  src: StaticImageData;
  alt: string;
}

export type ProjectStatus = 'Live' | 'Complete' | 'In progress';

export interface Project {
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  /** One or two sentences for the homepage and search results. */
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  challenges: { title: string; detail: string }[];
  /** The path a request, or a piece of data, takes through the system. */
  architecture: { name: string; detail: string }[];
  stack: string[];
  /** Shown with a large preview on the homepage. */
  featured: boolean;
  screenshots?: Record<DeviceView, Screenshot>;
  figure?: Screenshot & { caption: string };
  /** Name of a public repository on the GitHub account in data/profile.ts. */
  repository?: string;
  /** Set when the public repository is a fork: who wrote the original, and where it is. */
  upstream?: { author: string; repository: string };
  /** Own part in a project that others also worked on, as stated in the resume. */
  contribution?: string;
  demo?: string;
  /** Authorship or availability facts a reader should know. */
  note?: string;
}

export interface Experience {
  organisation: string;
  role: string;
  period: string;
  location: string;
  points: string[];
}

export interface SkillGroup {
  name: string;
  summary: string;
  items: string[];
  projects: string[];
}

export interface Capability {
  name: string;
  detail: string;
  projects: string[];
}

export interface Orbit {
  name: string;
  capabilities: Capability[];
}

export interface PublicRepository {
  name: string;
  url: string;
  language: string | null;
  pushedAt: string;
}
