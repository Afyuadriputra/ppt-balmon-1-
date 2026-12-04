export type ActivityStatus = 'documented' | 'partial' | 'not_evidenced';

export type AttributionStatus =
  | 'confirmed_personal_contribution'
  | 'project_level_evidence'
  | 'pending_mentor_confirmation';

export type LearningPriority = 'high' | 'medium' | 'low';

export type ActivityCategory =
  | 'Manajemen Layanan TI'
  | 'Pengelolaan Data'
  | 'Audit TI'
  | 'Jaringan dan Infrastruktur TI'
  | 'Sistem Informasi'
  | 'Pengolahan Data dan Spasial'
  | 'Multimedia';

export interface RegulationReference {
  id: string;
  shortTitle: string;
  fullTitle: string;
  url: string;
  keyArticles: string[];
  roleInMapping: string;
  legalNote: string;
}

export interface EvidenceItem {
  id: string;
  title: string;
  projectArea: string;
  summary: string;
  evidenceType:
    | 'PRESENTATION_REPORTED'
    | 'SOURCE_INSPECTED'
    | 'TEST_RESULT_RECORDED'
    | 'REPORT_DOCUMENTED';
  verificationLabel: string;
  scope: string;
  date?: string;
  limitations: string[];
  publicationEligible: boolean;
}

export interface PrakomActivity {
  id: number;
  officialTitle: string;
  displayTitle: string;
  category: ActivityCategory;
  articleReference: string;
  expectedOutput: string;
  status: ActivityStatus;
  attribution: AttributionStatus;
  evidenceIds: string[];
  rationale: string;
  gap?: string;
  learningTarget: boolean;
  priority?: LearningPriority;
  expectedLearningOutput?: string;
  requiresMentorApproval?: boolean;
  /** Slide numbers (1-15) where this activity is directly relevant */
  relevantSlides?: number[];
}

export interface PrakomCompetency {
  id: string;
  name: string;
  group: 'Teknis' | 'Manajerial & Sosial Kultural';
  officialLevel: string;
  summary: string;
  relevantExperience: string;
  relatedActivityIds: number[];
  gap: string;
  learningTarget: string;
  evidenceIds: string[];
}

export interface PrakomSummary {
  total: number;
  documented: number;
  partial: number;
  notEvidenced: number;
  learningTargets: number;
  pendingAttribution: number;
  byCategory: Array<{
    category: ActivityCategory;
    total: number;
    documented: number;
    partial: number;
    notEvidenced: number;
    learningTargets: number;
  }>;
}
