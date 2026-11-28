import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import YouTubeSection from "@/components/YouTubeSection";
import Reveal from "@/components/Reveal";
import {
  buildMetadata,
  generateEducationalOrganizationJsonLd,
  generateFaqPageJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AFOSOP | Real SSB Mentorship by Lt Col Ganesh Sir",
  description:
    "SSB is not cleared by memorized templates. AFOSOP by Lt Col Ganesh Sir—appreciated by DRDO and DIPR—delivers strict yet friendly, truth-seeking mentorship and real training for NDA, CDS, AFCAT, TES, TGC, NCC, and Service Entry aspirants.",
  path: "/",
  keywords: [
    "SSB Repeaters Coaching",
    "Lt Col Ganesh Sir AFOSOP",
    "DRDO DIPR appreciated SSB training",
    "Root cause SSB preparation",
    "ACC SCO PC SL SSB",
  ],
});

const CONTRAST_ROWS = [
  {
    dimension: "Psychological Tests (TAT / WAT / SRT)",
    conventional:
      "Sells 500+ memorized 'officer-like' WAT sentences and pre-cooked SRT templates that create robotic, contradictory dossiers.",
    afosop:
      "Replaces rote templates with real, honest training. Builds spontaneous thought-action alignment under board timing—a methodology appreciated by DRDO & DIPR.",
  },
  {
    dimension: "Personal Interview & PIQ",
    conventional:
      "Coaches rehearsed 'smart' answers to standard IO questions, which experienced assessors expose within 4 minutes of cross-questioning.",
    afosop:
      "Thorough, supportive PIQ review with Lt Col Ganesh Sir. Helps you discover the truth about your life story, own your gaps calmly, and answer with clarity.",
  },
  {
    dimension: "GTO & Group Dynamics",
    conventional:
      "Encourages loud speaking, artificial dominance, and memorized GTO obstacle tricks that alienate the group.",
    afosop:
      "Builds calm command presence, structured GPE prioritization, and genuine team utility without theatrics.",
  },
  {
    dimension: "Mentorship & Feedback Culture",
    conventional:
      "Sugar-coated praise ('You are almost there, just speak more!') designed to keep students comfortable and paying for repeat batches.",
    afosop:
      "Strict on standards yet warm and friendly in guidance. Sir seeks the truth with you—giving honest, constructive diagnosis and real training to fix what actually matters.",
  },
  {
    dimension: "Who Thrives Here",
    conventional:
      "Casual candidates looking for shortcuts, PDFs, and 14-day magic tricks.",
    afosop:
      "Sincere Repeaters seeking clarity, Service Entry Jawans/NCOs stepping up to officer rank, and Freshers who want real, grounded training from Day 1.",
  },
];

const ENTRY_VERTICALS = [
  {
    href: "/courses/exam-entry",
    badge: "Written + SSB Pipeline",
    title: "Exam Entry",
    entries: "NDA • CDS • AFCAT • OTA",
    summary:
      "For aspirants clearing UPSC/Air Force written exams who cannot afford to waste attempts at the SSB stage due to unexamined thinking habits.",
    cta: "Explore Exam Entry Track",
  },
  {
    href: "/courses/cutoff-entry",
    badge: "Direct Call-Up / Technical",
    title: "Cutoff Entry",
    entries: "TES • TGC • SSC Tech • NCC Special",
    summary:
      "High-competition direct SSB entries where technical or NCC merit gets you to the board—but only structured personality clarity gets you recommended.",
    cta: "Explore Cutoff Entry Track",
  },
  {
    href: "/courses/service-entry",
    badge: "In-Service Commission",
    title: "Service Entry",
    entries: "ACC • SCO • PC SL",
    summary:
      "Tailored for serving soldiers, sailors, and airmen transitioning from rank compliance to independent officer-level command and articulation.",
    cta: "Explore Service Entry Track",
  },
];

const HOMEPAGE_FAQS = [
  {
    question:
      "Why do memorized WAT and SRT templates fail in the SSB psychological test?",
    answer:
      "SSB psychologists evaluate your entire battery (TAT, WAT, SRT, SDT) together with your PIQ and Personal Interview. Memorized lines create unnatural projections that contradict your interview behavior, immediately flagging coached responses.",
  },
  {
    question:
      "How does AFOSOP help repeaters who have been Conference Out multiple times?",
    answer:
      "Lt Col Ganesh Sir conducts a root-cause diagnostic of your previous attempts, identifying the exact cognitive blind spots across Psychology, GTO, and Interview rather than repeating generic mock drills.",
  },
  {
    question: "Should Freshers join AFOSOP or start with basic books?",
    answer:
      "Smart Freshers benefit most by building authentic OLQ habits before bad coaching templates corrupt their natural responses. Take the 10-question SSB Reality Audit first to see where you stand.",
  },
];

export default function HomePage() {
  const orgJsonLd = generateEducationalOrganizationJsonLd();
  const faqJsonLd = generateFaqPageJsonLd(HOMEPAGE_FAQS);

  return (
    <div className="flex min-h-screen flex-col bg-[#F2F3EA] text-[#243B2E]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />

      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden border-b border-[#526B50]/25 bg-[#243B2E] text-[#F2F3EA]">
          <div className="bg-tactical-grid pointer-events-none absolute inset-0 opacity-45" />
          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="animate-fade-up lg:col-span-8">
                <div className="inline-flex flex-wrap items-center gap-2 border border-[#EABF35]/40 bg-[#526B50]/25 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] text-[#EABF35] uppercase">
                  <span>AFOSOP &bull; Mentored by Lt Col Ganesh Sir</span>
                  <span className="text-[#F2F3EA]/40">|</span>
                  <span>Appreciated by DRDO &amp; DIPR</span>
                </div>

                <h1 className="mt-6 text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
                  SSB Is Not Cleared by Memorized Templates. It Is Cleared by
                  Real Training &amp; Honest Self-Clarity.
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F2F3EA]/85 sm:text-lg">
                  Lt Col Ganesh Sir is strict on standards yet friendly and
                  approachable as a mentor—a true{" "}
                  <strong className="text-[#EABF35]">truth-seeker</strong>{" "}
                  focused on giving you real training rather than 500
                  pre-written WAT/SRT lines. Our grounded methodology,
                  appreciated by{" "}
                  <strong className="text-white">DRDO and DIPR</strong>, helps
                  Repeaters, Service Entry candidates, and Freshers build
                  genuine Officer-Like Qualities.
                </p>

                <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <Link
                    href="/audit"
                    className="group inline-flex items-center justify-center bg-[#EABF35] px-7 py-4 text-xs font-extrabold tracking-[0.15em] text-[#243B2E] uppercase shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#dfb225] hover:shadow-lg"
                  >
                    Take 10-Question SSB Reality Audit{" "}
                    <span className="ml-2 inline-block transition-transform duration-200 group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </Link>
                  <Link
                    href="/courses/repeaters"
                    className="inline-flex items-center justify-center border border-[#F2F3EA]/40 bg-transparent px-7 py-4 text-xs font-bold tracking-[0.15em] text-white uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EABF35] hover:text-[#EABF35]"
                  >
                    Repeater Root-Cause Reset
                  </Link>
                </div>
              </div>

              <div className="animate-fade-up lg:col-span-4" style={{ animationDelay: "120ms" }}>
                <div className="border border-[#526B50]/50 bg-[#1b2d23]/95 p-6 shadow-lg backdrop-blur-xs sm:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-bold tracking-[0.2em] text-[#EABF35] uppercase">
                      Core Selection Doctrine
                    </p>
                    <span className="border border-[#EABF35]/35 bg-[#243B2E] px-2 py-0.5 font-mono text-[10px] font-bold text-[#EABF35] uppercase">
                      DRDO &amp; DIPR
                    </span>
                  </div>
                  <ul className="mt-5 space-y-4 text-sm text-[#F2F3EA]/90">
                    <li className="border-b border-[#526B50]/30 pb-3">
                      <span className="block font-bold text-white">
                        01. Real Training, Zero Templates
                      </span>
                      <span className="mt-1 block text-xs text-[#F2F3EA]/75">
                        Assessors spot coached TAT/WAT/SRT patterns instantly.
                        We focus on real training that builds authentic, logical
                        responses.
                      </span>
                    </li>
                    <li className="border-b border-[#526B50]/30 pb-3">
                      <span className="block font-bold text-white">
                        02. Strict Standards, Friendly Truth-Seeking
                      </span>
                      <span className="mt-1 block text-xs text-[#F2F3EA]/75">
                        Sir combines warmth and approachability with honest,
                        truthful feedback—helping you see and fix blind spots
                        without fear.
                      </span>
                    </li>
                    <li>
                      <span className="block font-bold text-white">
                        03. Appreciated by DRDO &amp; DIPR
                      </span>
                      <span className="mt-1 block text-xs text-[#F2F3EA]/75">
                        Grounded psychological and behavioural mentorship
                        recognized for scientific alignment across Repeaters,
                        Freshers, and Service Entry.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTRAST MATRIX */}
        <section id="method" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-3xl">
                <p className="text-xs font-bold tracking-[0.2em] text-[#526B50] uppercase">
                  Real Training Standard &bull; Appreciated by DRDO &amp; DIPR
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#243B2E] sm:text-4xl">
                  Conventional &ldquo;Shortcut&rdquo; Coaching vs. The AFOSOP
                  Method
                </h2>
                <p className="mt-3 text-base text-[#243B2E]/80">
                  Most SSB academies sell comfort and volume. Lt Col Ganesh Sir
                  believes in strict standards paired with friendly, honest
                  mentorship—helping you discover the truth about your strengths
                  and gaps.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={100}>
              <div className="mt-10 overflow-hidden border border-[#243B2E]/20 bg-[#F2F3EA] shadow-sm">
                <div className="grid grid-cols-1 border-b border-[#243B2E]/20 bg-[#243B2E] text-xs font-extrabold tracking-[0.16em] uppercase md:grid-cols-12">
                  <div className="px-5 py-4 text-[#EABF35] md:col-span-3">
                    Assessment Dimension
                  </div>
                  <div className="border-t border-[#526B50]/40 px-5 py-4 text-[#F2F3EA]/75 md:col-span-4 md:border-t-0 md:border-l">
                    Conventional &ldquo;Shortcut&rdquo; Coaching
                  </div>
                  <div className="border-t border-[#526B50]/40 bg-[#1b2d23] px-5 py-4 text-[#EABF35] md:col-span-5 md:border-t-0 md:border-l">
                    The AFOSOP Method (Lt Col Ganesh Sir)
                  </div>
                </div>

                <div className="divide-y divide-[#243B2E]/15">
                  {CONTRAST_ROWS.map((row) => (
                    <div
                      key={row.dimension}
                      className="grid grid-cols-1 bg-white transition-colors duration-200 hover:bg-[#F2F3EA]/30 md:grid-cols-12"
                    >
                      <div className="bg-[#F2F3EA]/60 px-5 py-5 text-sm font-extrabold text-[#243B2E] md:col-span-3">
                        {row.dimension}
                      </div>
                      <div className="border-t border-[#243B2E]/10 px-5 py-5 text-sm leading-relaxed text-[#243B2E]/75 md:col-span-4 md:border-t-0 md:border-l">
                        {row.conventional}
                      </div>
                      <div className="border-t border-[#243B2E]/10 bg-[#F2F3EA]/35 px-5 py-5 text-sm font-medium leading-relaxed text-[#243B2E] md:col-span-5 md:border-t-0 md:border-l">
                        {row.afosop}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* THREE ENTRY VERTICALS GRID */}
        <section
          id="entries"
          className="border-t border-[#526B50]/20 bg-[#F2F3EA] py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div>
                  <p className="text-xs font-bold tracking-[0.2em] text-[#526B50] uppercase">
                    Segmented Preparation Tracks
                  </p>
                  <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#243B2E] sm:text-4xl">
                    Three Entry Verticals. One Real-Training Standard.
                  </h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/courses/repeaters"
                    className="border border-[#243B2E] bg-white px-4 py-2 text-xs font-bold tracking-[0.12em] text-[#243B2E] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#243B2E] hover:text-white"
                  >
                    Repeaters Track
                  </Link>
                  <Link
                    href="/courses/freshers"
                    className="border border-[#243B2E] bg-white px-4 py-2 text-xs font-bold tracking-[0.12em] text-[#243B2E] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#243B2E] hover:text-white"
                  >
                    Freshers Track
                  </Link>
                </div>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {ENTRY_VERTICALS.map((vertical, idx) => (
                <Reveal key={vertical.href} delayMs={idx * 90}>
                  <div className="group flex h-full flex-col justify-between border border-[#526B50]/30 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#243B2E]/50 hover:shadow-md">
                    <div>
                      <span className="inline-block bg-[#526B50]/15 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-[#243B2E] uppercase">
                        {vertical.badge}
                      </span>
                      <h3 className="mt-4 text-2xl font-extrabold text-[#243B2E]">
                        {vertical.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs font-bold tracking-wider text-[#526B50] uppercase">
                        {vertical.entries}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#243B2E]/85">
                        {vertical.summary}
                      </p>
                    </div>

                    <div className="mt-8 border-t border-[#526B50]/15 pt-5">
                      <Link
                        href={vertical.href}
                        className="inline-flex w-full items-center justify-center bg-[#EABF35] px-5 py-3 text-xs font-extrabold tracking-[0.14em] text-[#243B2E] uppercase transition-all duration-200 hover:bg-[#dfb225]"
                      >
                        {vertical.cta}{" "}
                        <span className="ml-1.5 inline-block transition-transform duration-200 group-hover:translate-x-1">
                          &rarr;
                        </span>
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* DIGITIZED WORD-OF-MOUTH SECTION */}
        <CaseStudiesSection />

        {/* MOST WATCHED YOUTUBE BRIEFINGS */}
        <YouTubeSection />

        {/* FINAL REALITY CHECK CTA BANNER */}
        <section className="border-t border-[#526B50]/30 bg-[#243B2E] py-16 text-white">
          <Reveal>
            <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
              <div>
                <p className="text-xs font-bold tracking-[0.2em] text-[#EABF35] uppercase">
                  Honest Diagnostic Before Enrollment
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Are You Ready for the Board, or Dependent on Templates?
                </h2>
                <p className="mt-2 max-w-xl text-sm text-[#F2F3EA]/80">
                  Complete the 10-question SSB Reality Check &amp; Readiness Audit
                  to uncover your top 2 OLQ blind spots and begin real,
                  truth-seeking preparation.
                </p>
              </div>
              <Link
                href="/audit"
                className="group shrink-0 bg-[#EABF35] px-7 py-4 text-xs font-extrabold tracking-[0.15em] text-[#243B2E] uppercase shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#dfb225]"
              >
                Start Readiness Audit{" "}
                <span className="ml-1.5 inline-block transition-transform duration-200 group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
