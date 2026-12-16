export interface Profile {
  fullName: string;
  jobTitle: string;
  location: string;
  introduction: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
}

export interface NavigationLink {
  label: string;
  href: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  repositoryUrl: string;
  isFeatured?: boolean;
  image?: ProjectImage;
  codeSnippet?: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  organization: string;
  details: string[];
}

export interface Certification {
  id: string;
  category: string;
  title: string;
  period?: string;
}

export interface WatchFact {
  id: string;
  label: string;
  text: string;
}

export interface Watch {
  title: string;
  description: string;
  url: string;
  facts: WatchFact[];
}

export interface AboutBlock {
  id: string;
  title: string;
  paragraphs: string[];
}

export type ObjectiveStatus = 'upcoming' | 'searching' | 'planned';

export interface Objective {
  id: string;
  title: string;
  detail: string;
  status: ObjectiveStatus;
  statusLabel: string;
  period?: string;
  missions?: string[];
}

export interface Statistic {
  id: string;
  value: string;
  label: string;
}

export interface SecurityFact {
  id: string;
  label: string;
  text: string;
}
