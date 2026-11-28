export type EntryVertical =
  | "NDA"
  | "CDS"
  | "AFCAT"
  | "OTA"
  | "TES"
  | "NCC_SPECIAL"
  | "TGC"
  | "UES"
  | "OTHER";

export interface LeadPayload {
  name: string;
  phone: string;
  email?: string;
  entryVertical: EntryVertical;
  targetBoard?: string;
  attemptCount?: number;
  message?: string;
  source?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

export interface LeadResponse {
  success: boolean;
  leadId: string;
  whatsappUrl: string;
}

export interface AuditQuestionOption {
  id: string;
  label: string;
  score: number;
}

export interface AuditQuestion {
  id: string;
  prompt: string;
  category: "PSYCHOLOGY" | "GTO" | "INTERVIEW" | "SCREENING" | "OLQ_MINDSET";
  weight: number;
  options: AuditQuestionOption[];
}

export interface AuditAnswer {
  questionId: string;
  selectedOptionId: string;
  score: number;
}

export interface AuditSubmissionPayload {
  candidateName: string;
  phone: string;
  email?: string;
  entryVertical: EntryVertical;
  attemptCount?: number;
  answers: AuditAnswer[];
}

export interface OlqCategoryScore {
  category: AuditQuestion["category"];
  score: number;
  maxScore: number;
  percentage: number;
}

export interface AuditBlindSpot {
  title: string;
  severity: "HIGH" | "MEDIUM" | "LOW";
  detail: string;
}

export interface AuditResultResponse {
  submissionId: string;
  totalScore: number;
  maxScore: number;
  percentage: number;
  roteDependenceScore: number;
  originalityScore: number;
  readinessBand: "RECOMMENDATION_READY" | "BORDERLINE" | "FOUNDATION_REQUIRED";
  blindSpots: AuditBlindSpot[];
  olqBreakdown: OlqCategoryScore[];
  recommendations: string[];
  mentorSummary: string;
}

export interface CaseStudyItem {
  id: string;
  slug: string;
  candidateName: string;
  entryVertical: EntryVertical;
  board: string;
  attemptNumber: number;
  recommendationStatus: string;
  headline: string;
  summary: string;
  challenge: string;
  intervention: string;
  outcome: string;
  mentorNotes?: string | null;
  featured: boolean;
  publishedAt: string;
}

export interface GuideArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  entryVertical?: EntryVertical | null;
  excerpt: string;
  content: string;
  readTimeMinutes: number;
  author: string;
  publishedAt: string;
}

/**
 * Exact API route contracts for AFOSOP.
 */
export interface AfosopApiContracts {
  "POST /api/leads": {
    request: LeadPayload;
    response: {
      success: boolean;
      leadId: string;
      whatsappUrl: string;
    };
  };
  "POST /api/audit": {
    request: AuditSubmissionPayload;
    response: AuditResultResponse;
  };
  "GET /api/case-studies": {
    request: void;
    response: CaseStudyItem[];
  };
  "GET /api/guides": {
    request: void;
    response: GuideArticle[];
  };
}
