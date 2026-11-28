import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GuideReaderClient from "@/components/GuideReaderClient";
import { FALLBACK_GUIDES } from "@/lib/guides-data";
import {
  buildMetadata,
  generateArticleJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

export function generateStaticParams() {
  return FALLBACK_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = FALLBACK_GUIDES.find((g) => g.slug === slug);

  if (!guide) {
    return buildMetadata({
      title: "SSB Strategy Briefing",
      description:
        "Detailed SSB preparation briefing by Lt Col Ganesh Sir at AFOSOP.",
      path: `/guides/${slug}`,
      type: "article",
    });
  }

  return buildMetadata({
    title: guide.title,
    description: guide.excerpt,
    path: `/guides/${guide.slug}`,
    type: "article",
    publishedTime: guide.publishedAt,
    author: guide.author,
    keywords: [guide.category, "SSB Guide", "AFOSOP", guide.author],
  });
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const fallbackGuide = FALLBACK_GUIDES.find((g) => g.slug === slug) || null;

  const articleJsonLd = fallbackGuide
    ? generateArticleJsonLd({
        title: fallbackGuide.title,
        description: fallbackGuide.excerpt,
        slug: fallbackGuide.slug,
        author: fallbackGuide.author,
        publishedAt: fallbackGuide.publishedAt,
        category: fallbackGuide.category,
      })
    : null;

  return (
    <div className="flex min-h-screen flex-col bg-[#F2F3EA] text-[#243B2E]">
      {articleJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }}
        />
      )}

      <Navbar />

      <main className="flex-1">
        <GuideReaderClient slug={slug} initialGuide={fallbackGuide} />
      </main>

      <Footer />
    </div>
  );
}
