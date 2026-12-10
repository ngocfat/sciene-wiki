export type ElementCategory =
  | 'alkali-metal'
  | 'alkaline-earth'
  | 'transition-metal'
  | 'post-transition'
  | 'metalloid'
  | 'nonmetal'
  | 'halogen'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide';

export type ElementPhase = 'Khí' | 'Lỏng' | 'Rắn';

export interface ChemicalElement {
  number: number;
  symbol: string;
  nameVi: string;
  nameEn: string;
  atomicMass: string;
  category: ElementCategory;
  period: number;
  group: number | null;
  xpos: number;
  ypos: number;
  phase: ElementPhase;
  shells: number[];
  electronConfig: string;
  electronegativity: number | null;
  meltK: number | null;
  boilK: number | null;
  density: string;
  discovered: string;
  summary: string;
  applications: string[];
  compounds: string[];
  keyFact: string;
}

export interface SavedRecord {
  bookmarked: boolean;
  note: string;
  updatedAt: string;
}

export type ScienceDiscipline = 'chemistry' | 'physics' | 'astronomy';

export interface ScienceConcept {
  id: string;
  discipline: ScienceDiscipline;
  articleId?: string;
  title: string;
  titleEn: string;
  eyebrow: string;
  eyebrowEn: string;
  summary: string;
  summaryEn: string;
  formula?: string;
  formulaEn?: string;
  keyPoints: string[];
  keyPointsEn: string[];
  deepDive: string;
  deepDiveEn: string;
  relatedTerms: string[];
  relatedTermsEn: string[];
}
