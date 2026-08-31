export interface MindNode {
  id: string;
  label: string;
  category: string;
  summary: string;
  detailedInsight: string;
  keywords: string[];
  angle: number; // 0 to 360 for radial visualization
  distance: number;
}

export interface IntellectualCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'amber' | 'blue' | 'burgundy' | 'green' | 'violet';
  topics: string[];
  thesis: string;
}

export interface LawCase {
  id: string;
  caseName: string;
  year: string;
  citation: string;
  coreIssue: string;
  whyItInterestsMe: string;
  constitutionalPrinciple: string;
  benchQuote?: string;
  keyArticles: string[];
}

export interface UncertaintyTension {
  id: string;
  poleA: string;
  poleB: string;
  question: string;
  exploration: string;
  status: 'unresolved' | 'evolving' | 'paradox';
}

export interface CreativeWork {
  id: string;
  title: string;
  concept: string;
  prompt: string;
  mood: string;
  experiment: string;
  aspectRatio: 'landscape' | 'portrait' | 'square';
  imageUrl: string;
  tags: string[];
}

export interface PoliticalAxis {
  id: string;
  dimension: string;
  leftPole: string;
  rightPole: string;
  leftConcept: string;
  rightConcept: string;
  akashsInquiry: string;
}

export interface HobbyItem {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  reflection: string;
  category: 'intellect' | 'culture' | 'creation' | 'lifestyle';
}

export interface TimelinePhase {
  id: string;
  phase: string;
  descriptor: string;
  reflection: string;
  manifesto: string;
}

export interface ExploringCard {
  id: string;
  topic: string;
  domain: string;
  currentInquiry: string;
  status: string;
}

export interface IdentityLabel {
  id: string;
  label: string;
  category: 'Tech & AI' | 'Statecraft & Law' | 'Mind & Philosophy' | 'Culture & Society' | 'Creation & Learning';
  tagline: string;
  color: string;
}

