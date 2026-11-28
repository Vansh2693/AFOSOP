"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FALLBACK_GUIDES } from "@/lib/guides-data";
import type { GuideArticle } from "@/types/afosop";

interface GuideReaderClientProps {
  slug: string;
  initialGuide?: GuideArticle | null;
}

export default function GuideReaderClient({
  slug,
  initialGuide = null,
}: GuideReaderClientProps) {
  const [guide, setGuide] = useState<GuideArticle | null>(
    initialGuide || FALLBACK_GUIDES.find((g) => g.slug === slug) || null
  );
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadLiveGuide() {
      try {
        const res = await fetch("/api/guides", {
          headers: { Accept: "application/json" },
        });
        if (!res.ok) return;
        const list = (await res.json()) as GuideArticle[];
        const found = list.find((item) => item.slug === slug);
        if (active && found) {
          setGuide(found);
        }
      } catch {
        // Keep fallback guide if API is offline
      }
    }

    loadLiveGuide();
    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    function updateScrollProgress() {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      setProgress(pct);
    }

    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollProgress);
  }, []);

  if (!guide) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-extrabold text-[#243B2E]">
          Briefing Not Found
        </h1>
        <p className="mt-3 text-sm text-[#243B2E]/80">
          The requested SSB guide could not be located.
        </p>
        <Link
          href="/guides"
          className="mt-6 inline-block bg-[#EABF35] px-6 py-3 text-xs font-extrabold tracking-[0.14em] text-[#243B2E] uppercase"
        >
          Back to Guides Hub
        </Link>
      </div>
    );
  }

  const paragraphs = guide.content
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <>
      {/* READING PROGRESS BAR */}
      <div
        aria-label="Reading progress"
        className="fixed top-0 left-0 z-[60] h-1 w-full bg-[#243B2E]/15"
      >
        <div
          className="h-full bg-[#EABF35] transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <header className="border-b border-[#526B50]/25 pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/guides"
              className="font-mono text-xs font-bold tracking-wider text-[#526B50] uppercase hover:text-[#243B2E]"
            >
              &larr; All Guides
            </Link>
            <span className="text-[#526B50]/40">/</span>
            <span className="bg-[#243B2E] px-2.5 py-1 text-[10px] font-bold tracking-[0.16em] text-[#EABF35] uppercase">
              {guide.category}
            </span>
            <span className="font-mono text-xs text-[#526B50]">
              {guide.readTimeMinutes} min read
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#243B2E] sm:text-4xl">
            {guide.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#243B2E]/80">
            {guide.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4 font-mono text-xs text-[#526B50]">
            <span>By {guide.author}</span>
            <span>&bull;</span>
            <time dateTime={guide.publishedAt}>{guide.publishedAt}</time>
          </div>
        </header>

        {/* YOUTUBE EMBED SLOT */}
        <section
          aria-label="Video Briefing"
          className="mt-8 border border-[#526B50]/30 bg-[#243B2E] p-5 text-[#F2F3EA]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
            <span className="text-[11px] font-bold tracking-[0.18em] text-[#EABF35] uppercase">
              AFOSOP Video Briefing Slot
            </span>
            <span className="font-mono text-[11px] text-[#F2F3EA]/70">
              Lt Col Ganesh Sir &bull; YouTube Analysis
            </span>
          </div>
          <div className="flex aspect-video w-full flex-col items-center justify-center border border-[#526B50]/50 bg-[#1b2d23] p-6 text-center">
            <p className="text-xs font-bold tracking-[0.18em] text-[#EABF35] uppercase">
              YouTube Briefing Embed Ready
            </p>
            <p className="mt-2 max-w-md text-sm text-[#F2F3EA]/80">
              Watch Lt Col Ganesh Sir break down real SSB psychological
              contradictions and PIQ cross-questioning patterns for this topic.
            </p>
          </div>
        </section>

        {/* ARTICLE BODY WITH INLINE AUDIT CTA */}
        <div className="mt-10 space-y-6 text-base leading-relaxed text-[#243B2E]/90">
          {paragraphs.map((para, idx) => (
            <div key={idx} className="space-y-6">
              <p>{para}</p>

              {idx === 1 && (
                <aside className="my-8 border-l-4 border-[#EABF35] bg-white p-6 shadow-sm">
                  <p className="text-[11px] font-bold tracking-[0.18em] text-[#526B50] uppercase">
                    Inline Reality Check
                  </p>
                  <h2 className="mt-1 text-lg font-extrabold text-[#243B2E]">
                    Are You Relying on Memorized Templates Without Realizing It?
                  </h2>
                  <p className="mt-2 text-sm text-[#243B2E]/80">
                    Take the 10-question SSB Readiness Audit to measure your
                    template dependency across Psychology, GTO, and Interview.
                  </p>
                  <Link
                    href="/audit"
                    className="mt-4 inline-block bg-[#EABF35] px-5 py-3 text-xs font-extrabold tracking-[0.14em] text-[#243B2E] uppercase hover:bg-[#dfb225]"
                  >
                    Start 10-Question Audit &rarr;
                  </Link>
                </aside>
              )}
            </div>
          ))}
        </div>

        {/* BOTTOM CONVERSION FOOTER */}
        <div className="mt-12 border border-[#243B2E]/20 bg-[#243B2E] p-7 text-white">
          <p className="text-xs font-bold tracking-[0.18em] text-[#EABF35] uppercase">
            Next Action
          </p>
          <h3 className="mt-1 text-xl font-extrabold">
            Diagnose Your Personal SSB Blind Spots
          </h3>
          <p className="mt-2 text-sm text-[#F2F3EA]/85">
            Reading guides builds awareness; real, truth-seeking training
            refines your execution. Start the audit or explore the Repeater
            Root-Cause Reset.
          </p>
          <div className="mt-5 flex flex-wrap gap-4">
            <Link
              href="/audit"
              className="bg-[#EABF35] px-6 py-3 text-xs font-extrabold tracking-[0.14em] text-[#243B2E] uppercase hover:bg-[#dfb225]"
            >
              Take SSB Reality Audit
            </Link>
            <Link
              href="/courses/repeaters"
              className="border border-[#F2F3EA]/40 px-6 py-3 text-xs font-bold tracking-[0.14em] text-white uppercase hover:border-[#EABF35] hover:text-[#EABF35]"
            >
              Explore Repeaters Track
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
