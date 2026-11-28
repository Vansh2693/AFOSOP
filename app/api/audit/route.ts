import { NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { buildWhatsAppDeepLink } from "@/lib/whatsapp";
import type {
  AuditBlindSpot,
  AuditQuestion,
  AuditResultResponse,
  EntryVertical,
  OlqCategoryScore,
} from "@/types/afosop";

const entryVerticalSchema = z.enum([
  "NDA",
  "CDS",
  "AFCAT",
  "OTA",
  "TES",
  "NCC_SPECIAL",
  "TGC",
  "UES",
  "OTHER",
]);

const auditAnswerSchema = z.object({
  questionId: z.string().trim().min(1),
  selectedOptionId: z.string().trim().min(1),
  score: z.coerce.number().min(0).max(10),
});

const auditSubmissionSchema = z.object({
  candidateName: z.string().trim().min(2, "Candidate name is required").max(120),
  phone: z.string().trim().min(8, "Valid phone number is required").max(20),
  email: z.string().trim().email("Invalid email").optional().or(z.literal("")),
  entryVertical: entryVerticalSchema,
  attemptCount: z.coerce.number().int().min(0).max(20).optional().default(0),
  answers: z.array(auditAnswerSchema).min(1, "At least one answer is required"),
});

type AuditCategory = AuditQuestion["category"];

const CATEGORY_ORDER: AuditCategory[] = [
  "PSYCHOLOGY",
  "GTO",
  "INTERVIEW",
  "SCREENING",
  "OLQ_MINDSET",
];

function inferCategory(questionId: string, index: number): AuditCategory {
  const normalized = questionId.toUpperCase();
  if (normalized.includes("PSYCH") || normalized.includes("TAT") || normalized.includes("WAT") || normalized.includes("SRT")) {
    return "PSYCHOLOGY";
  }
  if (normalized.includes("GTO") || normalized.includes("GD") || normalized.includes("PGT")) {
    return "GTO";
  }
  if (normalized.includes("IO") || normalized.includes("INTERVIEW") || normalized.includes("PIQ")) {
    return "INTERVIEW";
  }
  if (normalized.includes("SCREEN") || normalized.includes("OIR") || normalized.includes("PPDT")) {
    return "SCREENING";
  }
  if (normalized.includes("OLQ") || normalized.includes("ROTE") || normalized.includes("MINDSET")) {
    return "OLQ_MINDSET";
  }
  return CATEGORY_ORDER[index % CATEGORY_ORDER.length];
}

const BLIND_SPOT_CATALOG: Record<
  AuditCategory,
  {
    title: string;
    detail: string;
    recommendation: string;
  }
> = {
  PSYCHOLOGY: {
    title: "Template-Driven SRTs & TAT Stories",
    detail:
      "Responses show reliance on memorized coaching-book templates rather than authentic, spontaneous officer-like reactions.",
    recommendation:
      "Replace pre-learned TAT/WAT/SRT templates with real-life decision logs grounded in your own PIQ experiences.",
  },
  INTERVIEW: {
    title: "PIQ-Psych Mismatch",
    detail:
      "Personal Interview narratives and self-awareness do not consistently align with projected psychological traits and PIQ facts.",
    recommendation:
      "Audit every line of your PIQ against likely IO cross-questions so your actions, hobbies, and achievements tell one coherent story.",
  },
  GTO: {
    title: "GTO Over-Dominance or Passive Drift",
    detail:
      "Group task approach either forces loud dominance over teammates or hesitates to contribute workable ideas under time pressure.",
    recommendation:
      "Practice functional cooperation in GD/PGT: listen first, build on a teammate's idea, and execute calmly without shouting.",
  },
  SCREENING: {
    title: "Stage-1 Screening Hesitation",
    detail:
      "PPDT narration clarity and OIR speed-accuracy indicate risk of getting filtered out on Day 1 before Stage 2.",
    recommendation:
      "Drill 4-minute PPDT story framing and crisp 60-second narration with daily OIR timed sets.",
  },
  OLQ_MINDSET: {
    title: "Rote Dependence Over Originality",
    detail:
      "Preparation is anchored in external 'right answers' instead of internalizing the 15 OLQs through daily habits.",
    recommendation:
      "Stop collecting sample answers; focus on Lt Col Ganesh Sir's originality framework—honest self-reflection and decisive action.",
  },
};

function computeDeterministicAudit(
  answers: z.infer<typeof auditAnswerSchema>[],
  attemptCount: number
): Omit<AuditResultResponse, "submissionId"> {
  const MAX_PER_QUESTION = 10;

  const categoryTotals = new Map<AuditCategory, { score: number; maxScore: number }>();
  for (const cat of CATEGORY_ORDER) {
    categoryTotals.set(cat, { score: 0, maxScore: 0 });
  }

  let totalScore = 0;
  let maxScore = 0;

  answers.forEach((ans, idx) => {
    const clampedScore = Math.max(0, Math.min(MAX_PER_QUESTION, Math.round(ans.score)));
    const category = inferCategory(ans.questionId, idx);
    const current = categoryTotals.get(category)!;
    current.score += clampedScore;
    current.maxScore += MAX_PER_QUESTION;
    totalScore += clampedScore;
    maxScore += MAX_PER_QUESTION;
  });

  const percentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

  // Deterministic originality & rote-dependence scores
  const mindsetStats = categoryTotals.get("OLQ_MINDSET")!;
  const psychStats = categoryTotals.get("PSYCHOLOGY")!;
  const mindsetPct =
    mindsetStats.maxScore > 0
      ? Math.round((mindsetStats.score / mindsetStats.maxScore) * 100)
      : percentage;
  const psychPct =
    psychStats.maxScore > 0
      ? Math.round((psychStats.score / psychStats.maxScore) * 100)
      : percentage;

  const originalityScore = Math.max(
    5,
    Math.min(100, Math.round(percentage * 0.5 + mindsetPct * 0.3 + psychPct * 0.2))
  );

  // Repeaters with low originality tend to carry higher rote dependence from prior coaching
  const repeaterPenalty = attemptCount > 0 ? Math.min(15, attemptCount * 4) : 0;
  const roteDependenceScore = Math.max(
    0,
    Math.min(100, 100 - originalityScore + Math.round(repeaterPenalty * 0.5))
  );

  const olqBreakdown: OlqCategoryScore[] = CATEGORY_ORDER.filter(
    (cat) => categoryTotals.get(cat)!.maxScore > 0
  ).map((cat) => {
    const stats = categoryTotals.get(cat)!;
    return {
      category: cat,
      score: stats.score,
      maxScore: stats.maxScore,
      percentage: Math.round((stats.score / stats.maxScore) * 100),
    };
  });

  // Sort categories ascending by percentage to surface the top 2 blind spots
  const sortedWeakest = [...olqBreakdown].sort((a, b) => a.percentage - b.percentage);

  const fallbackOrder: AuditCategory[] = ["INTERVIEW", "PSYCHOLOGY", "GTO"];
  const selectedCategories: AuditCategory[] = sortedWeakest.slice(0, 2).map((item) => item.category);
  for (const fb of fallbackOrder) {
    if (selectedCategories.length >= 2) break;
    if (!selectedCategories.includes(fb)) {
      selectedCategories.push(fb);
    }
  }

  const blindSpots: AuditBlindSpot[] = selectedCategories.map((cat) => {
    const catScore = olqBreakdown.find((c) => c.category === cat)?.percentage ?? percentage;
    const entry = BLIND_SPOT_CATALOG[cat];
    return {
      title: entry.title,
      severity: catScore < 45 ? "HIGH" : catScore < 70 ? "MEDIUM" : "LOW",
      detail: entry.detail,
    };
  });

  const recommendations = selectedCategories.map(
    (cat) => BLIND_SPOT_CATALOG[cat].recommendation
  );

  if (roteDependenceScore >= 55) {
    recommendations.push(
      "De-program coaching clichés immediately: rewrite 15 SRTs and 5 TAT stories using only first-hand actions."
    );
  }

  const readinessBand: AuditResultResponse["readinessBand"] =
    percentage >= 75
      ? "RECOMMENDATION_READY"
      : percentage >= 50
      ? "BORDERLINE"
      : "FOUNDATION_REQUIRED";

  const mentorSummary =
    readinessBand === "RECOMMENDATION_READY"
      ? `Strong originality (${originalityScore}%) with low rote dependence (${roteDependenceScore}%). Polish ${blindSpots[0]?.title ?? "minor gaps"} before your board.`
      : readinessBand === "BORDERLINE"
      ? `Potential is visible (${percentage}%), but ${blindSpots[0]?.title ?? "key blind spots"} and ${roteDependenceScore}% rote dependence can hold you back at Conference.`
      : `Current readiness is ${percentage}% with ${roteDependenceScore}% rote dependence. Focus on foundational OLQ clarity and eliminating ${blindSpots[0]?.title ?? "template habits"} first.`;

  return {
    totalScore,
    maxScore,
    percentage,
    roteDependenceScore,
    originalityScore,
    readinessBand,
    blindSpots,
    olqBreakdown,
    recommendations,
    mentorSummary,
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = auditSubmissionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const computed = computeDeterministicAudit(data.answers, data.attemptCount);

    const whatsappUrl = buildWhatsAppDeepLink({
      candidateName: data.candidateName,
      entryVertical: data.entryVertical as EntryVertical,
      attemptCount: data.attemptCount,
      auditScore: computed.totalScore,
      maxAuditScore: computed.maxScore,
      blindSpots: computed.blindSpots.map((b) => b.title),
    });

    let submissionId = `local-${Date.now().toString(36)}`;
    try {
      const submission = await prisma.$transaction(async (tx) => {
        const lead = await tx.lead.create({
          data: {
            name: data.candidateName,
            phone: data.phone,
            email: data.email || null,
            entryVertical: data.entryVertical,
            attemptCount: data.attemptCount,
            source: "ssb-readiness-audit",
            message: `Audit Score: ${computed.totalScore}/${computed.maxScore} (${computed.readinessBand})`,
            whatsappUrl,
          },
        });

        return tx.auditSubmission.create({
          data: {
            leadId: lead.id,
            candidateName: data.candidateName,
            phone: data.phone,
            entryVertical: data.entryVertical,
            attemptCount: data.attemptCount,
            answersJson: JSON.stringify(data.answers),
            totalScore: computed.totalScore,
            maxScore: computed.maxScore,
            roteDependenceScore: computed.roteDependenceScore,
            originalityScore: computed.originalityScore,
            readinessBand: computed.readinessBand,
            blindSpotsJson: JSON.stringify(computed.blindSpots),
            olqBreakdownJson: JSON.stringify(computed.olqBreakdown),
            recommendationsJson: JSON.stringify(computed.recommendations),
          },
        });
      });
      submissionId = submission.id;
    } catch (dbError) {
      console.error("POST /api/audit DB error (returning computed report anyway):", dbError);
    }

    const response: AuditResultResponse = {
      submissionId,
      ...computed,
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error("POST /api/audit error:", error);
    return NextResponse.json(
      { error: "Failed to process audit submission" },
      { status: 500 }
    );
  }
}
