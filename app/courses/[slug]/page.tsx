import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseInquiryForm from "@/components/CourseInquiryForm";
import {
  buildMetadata,
  generateCourseJsonLd,
  generateFaqPageJsonLd,
  serializeJsonLd,
} from "@/lib/seo";
import type { EntryVertical } from "@/types/afosop";

interface CourseConfig {
  slug: string;
  badge: string;
  title: string;
  headline: string;
  subheadline: string;
  defaultVertical: EntryVertical;
  showAttemptCount: boolean;
  audience: string;
  frictionDiagnosis: string[];
  protocolPhases: { phase: string; title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
}

const COURSES: Record<string, CourseConfig> = {
  repeaters: {
    slug: "repeaters",
    badge: "Root-Cause Reset Track",
    title: "SSB Repeaters Personality Restructuring",
    headline:
      "You Were Not Rejected Because of Luck. You Were Rejected Because of Unexamined Patterns.",
    subheadline:
      "Designed for Screen-Out and Conference-Out repeaters looking for honest answers instead of sugar-coated feedback. Lt Col Ganesh Sir—strict on standards yet warm and approachable—helps you shed coached WAT/SRT habits through real training appreciated by DRDO & DIPR.",
    defaultVertical: "CDS",
    showAttemptCount: true,
    audience: "SSB Repeaters (Screen-Out & Conference-Out)",
    frictionDiagnosis: [
      "Contradictions between memorized TAT/WAT/SRT responses and your actual Personal Interview behavior.",
      "Over-rehearsed IO answers that collapse under rapid-fire cross-questioning.",
      "GTO dominance mistaken for leadership, or passive silence mistaken for team cooperation.",
      "Unclear PIQ narrative—unable to justify academic dips, gap years, or past failures with ownership.",
    ],
    protocolPhases: [
      {
        phase: "Phase 01",
        title: "De-Conditioning & Forensic PIQ Audit",
        detail:
          "Every memorized template and borrowed coaching story is dismantled. Lt Col Ganesh Sir audits your PIQ line-by-line to expose inconsistencies.",
      },
      {
        phase: "Phase 02",
        title: "Authentic Psychological Alignment",
        detail:
          "Rebuild TAT, WAT, SRT, and SDT from genuine life experience and logical clarity under strict board timing.",
      },
      {
        phase: "Phase 03",
        title: "High-Friction Interview & GTO Calibration",
        detail:
          "Stress-tested mock interviews and GPE/GD drills focused on calm command, accountability, and practical execution.",
      },
    ],
    faqs: [
      {
        question: "Why do repeaters keep getting Conference Out despite good preparation?",
        answer:
          "Most repeaters layer new coaching tricks over unresolved personality contradictions. Assessors detect the mismatch between your Psych dossier and Interview, resulting in borderline Conference Out verdicts.",
      },
      {
        question: "Will I get personalized PIQ feedback from Lt Col Ganesh Sir?",
        answer:
          "Yes. Root-cause restructuring begins with your individual PIQ and past attempt history, not generic classroom slides.",
      },
    ],
  },
  freshers: {
    slug: "freshers",
    badge: "First-Attempt Foundation Track",
    title: "SSB Freshers Foundation Programme",
    headline:
      "Build Authentic Officer-Like Thinking Before Coaching Templates Corrupt Your Mind.",
    subheadline:
      "Your first SSB attempt is your cleanest opportunity. Learn how assessors actually evaluate OLQs—without memorizing fake positivity or scripted GTO lines.",
    defaultVertical: "NDA",
    showAttemptCount: false,
    audience: "First-Time SSB Aspirants (Freshers)",
    frictionDiagnosis: [
      "Entering the board with YouTube myths about 'positive stories' and 'winning GD by speaking first'.",
      "Underestimating Stage-1 OIR & PPDT narration clarity and crisp group discussion etiquette.",
      "Lack of structured self-awareness when asked about strengths, weaknesses, and life decisions.",
    ],
    protocolPhases: [
      {
        phase: "Phase 01",
        title: "OLQ First Principles",
        detail:
          "Understand what the 15 Officer-Like Qualities look like in daily life, academic choices, and peer interactions.",
      },
      {
        phase: "Phase 02",
        title: "Stage-1 Screening Precision",
        detail:
          "Master logical OIR speed, realistic PPDT perception, and calm, structured 1-minute narration.",
      },
      {
        phase: "Phase 03",
        title: "Clean Stage-2 Execution",
        detail:
          "Develop natural Psych expression, honest Interview articulation, and constructive GTO participation.",
      },
    ],
    faqs: [
      {
        question: "Is AFOSOP too strict for a first-time SSB fresher?",
        answer:
          "Not at all. Lt Col Ganesh Sir is strict on training standards because the SSB board is, yet friendly, patient, and approachable as a mentor. Honest, truth-seeking feedback early on saves you from years of avoidable rejections.",
      },
    ],
  },
  "exam-entry": {
    slug: "exam-entry",
    badge: "Written + SSB Pipeline",
    title: "Exam Entry SSB Mentorship (NDA / CDS / AFCAT / OTA)",
    headline:
      "Clearing the Written Exam Only Buys You Entry at the Gate. Your Thinking Clears the Board.",
    subheadline:
      "Tailored for NDA, CDS, AFCAT, and OTA candidates who have proven academic discipline and now need rigorous psychological and GTO alignment.",
    defaultVertical: "CDS",
    showAttemptCount: true,
    audience: "NDA, CDS, AFCAT & OTA Written-Qualified Aspirants",
    frictionDiagnosis: [
      "Treating SSB like a written exam with 'right answers' instead of a holistic personality assessment.",
      "Weak current-affairs and defence-awareness depth during Personal Interview rapid-fire rounds.",
      "Imbalanced preparation—focusing only on Interview while neglecting TAT/WAT/SRT projection.",
    ],
    protocolPhases: [
      {
        phase: "Phase 01",
        title: "PIQ & Academic Journey Alignment",
        detail:
          "Connect your NDA/CDS/AFCAT preparation journey, extracurriculars, and responsibilities into a coherent officer narrative.",
      },
      {
        phase: "Phase 02",
        title: "Full Psych Battery Calibration",
        detail:
          "Timed TAT, WAT, SRT, and SDT reviews focused on practical actionability rather than heroic fiction.",
      },
      {
        phase: "Phase 03",
        title: "GTO & IO Stress Simulation",
        detail:
          "Real-time GPE, GD, Lecturette, and Personal Interview drills calibrated to NDA/CDS/AFCAT assessor expectations.",
      },
    ],
    faqs: [
      {
        question: "When should I start after my CDS or AFCAT written exam?",
        answer:
          "Immediately. Personality restructuring takes deliberate reflection and practice; waiting for the final call-up letter leaves only time for superficial cramming.",
      },
    ],
  },
  "cutoff-entry": {
    slug: "cutoff-entry",
    badge: "Direct Call-Up / Technical Track",
    title: "Cutoff Entry SSB Mentorship (TES / TGC / SSC Tech / NCC)",
    headline:
      "High Screening Competition Demands Zero Fluff and Crisp Stage-1 & Stage-2 Clarity.",
    subheadline:
      "Direct entries (TES, TGC, SSC Tech, NCC Special) see massive reporting numbers. AFOSOP sharpens your screening edge and technical/NCC interview depth.",
    defaultVertical: "TES",
    showAttemptCount: true,
    audience: "TES, TGC, SSC Tech & NCC Special Entry Aspirants",
    frictionDiagnosis: [
      "High Stage-1 Screen-Out risk due to rushed PPDT stories and chaotic fish-market group discussions.",
      "Engineering or NCC graduates unable to explain practical application of their technical/cadet experience.",
      "Over-reliance on technical jargon without demonstrating people leadership and initiative.",
    ],
    protocolPhases: [
      {
        phase: "Phase 01",
        title: "Stage-1 High-Volume Survival",
        detail:
          "Sharpen OIR accuracy and deliver concise, realistic PPDT stories that command attention in crowded groups.",
      },
      {
        phase: "Phase 02",
        title: "Technical & NCC Dossier Depth",
        detail:
          "Prepare for penetrating IO questions on engineering projects, NCC camps, and practical problem-solving.",
      },
      {
        phase: "Phase 03",
        title: "Psych & GTO Consistency",
        detail:
          "Ensure your psychological projections match your analytical technical background.",
      },
    ],
    faqs: [
      {
        question: "How is Cutoff Entry different from Exam Entry at the SSB?",
        answer:
          "Direct entries often have larger reporting batches at Stage-1 and sharper IO scrutiny on your academic/technical or NCC record. Your articulation must be crisp from Hour 1.",
      },
    ],
  },
  "service-entry": {
    slug: "service-entry",
    badge: "In-Service Commission Track",
    title: "Service Entry SSB Mentorship (ACC / SCO / PC SL)",
    headline:
      "Transition From Executing Orders in Rank to Owning Command as a Commissioned Officer.",
    subheadline:
      "Built specifically for serving Jawans, NCOs, Sailors, and Airmen. Lt Col Ganesh Sir helps you shed rank-conditioned hesitation and project authentic officer judgment.",
    defaultVertical: "OTHER",
    showAttemptCount: true,
    audience: "Serving Personnel (ACC, SCO, PC SL)",
    frictionDiagnosis: [
      "Rank-conditioned deference in GD and Interview—waiting for permission instead of taking independent command.",
      "Translating rich unit/field experience into concise, confident English/articulate officer-level reasoning.",
      "Writing overly procedural SRTs instead of holistic, empathetic officer decisions.",
    ],
    protocolPhases: [
      {
        phase: "Phase 01",
        title: "Mindset Shift: Jawan/NCO to Officer",
        detail:
          "Separate regimental obedience from cognitive autonomy. Learn how assessors evaluate command potential in serving candidates.",
      },
      {
        phase: "Phase 02",
        title: "Articulation & Interview Authority",
        detail:
          "Structure your unit achievements, operational exposure, and motivation for commission with poise and clarity.",
      },
      {
        phase: "Phase 03",
        title: "Psych & GTO Command Calibration",
        detail:
          "Eliminate rigid rule-bound responses in SRT/TAT and lead peers naturally in GTO tasks.",
      },
    ],
    faqs: [
      {
        question: "Does AFOSOP accommodate serving soldiers' duty schedules?",
        answer:
          "Yes. Our structured sessions and 1-on-1 PIQ diagnostics are designed around practical unit and leave constraints.",
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(COURSES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = COURSES[slug];
  if (!course) {
    return buildMetadata({
      title: "Programme Not Found",
      description: "AFOSOP SSB Mentorship Programmes",
      path: `/courses/${slug}`,
    });
  }

  return buildMetadata({
    title: course.title,
    description: course.subheadline,
    path: `/courses/${course.slug}`,
    keywords: [course.title, course.audience, "AFOSOP", "Lt Col Ganesh Sir"],
  });
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = COURSES[slug];

  if (!course) {
    notFound();
  }

  const courseJsonLd = generateCourseJsonLd({
    name: course.title,
    description: course.subheadline,
    slug: course.slug,
    audience: course.audience,
  });

  const faqJsonLd = generateFaqPageJsonLd(course.faqs);

  return (
    <div className="flex min-h-screen flex-col bg-[#F2F3EA] text-[#243B2E]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(courseJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />

      <Navbar />

      <main className="flex-1">
        {/* COURSE HERO */}
        <section className="relative overflow-hidden border-b border-[#526B50]/25 bg-[#243B2E] py-16 text-[#F2F3EA]">
          <div className="bg-tactical-grid pointer-events-none absolute inset-0 opacity-40" />
          <div className="animate-fade-up relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="border border-[#EABF35]/50 bg-[#526B50]/25 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#EABF35] uppercase">
                {course.badge}
              </span>
              <span className="font-mono text-xs text-[#F2F3EA]/75">
                Mentorship by Lt Col Ganesh Sir &bull; Appreciated by DRDO &amp; DIPR
              </span>
            </div>

            <h1 className="mt-5 max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              {course.headline}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#F2F3EA]/85 sm:text-lg">
              {course.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/audit"
                className="bg-[#EABF35] px-6 py-3.5 text-xs font-extrabold tracking-[0.15em] text-[#243B2E] uppercase hover:bg-[#dfb225]"
              >
                Take 10-Question Reality Audit First &rarr;
              </Link>
              <Link
                href="/#method"
                className="border border-[#F2F3EA]/35 px-6 py-3.5 text-xs font-bold tracking-[0.15em] text-white uppercase hover:border-[#EABF35] hover:text-[#EABF35]"
              >
                See AFOSOP Contrast Matrix
              </Link>
            </div>
          </div>
        </section>

        {/* BODY + INQUIRY FORM */}
        <section className="py-16">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="space-y-12 lg:col-span-7">
              <div>
                <p className="text-xs font-bold tracking-[0.2em] text-[#526B50] uppercase">
                  Honest Truth-Seeking Diagnosis
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-[#243B2E]">
                  What Actually Blocks Candidates in This Track
                </h2>
                <ul className="mt-5 space-y-3">
                  {course.frictionDiagnosis.map((point, idx) => (
                    <li
                      key={point}
                      className="flex gap-3.5 border border-[#526B50]/20 bg-white p-4 text-sm leading-relaxed text-[#243B2E]/90"
                    >
                      <span className="font-mono text-xs font-extrabold text-[#526B50]">
                        0{idx + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-bold tracking-[0.2em] text-[#526B50] uppercase">
                  Restructuring Architecture
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-[#243B2E]">
                  The AFOSOP 3-Phase Intervention
                </h2>
                <div className="mt-5 space-y-4">
                  {course.protocolPhases.map((step) => (
                    <div
                      key={step.phase}
                      className="border-l-4 border-[#EABF35] bg-white p-5 shadow-sm"
                    >
                      <p className="font-mono text-[11px] font-bold tracking-widest text-[#526B50] uppercase">
                        {step.phase}
                      </p>
                      <h3 className="mt-1 text-lg font-extrabold text-[#243B2E]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#243B2E]/85">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold tracking-[0.2em] text-[#526B50] uppercase">
                  Direct Answers
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-[#243B2E]">
                  Frequently Asked Questions
                </h2>
                <div className="mt-5 space-y-4">
                  {course.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="border border-[#526B50]/20 bg-white p-5"
                    >
                      <h3 className="text-sm font-extrabold text-[#243B2E]">
                        {faq.question}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#243B2E]/80">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="sticky top-24">
                <CourseInquiryForm
                  courseSlug={course.slug}
                  courseTitle={course.title}
                  defaultVertical={course.defaultVertical}
                  showAttemptCount={course.showAttemptCount}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
