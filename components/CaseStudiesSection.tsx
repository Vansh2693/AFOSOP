"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import type { CaseStudyItem } from "@/types/afosop";

const FALLBACK_CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "cs-1",
    slug: "nda-4th-attempt-conference-out-to-recommended",
    candidateName: "Cadet Raghavendra S.",
    entryVertical: "NDA",
    board: "19 SSB Allahabad",
    attemptNumber: 4,
    recommendationStatus: "Recommended (AIR 42)",
    headline: "3x Conference Out -> Root Flaw Fixed -> Recommended",
    summary:
      "Memorized 200+ WAT responses and rehearsed IO answers from coaching PDFs, creating glaring contradictions between Psych and Interview.",
    challenge:
      "3 consecutive Conference Outs (Allahabad & Bhopal). Assessor flagged artificial, rehearsed positivity and inconsistent PIQ depth.",
    intervention:
      "Dismantled all rote WAT/SRT templates in Week 1. Rebuilt authentic decision-making under time pressure and aligned PIQ life-events with real accountability.",
    outcome:
      "Recommended in 4th attempt from 19 SSB Allahabad with clear psychological congruence across Psych, GTO, and IO.",
    mentorNotes:
      "Once he stopped trying to sound like a model candidate and started thinking like an officer, his natural leadership surfaced.",
    featured: true,
    publishedAt: "2026-09-14",
  },
  {
    id: "cs-2",
    slug: "cds-ota-repeater-gto-dominance-to-team-command",
    candidateName: "Aarav Deshmukh",
    entryVertical: "CDS",
    board: "22 SSB Bhopal",
    attemptNumber: 5,
    recommendationStatus: "Recommended (OTA Chennai)",
    headline: "4x Repeater -> Root Flaw Fixed -> Recommended",
    summary:
      "Mistook aggressive shouting in GD and PGT for 'initiative', alienating the group and failing GTO assessment repeatedly.",
    challenge:
      "Screen-in to Conference Out cycle across 4 CDS/AFCAT attempts. Over-dominant in GD/GPE with shallow tactical logic.",
    intervention:
      "Practiced calm, structured listening before speaking, logical GPE prioritization, and supportive team leadership under realistic group tasks.",
    outcome:
      "Recommended at 22 SSB Bhopal in 5th attempt; praised by GTO for calm group cohesion and practical execution.",
    mentorNotes:
      "Volume is not leadership. Clarity under pressure is.",
    featured: true,
    publishedAt: "2026-10-02",
  },
  {
    id: "cs-3",
    slug: "service-entry-acc-hawaldar-to-officer-mindset",
    candidateName: "Hav. Pradeep Kulkarni",
    entryVertical: "OTHER",
    board: "11 SSB Allahabad",
    attemptNumber: 3,
    recommendationStatus: "Recommended (ACC Wing)",
    headline: "2x Service Entry Rejection -> Root Flaw Fixed -> Recommended",
    summary:
      "Carried rigid NCO compliance habits into officer-level problem solving, hesitating to take independent command decisions in SRT and IO.",
    challenge:
      "Two previous ACC rejections due to rank-conditioned deference and inability to articulate independent officer judgment.",
    intervention:
      "Targeted Service Entry restructuring: transitioning from 'executing orders' to 'owning ambiguity, subordinate welfare, and tactical risk'.",
    outcome:
      "Recommended from 11 SSB Allahabad in 3rd attempt for ACC Wing, IMA.",
    mentorNotes:
      "Service candidates have immense field grit; they only need to unlock officer-level cognitive autonomy.",
    featured: true,
    publishedAt: "2026-10-21",
  },
];

export default function CaseStudiesSection() {
  const [studies, setStudies] = useState<CaseStudyItem[]>(FALLBACK_CASE_STUDIES);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadCaseStudies() {
      try {
        const res = await fetch("/api/case-studies", {
          headers: { Accept: "application/json" },
        });
        if (!res.ok) return;
        const data = (await res.json()) as CaseStudyItem[];
        if (active && Array.isArray(data) && data.length > 0) {
          setStudies(data.slice(0, 3));
          setIsLive(true);
        }
      } catch {
        // Gracefully retain fallback mock data when API is unavailable
      }
    }

    loadCaseStudies();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="case-studies"
      className="border-t border-[#526B50]/20 bg-[#F2F3EA] py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#243B2E]/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#526B50] uppercase">
              Digitized Word-of-Mouth &bull;{" "}
              {isLive ? "Verified Case Dossiers" : "Selected Turnaround Dossiers"}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#243B2E] sm:text-4xl">
              Past Rejections &rarr; Root Flaw Fixed &rarr; Recommendation
            </h2>
          </div>
          <Link
            href="/courses/repeaters"
            className="inline-flex items-center border border-[#243B2E] bg-white px-5 py-3 text-xs font-extrabold tracking-[0.14em] text-[#243B2E] uppercase transition-colors hover:bg-[#243B2E] hover:text-white"
          >
            Read Repeater Protocol &rarr;
          </Link>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {studies.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 90}>
              <article className="flex h-full flex-col justify-between border border-[#526B50]/25 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#243B2E]/45 hover:shadow-md">
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[#526B50]/15 pb-3">
                  <span className="bg-[#243B2E] px-2.5 py-1 text-[10px] font-bold tracking-[0.16em] text-[#EABF35] uppercase">
                    {item.entryVertical === "OTHER"
                      ? "SERVICE ENTRY"
                      : item.entryVertical}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#526B50]">
                    Attempt #{item.attemptNumber} &bull; {item.board}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-extrabold leading-snug text-[#243B2E]">
                  {item.candidateName}
                </h3>
                <p className="mt-1 text-xs font-bold tracking-wider text-[#526B50] uppercase">
                  {item.recommendationStatus}
                </p>

                <div className="mt-5 space-y-4 text-sm">
                  <div className="border-l-2 border-[#243B2E]/30 pl-3">
                    <p className="text-[10px] font-bold tracking-[0.16em] text-[#526B50] uppercase">
                      1. Past Rejection Pattern
                    </p>
                    <p className="mt-1 text-[#243B2E]/85">{item.challenge}</p>
                  </div>

                  <div className="border-l-2 border-[#EABF35] pl-3">
                    <p className="text-[10px] font-bold tracking-[0.16em] text-[#243B2E] uppercase">
                      2. Root Flaw Fixed
                    </p>
                    <p className="mt-1 text-[#243B2E]/90">
                      {item.intervention}
                    </p>
                  </div>

                  <div className="border-l-2 border-[#526B50] bg-[#F2F3EA]/70 p-3">
                    <p className="text-[10px] font-bold tracking-[0.16em] text-[#243B2E] uppercase">
                      3. SSB Outcome
                    </p>
                    <p className="mt-1 font-medium text-[#243B2E]">
                      {item.outcome}
                    </p>
                  </div>
                </div>
              </div>

              {item.mentorNotes && (
                <p className="mt-5 border-t border-[#526B50]/15 pt-4 text-xs italic text-[#526B50]">
                  &ldquo;{item.mentorNotes}&rdquo; &mdash; Lt Col Ganesh Sir
                </p>
              )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
