import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const LAST_UPDATED = new Date("2026-11-28T00:00:00.000Z");

const COURSE_SLUGS = [
  "repeaters",
  "freshers",
  "exam-entry",
  "cutoff-entry",
  "service-entry",
];

const GUIDE_SLUGS = [
  "why-memorized-wat-srt-templates-fail-in-ssb",
  "root-cause-piq-analysis-for-repeaters",
  "service-entry-acc-sco-transition-mindset",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/audit`,
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/guides`,
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];

  const courseRoutes: MetadataRoute.Sitemap = COURSE_SLUGS.map((slug) => ({
    url: `${SITE_URL}/courses/${slug}`,
    lastModified: LAST_UPDATED,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const guideRoutes: MetadataRoute.Sitemap = GUIDE_SLUGS.map((slug) => ({
    url: `${SITE_URL}/guides/${slug}`,
    lastModified: LAST_UPDATED,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...courseRoutes, ...guideRoutes];
}
