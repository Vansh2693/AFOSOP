"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FALLBACK_GUIDES } from "@/lib/guides-data";
import type { GuideArticle } from "@/types/afosop";

export default function GuidesClient() {
  const [guides, setGuides] = useState<GuideArticle[]>(FALLBACK_GUIDES);
  const [activeCategory, setActiveCategory] = useState<string>("ALL");

  useEffect(() => {
    let active = true;

    async function fetchGuides() {
      try {
        const res = await fetch("/api/guides", {
          headers: { Accept: "application/json" },
        });
        if (!res.ok) return;
        const data = (await res.json()) as GuideArticle[];
        if (active && Array.isArray(data) && data.length > 0) {
          setGuides(data);
        }
      } catch {
        // Retain fallback guides gracefully
      }
    }

    fetchGuides();
    return () => {
      active = false;
    };
  }, []);

  const categories = [
    "ALL",
    ...Array.from(new Set(guides.map((g) => g.category))),
  ];

  const filtered =
    activeCategory === "ALL"
      ? guides
      : guides.filter((g) => g.category === activeCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#526B50]/20 pb-6">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`cursor-pointer px-4 py-2 text-xs font-bold tracking-[0.14em] uppercase transition-colors ${
                activeCategory === cat
                  ? "bg-[#243B2E] text-[#EABF35]"
                  : "border border-[#526B50]/30 bg-white text-[#243B2E] hover:border-[#243B2E]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <Link
          href="/audit"
          className="bg-[#EABF35] px-5 py-2.5 text-xs font-extrabold tracking-[0.14em] text-[#243B2E] uppercase hover:bg-[#dfb225]"
        >
          Take SSB Reality Audit &rarr;
        </Link>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((guide) => (
          <article
            key={guide.id}
            className="group flex flex-col justify-between border border-[#526B50]/25 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#243B2E]/45 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="bg-[#526B50]/15 px-2.5 py-1 text-[10px] font-bold tracking-[0.16em] text-[#243B2E] uppercase">
                  {guide.category}
                </span>
                <span className="font-mono text-xs text-[#526B50]">
                  {guide.readTimeMinutes} min read
                </span>
              </div>

              <h2 className="mt-4 text-xl font-extrabold leading-snug text-[#243B2E]">
                <Link
                  href={`/guides/${guide.slug}`}
                  className="hover:text-[#526B50]"
                >
                  {guide.title}
                </Link>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#243B2E]/80">
                {guide.excerpt}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#526B50]/15 pt-4 text-xs">
              <span className="font-semibold text-[#526B50]">
                {guide.author}
              </span>
              <Link
                href={`/guides/${guide.slug}`}
                className="font-extrabold tracking-wider text-[#243B2E] uppercase hover:text-[#526B50]"
              >
                Read Briefing &rarr;
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
