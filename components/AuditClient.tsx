"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useUtmTracker } from "@/hooks/useUtmTracker";
import type {
  AuditAnswer,
  AuditQuestion,
  AuditResultResponse,
  AuditSubmissionPayload,
  EntryVertical,
} from "@/types/afosop";

const AUDIT_QUESTIONS: AuditQuestion[] = [
  {
    id: "psych-1",
    category: "PSYCHOLOGY",
    weight: 1,
    prompt:
      "When you see a negative or challenging word in WAT (e.g., 'DEFEAT', 'QUARREL', 'FAILURE'), what is your immediate instinct?",
    options: [
      {
        id: "psych-1_a",
        label:
          "Recall a pre-memorized 'positive officer' sentence from a coaching PDF or YouTube video.",
        score: 2,
      },
      {
        id: "psych-1_b",
        label:
          "Try to force an artificial moral lesson even if it feels disconnected from the word.",
        score: 5,
      },
      {
        id: "psych-1_c",
        label:
          "Express an honest, practical, cause-and-effect thought grounded in how I actually handle setbacks.",
        score: 10,
      },
    ],
  },
  {
    id: "psych-2",
    category: "PSYCHOLOGY",
    weight: 1,
    prompt:
      "In TAT (Thematic Apperception Test), how do your heroes usually solve crises?",
    options: [
      {
        id: "psych-2_a",
        label:
          "Using a fixed 3-step template (Notice problem -> Call authorities/organize villagers -> Win award).",
        score: 2,
      },
      {
        id: "psych-2_b",
        label:
          "Jumping straight to heroic endings without explaining the practical steps in between.",
        score: 5,
      },
      {
        id: "psych-2_c",
        label:
          "Matching the age/role of the character with realistic resources, effort, and verifiable outcomes.",
        score: 10,
      },
    ],
  },
  {
    id: "psych-3",
    category: "PSYCHOLOGY",
    weight: 1,
    prompt:
      "During SRT (Situation Reaction Test), if you face a situation involving conflict with a senior or friend, you:",
    options: [
      {
        id: "psych-3_a",
        label:
          "Write a textbook 'idealistic' line I wouldn't actually do in real life.",
        score: 2,
      },
      {
        id: "psych-3_b",
        label:
          "Skip to the next SRT or write a vague 3-word response to save time.",
        score: 5,
      },
      {
        id: "psych-3_c",
        label:
          "State a direct, proportionate action that resolves the root issue while maintaining accountability.",
        score: 10,
      },
    ],
  },
  {
    id: "io-4",
    category: "INTERVIEW",
    weight: 1,
    prompt:
      "If the Interviewing Officer (IO) asks why your academic marks dropped in one semester or why you failed a past attempt:",
    options: [
      {
        id: "io-4_a",
        label:
          "Give a rehearsed diplomatic excuse (e.g., 'tough university marking' or 'syllabus mismatch').",
        score: 2,
      },
      {
        id: "io-4_b",
        label:
          "Admit fault vaguely ('I didn't study enough') without explaining what specifically changed afterward.",
        score: 5,
      },
      {
        id: "io-4_c",
        label:
          "Own the exact mistake, state the corrective habit I built, and show measurable proof of recovery.",
        score: 10,
      },
    ],
  },
  {
    id: "piq-5",
    category: "INTERVIEW",
    weight: 1,
    prompt:
      "How closely does your PIQ (Personal Information Questionnaire) reflect your real daily habits and hobbies?",
    options: [
      {
        id: "piq-5_a",
        label:
          "I added hobbies like 'Reading Geopolitics' or 'Jogging' because they sound good to assessors.",
        score: 2,
      },
      {
        id: "piq-5_b",
        label:
          "They are mostly true, though I haven't practiced some of them in the last 6 months.",
        score: 5,
      },
      {
        id: "piq-5_c",
        label:
          "Every entry is 100% verifiable—I can answer 5 levels of follow-up questions on each item.",
        score: 10,
      },
    ],
  },
  {
    id: "gto-6",
    category: "GTO",
    weight: 1,
    prompt:
      "In Group Discussion (GD), when three other candidates are shouting over each other:",
    options: [
      {
        id: "gto-6_a",
        label:
          "Raise my voice even louder so the GTO notices my 'initiative' and speaking time.",
        score: 2,
      },
      {
        id: "gto-6_b",
        label:
          "Stay completely silent until the chaos ends, even if I miss contributing.",
        score: 5,
      },
      {
        id: "gto-6_c",
        label:
          "Wait for a micro-pause, summarize the valid point, and steer the group with calm, structured logic.",
        score: 10,
      },
    ],
  },
  {
    id: "gto-7",
    category: "GTO",
    weight: 1,
    prompt:
      "During Group Planning Exercise (GPE), how do you prioritize multiple emergencies (medical, sabotage, social)?",
    options: [
      {
        id: "gto-7_a",
        label:
          "Follow a rigid memorized priority order regardless of distance, time, or available resources.",
        score: 2,
      },
      {
        id: "gto-7_b",
        label:
          "Focus on the biggest dramatic threat and forget minor time/distance calculations.",
        score: 5,
      },
      {
        id: "gto-7_c",
        label:
          "Split the group logically by time-distance math, urgency, and realistic resource allocation.",
        score: 10,
      },
    ],
  },
  {
    id: "screen-8",
    category: "SCREENING",
    weight: 1,
    prompt:
      "In Stage-1 PPDT, when the hazy picture is shown for 30 seconds, your focus is on:",
    options: [
      {
        id: "screen-8_a",
        label:
          "Forcing a pre-planned story about 'village flood relief' or 'planting trees' onto the image.",
        score: 2,
      },
      {
        id: "screen-8_b",
        label:
          "Writing a long, dramatic plot that I struggle to finish narrating in 60 seconds.",
        score: 5,
      },
      {
        id: "screen-8_c",
        label:
          "Observing exact characters, mood, and setting, then delivering a crisp, logical 60-second narration.",
        score: 10,
      },
    ],
  },
  {
    id: "olq-9",
    category: "OLQ_MINDSET",
    weight: 1,
    prompt:
      "When a mentor gives you honest, direct feedback that highlights a flaw in your thinking, you:",
    options: [
      {
        id: "olq-9_a",
        label:
          "Feel demotivated and look for another academy or YouTube video that tells me I'm 'almost there'.",
        score: 2,
      },
      {
        id: "olq-9_b",
        label:
          "Agree politely on the surface, but keep using my old comfortable habits in practice.",
        score: 5,
      },
      {
        id: "olq-9_c",
        label:
          "Welcome the honest truth, isolate the root flaw, and deliberately practice a real corrective habit.",
        score: 10,
      },
    ],
  },
  {
    id: "olq-10",
    category: "OLQ_MINDSET",
    weight: 1,
    prompt:
      "Why do you genuinely believe you should be recommended at your next SSB?",
    options: [
      {
        id: "olq-10_a",
        label:
          "Because I have memorized the syllabus, practiced 500 WATs, and really want the uniform.",
        score: 2,
      },
      {
        id: "olq-10_b",
        label:
          "Because I am hardworking and decent in academics/sports, so I deserve a chance.",
        score: 5,
      },
      {
        id: "olq-10_c",
        label:
          "Because my daily decisions, accountability under stress, and team utility align with officer standards.",
        score: 10,
      },
    ],
  },
];

const CATEGORY_LABELS: Record<AuditQuestion["category"], string> = {
  PSYCHOLOGY: "Psychological Congruence (TAT/WAT/SRT)",
  GTO: "GTO & Group Command",
  INTERVIEW: "Personal Interview & PIQ Depth",
  SCREENING: "Stage-1 Screening Precision",
  OLQ_MINDSET: "Cognitive Friction & OLQ Mindset",
};

const BAND_STYLES: Record<
  AuditResultResponse["readinessBand"],
  { label: string; badgeClass: string }
> = {
  RECOMMENDATION_READY: {
    label: "Recommendation-Aligned Mindset",
    badgeClass: "bg-[#526B50] text-white",
  },
  BORDERLINE: {
    label: "Borderline / Template Friction Risk",
    badgeClass: "bg-[#EABF35] text-[#243B2E]",
  },
  FOUNDATION_REQUIRED: {
    label: "Root-Cause Restructuring Required",
    badgeClass: "bg-[#243B2E] text-[#EABF35]",
  },
};

export default function AuditClient() {
  const { utm, formatSourceTag } = useUtmTracker();

  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<string, { optionId: string; score: number }>
  >({});
  const [candidateName, setCandidateName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [entryVertical, setEntryVertical] = useState<EntryVertical>("CDS");
  const [attemptCount, setAttemptCount] = useState("1");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AuditResultResponse | null>(null);

  const answeredCount = Object.keys(selectedAnswers).length;
  const allAnswered = answeredCount === AUDIT_QUESTIONS.length;

  function handleSelectOption(questionId: string, optionId: string, score: number) {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: { optionId, score },
    }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!allAnswered) {
      setError(
        `Please answer all ${AUDIT_QUESTIONS.length} diagnostic questions (${answeredCount}/${AUDIT_QUESTIONS.length} completed).`
      );
      return;
    }

    setSubmitting(true);

    const answers: AuditAnswer[] = AUDIT_QUESTIONS.map((q) => {
      const picked = selectedAnswers[q.id];
      return {
        questionId: q.id,
        selectedOptionId: picked.optionId,
        score: picked.score,
      };
    });

    const payload: AuditSubmissionPayload & {
      source?: string;
      utm?: typeof utm;
    } = {
      candidateName: candidateName.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      entryVertical,
      attemptCount: Number(attemptCount) || 0,
      answers,
      source: formatSourceTag("audit_page"),
      utm,
    };

    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as Partial<AuditResultResponse> & {
        error?: string;
      };

      if (!res.ok || !data.submissionId) {
        throw new Error(
          data.error || "Unable to evaluate audit. Please check your inputs."
        );
      }

      setResult(data as AuditResultResponse);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Network error while submitting your SSB Reality Audit."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    const sortedWeakest = [...result.olqBreakdown]
      .sort((a, b) => a.percentage - b.percentage)
      .slice(0, 2);
    const band = BAND_STYLES[result.readinessBand];

    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="border border-[#526B50]/30 bg-white p-6 shadow-sm sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#526B50]/20 pb-6">
            <div>
              <p className="font-mono text-xs font-bold tracking-widest text-[#526B50] uppercase">
                Audit Report &bull; ID #{result.submissionId}
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#243B2E] sm:text-3xl">
                SSB Reality Check Diagnostic
              </h2>
            </div>
            <span
              className={`px-4 py-2 text-xs font-extrabold tracking-[0.14em] uppercase ${band.badgeClass}`}
            >
              {band.label}
            </span>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border border-[#526B50]/20 bg-[#F2F3EA] p-5">
              <p className="text-[11px] font-bold tracking-widest text-[#526B50] uppercase">
                Readiness Score
              </p>
              <p className="mt-2 text-3xl font-extrabold text-[#243B2E]">
                {result.totalScore} / {result.maxScore}
              </p>
            </div>
            <div className="border border-[#526B50]/20 bg-[#F2F3EA] p-5">
              <p className="text-[11px] font-bold tracking-widest text-[#526B50] uppercase">
                Originality Index
              </p>
              <p className="mt-2 text-3xl font-extrabold text-[#243B2E]">
                {Math.round(result.originalityScore ?? result.percentage)}%
              </p>
            </div>
            <div className="border border-[#526B50]/20 bg-[#F2F3EA] p-5">
              <p className="text-[11px] font-bold tracking-widest text-[#526B50] uppercase">
                Rote Dependence
              </p>
              <p className="mt-2 text-3xl font-extrabold text-[#243B2E]">
                {Math.round(result.roteDependenceScore ?? 0)}%
              </p>
            </div>
            <div className="border border-[#526B50]/20 bg-[#243B2E] p-5 text-white">
              <p className="text-[11px] font-bold tracking-widest text-[#EABF35] uppercase">
                Next Mandatory Step
              </p>
              <p className="mt-2 text-sm font-semibold leading-snug">
                1-on-1 PIQ &amp; Blind-Spot Review with Lt Col Ganesh Sir
              </p>
            </div>
          </div>

          {/* OLQ CATEGORY BREAKDOWN */}
          <div className="mt-10">
            <h3 className="text-sm font-extrabold tracking-[0.14em] text-[#243B2E] uppercase">
              5-Dimension OLQ Breakdown
            </h3>
            <div className="mt-4 space-y-4">
              {result.olqBreakdown.map((item) => (
                <div key={item.category}>
                  <div className="flex items-center justify-between text-xs font-bold text-[#243B2E]">
                    <span>{CATEGORY_LABELS[item.category]}</span>
                    <span className="font-mono">
                      {item.score}/{item.maxScore} ({Math.round(item.percentage)}
                      %)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full bg-[#F2F3EA]">
                    <div
                      className="h-full bg-[#526B50] transition-all"
                      style={{ width: `${Math.min(100, item.percentage)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* TOP 2 BLIND SPOTS */}
          <div className="mt-10 border-t border-[#526B50]/20 pt-8">
            <p className="text-xs font-bold tracking-[0.18em] text-[#526B50] uppercase">
              Critical Diagnostic Findings
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-[#243B2E]">
              Your Top 2 SSB Blind Spots
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {Array.isArray(result.blindSpots) && result.blindSpots.length > 0
                ? result.blindSpots.slice(0, 2).map((spot, idx) => (
                    <div
                      key={spot.title}
                      className="border-l-4 border-[#EABF35] bg-[#F2F3EA] p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-mono text-[11px] font-bold text-[#526B50] uppercase">
                          Blind Spot #0{idx + 1}
                        </p>
                        <span className="bg-[#243B2E] px-2 py-0.5 font-mono text-[10px] font-bold text-[#EABF35] uppercase">
                          {spot.severity}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-extrabold text-[#243B2E]">
                        {spot.title}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#243B2E]/85">
                        {spot.detail}
                      </p>
                    </div>
                  ))
                : sortedWeakest.map((weak, idx) => (
                    <div
                      key={weak.category}
                      className="border-l-4 border-[#EABF35] bg-[#F2F3EA] p-4"
                    >
                      <p className="font-mono text-[11px] font-bold text-[#526B50] uppercase">
                        Blind Spot #0{idx + 1} &bull; {Math.round(weak.percentage)}%
                      </p>
                      <p className="mt-1 text-sm font-extrabold text-[#243B2E]">
                        {CATEGORY_LABELS[weak.category]}
                      </p>
                    </div>
                  ))}
            </div>

            <div className="mt-6 border border-[#243B2E]/15 bg-[#F2F3EA]/60 p-5">
              <p className="text-xs font-extrabold tracking-widest text-[#243B2E] uppercase">
                Mentor Assessment Summary
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#243B2E]/90">
                {result.mentorSummary}
              </p>
              {result.recommendations.length > 0 && (
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-[#243B2E]/85">
                  {result.recommendations.map((rec) => (
                    <li key={rec}>{rec}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* 1-ON-1 PIQ REVIEW CTA */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#526B50]/20 bg-[#243B2E] p-6 text-white sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-[#EABF35] uppercase">
                Stop Guessing Before Your Next Board
              </p>
              <p className="mt-1 text-base font-bold">
                Book Your 1-on-1 PIQ Review &amp; Root-Cause Diagnostic
              </p>
            </div>
            <Link
              href="/courses/repeaters"
              className="shrink-0 bg-[#EABF35] px-6 py-3.5 text-xs font-extrabold tracking-[0.14em] text-[#243B2E] uppercase hover:bg-[#dfb225]"
            >
              Book 1-on-1 PIQ Review &rarr;
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const progressPct = Math.round((answeredCount / AUDIT_QUESTIONS.length) * 100);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 border border-[#526B50]/25 bg-white px-5 py-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold tracking-[0.15em] text-[#243B2E] uppercase">
            Diagnostic Progress
          </span>
          <span className="font-mono text-xs font-extrabold text-[#526B50]">
            {answeredCount} / {AUDIT_QUESTIONS.length} Questions Answered ({progressPct}%)
          </span>
        </div>
        <div className="mt-2.5 h-2 w-full overflow-hidden bg-[#F2F3EA]">
          <div
            className="h-full bg-[#EABF35] transition-all duration-300 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {AUDIT_QUESTIONS.map((q, index) => {
          const picked = selectedAnswers[q.id];
          const promptId = `audit-question-${q.id}`;
          return (
            <div
              key={q.id}
              role="group"
              aria-labelledby={promptId}
              className="min-w-0 overflow-hidden border border-[#526B50]/25 bg-white p-5 shadow-sm transition-all duration-300 hover:border-[#526B50]/50 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#526B50]/15 pb-3">
                <span className="font-mono text-xs font-bold text-[#526B50] uppercase">
                  Question {String(index + 1).padStart(2, "0")} / 10
                </span>
                <span className="max-w-full break-words bg-[#F2F3EA] px-2.5 py-1 text-[10px] font-bold tracking-[0.15em] text-[#243B2E] uppercase">
                  {CATEGORY_LABELS[q.category]}
                </span>
              </div>

              <h2
                id={promptId}
                className="mt-4 w-full break-words font-display text-base font-extrabold leading-snug text-[#243B2E]"
              >
                {q.prompt}
              </h2>

              <div className="mt-4 space-y-2.5">
                {q.options.map((opt) => {
                  const isSelected = picked?.optionId === opt.id;
                  return (
                    <label
                      key={opt.id}
                      className={`flex min-w-0 cursor-pointer items-start gap-3 border p-3.5 text-sm transition-all duration-200 ${
                        isSelected
                          ? "border-[#243B2E] bg-[#F2F3EA] font-semibold text-[#243B2E] shadow-xs"
                          : "border-[#526B50]/20 bg-white text-[#243B2E]/85 hover:border-[#526B50]/50 hover:bg-[#F2F3EA]/35"
                      }`}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        value={opt.id}
                        checked={isSelected}
                        onChange={() =>
                          handleSelectOption(q.id, opt.id, opt.score)
                        }
                        className="mt-1 shrink-0 accent-[#243B2E]"
                      />
                      <span className="min-w-0 flex-1 break-words leading-relaxed">
                        {opt.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* CANDIDATE DETAILS */}
        <div className="border border-[#243B2E]/25 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-[11px] font-bold tracking-[0.18em] text-[#526B50] uppercase">
            Final Step
          </p>
          <h2 className="mt-1 text-xl font-extrabold text-[#243B2E]">
            Unlock Your OLQ Breakdown &amp; Blind-Spot Report
          </h2>

          {error && (
            <div
              role="alert"
              className="mt-4 border border-red-700/30 bg-red-50 px-4 py-3 text-xs font-semibold text-red-900"
            >
              {error}
            </div>
          )}

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="audit-name"
                className="block text-xs font-bold tracking-wider text-[#243B2E] uppercase"
              >
                Full Name *
              </label>
              <input
                id="audit-name"
                type="text"
                required
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                placeholder="Your full name"
                className="mt-1.5 w-full border border-[#526B50]/35 bg-[#F2F3EA]/40 px-3.5 py-2.5 text-sm text-[#243B2E] outline-none focus:border-[#243B2E] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="audit-phone"
                className="block text-xs font-bold tracking-wider text-[#243B2E] uppercase"
              >
                WhatsApp / Phone *
              </label>
              <input
                id="audit-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXXXXXXX"
                className="mt-1.5 w-full border border-[#526B50]/35 bg-[#F2F3EA]/40 px-3.5 py-2.5 text-sm text-[#243B2E] outline-none focus:border-[#243B2E] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="audit-email"
                className="block text-xs font-bold tracking-wider text-[#243B2E] uppercase"
              >
                Email (Optional)
              </label>
              <input
                id="audit-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aspirant@example.com"
                className="mt-1.5 w-full border border-[#526B50]/35 bg-[#F2F3EA]/40 px-3.5 py-2.5 text-sm text-[#243B2E] outline-none focus:border-[#243B2E] focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="audit-vertical"
                  className="block text-xs font-bold tracking-wider text-[#243B2E] uppercase"
                >
                  Entry *
                </label>
                <select
                  id="audit-vertical"
                  value={entryVertical}
                  onChange={(e) =>
                    setEntryVertical(e.target.value as EntryVertical)
                  }
                  className="mt-1.5 w-full border border-[#526B50]/35 bg-[#F2F3EA]/40 px-3 py-2.5 text-sm text-[#243B2E] outline-none focus:border-[#243B2E] focus:bg-white"
                >
                  <option value="NDA">NDA</option>
                  <option value="CDS">CDS</option>
                  <option value="AFCAT">AFCAT</option>
                  <option value="OTA">OTA</option>
                  <option value="TES">TES</option>
                  <option value="TGC">TGC</option>
                  <option value="NCC_SPECIAL">NCC</option>
                  <option value="UES">UES/Tech</option>
                  <option value="OTHER">Service/Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="audit-attempts"
                  className="block text-xs font-bold tracking-wider text-[#243B2E] uppercase"
                >
                  Attempts
                </label>
                <input
                  id="audit-attempts"
                  type="number"
                  min={0}
                  max={25}
                  value={attemptCount}
                  onChange={(e) => setAttemptCount(e.target.value)}
                  className="mt-1.5 w-full border border-[#526B50]/35 bg-[#F2F3EA]/40 px-3 py-2.5 text-sm text-[#243B2E] outline-none focus:border-[#243B2E] focus:bg-white"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 w-full cursor-pointer bg-[#EABF35] px-6 py-4 text-xs font-extrabold tracking-[0.16em] text-[#243B2E] uppercase shadow-sm transition-colors hover:bg-[#dfb225] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting
              ? "Analyzing Responses..."
              : "Generate My SSB Reality Report →"}
          </button>
        </div>
      </form>
    </div>
  );
}
