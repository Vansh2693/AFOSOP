import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://afosop.in";

export const BRAND_NAME = "AFOSOP";
export const BRAND_FULL_NAME =
  "AFOSOP — Armed Forces Officers Selection Oriented Programme";
export const MENTOR_NAME = "Lt Col Ganesh Sir";

export interface BuildMetadataOptions {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  author?: string;
}

/**
 * Generates standardized Next.js Metadata for AFOSOP public routes.
 */
export function buildMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  type = "website",
  publishedTime,
  author = MENTOR_NAME,
}: BuildMetadataOptions): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${SITE_URL}${normalizedPath}`;
  const fullTitle = title.includes(BRAND_NAME)
    ? title
    : `${title} | ${BRAND_NAME} by ${MENTOR_NAME}`;

  return {
    title: fullTitle,
    description,
    keywords: [
      "AFOSOP",
      "Lt Col Ganesh Sir",
      "SSB preparation",
      "SSB coaching",
      "SSB repeaters",
      "OLQ personality restructuring",
      "NDA CDS AFCAT SSB",
      ...keywords,
    ],
    authors: [{ name: author }],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: BRAND_FULL_NAME,
      locale: "en_IN",
      type,
      ...(type === "article" && publishedTime
        ? { publishedTime, authors: [author] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

/**
 * Serializes JSON-LD safely for inline <script type="application/ld+json">.
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function generateEducationalOrganizationJsonLd(): Record<
  string,
  unknown
> {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: BRAND_FULL_NAME,
    alternateName: BRAND_NAME,
    url: SITE_URL,
    description:
      "Real, template-free SSB mentorship and Officer-Like Qualities (OLQ) training led by Lt Col Ganesh Sir—strict on standards, friendly in guidance, truth-seeking, and appreciated by DRDO and DIPR.",
    founder: {
      "@type": "Person",
      name: MENTOR_NAME,
      jobTitle: "Chief SSB Mentor & Founder",
    },
    areaServed: "IN",
    knowsAbout: [
      "Services Selection Board (SSB)",
      "Officer Like Qualities (OLQ)",
      "SSB Psychological Testing (TAT, WAT, SRT, SDT)",
      "GTO Tasks & Group Discussion",
      "Personal Interview & PIQ Analysis",
    ],
  };
}

export interface CourseJsonLdInput {
  name: string;
  description: string;
  slug: string;
  audience: string;
}

export function generateCourseJsonLd({
  name,
  description,
  slug,
  audience,
}: CourseJsonLdInput): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name,
    description,
    url: `${SITE_URL}/courses/${slug}`,
    provider: {
      "@type": "EducationalOrganization",
      name: BRAND_FULL_NAME,
      url: SITE_URL,
    },
    instructor: {
      "@type": "Person",
      name: MENTOR_NAME,
    },
    audience: {
      "@type": "EducationalAudience",
      educationalRole: audience,
    },
    inLanguage: "en-IN",
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function generateFaqPageJsonLd(
  faqs: FaqItem[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export interface ArticleJsonLdInput {
  title: string;
  description: string;
  slug: string;
  author: string;
  publishedAt: string;
  category?: string;
}

export function generateArticleJsonLd({
  title,
  description,
  slug,
  author,
  publishedAt,
  category,
}: ArticleJsonLdInput): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${SITE_URL}/guides/${slug}`,
    datePublished: publishedAt,
    dateModified: publishedAt,
    articleSection: category || "SSB Strategy",
    author: {
      "@type": "Person",
      name: author || MENTOR_NAME,
    },
    publisher: {
      "@type": "EducationalOrganization",
      name: BRAND_FULL_NAME,
      url: SITE_URL,
    },
  };
}
