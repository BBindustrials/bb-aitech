// src/types/portfolio.ts

export type EvidenceType = 'live' | 'doc' | 'image' | 'repo';

export interface EvidenceItem {
  type: EvidenceType;
  label: string;
  url: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface PortfolioProject {
  id: string;
  number: string;
  status: 'live' | 'client' | 'concept' | 'internal';
  statusLabel: string;
  title: string;
  tagline: string;
  role: string;
  summary: string;
  problem?: string;
  solution?: string;
  stack: string[];
  features?: string[];
  highlights: string[];
  evidence: EvidenceItem[];
  layout?: 'fan' | 'single';
  /** Optional screenshot fan — first image becomes the centre sheet */
  images?: ProjectImage[];
}

export interface PortfolioRole {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  icon: string;
  accent: string;
  skills: string[];
  summary: string;
  status: 'ready' | 'in-progress' | 'coming-soon';
  projects: PortfolioProject[];
  dedicatedPage?: 'software-developer';
}