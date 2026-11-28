import { NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { isAdminAuthorized } from "@/lib/auth";
import type { CaseStudyItem, EntryVertical } from "@/types/afosop";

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

const createCaseStudySchema = z.object({
  slug: z.string().trim().min(3).max(160).optional(),
  candidateName: z.string().trim().min(2).max(120),
  entryVertical: entryVerticalSchema,
  board: z.string().trim().min(2).max(120),
  attemptNumber: z.coerce.number().int().min(1).max(20),
  recommendationStatus: z.string().trim().min(2).max(120),
  headline: z.string().trim().min(5).max(200),
  summary: z.string().trim().min(10).max(1000),
  challenge: z.string().trim().min(10).max(3000),
  intervention: z.string().trim().min(10).max(3000),
  outcome: z.string().trim().min(10).max(3000),
  mentorNotes: z.string().trim().max(2000).optional(),
  featured: z.boolean().optional().default(false),
  published: z.boolean().optional().default(true),
});

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const vertical = searchParams.get("vertical");

    const rows = await prisma.caseStudy.findMany({
      where: {
        published: true,
        ...(vertical && vertical !== "ALL" ? { entryVertical: vertical } : {}),
      },
      orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
    });

    const items: CaseStudyItem[] = rows.map((row) => ({
      id: row.id,
      slug: row.slug,
      candidateName: row.candidateName,
      entryVertical: row.entryVertical as EntryVertical,
      board: row.board,
      attemptNumber: row.attemptNumber,
      recommendationStatus: row.recommendationStatus,
      headline: row.headline,
      summary: row.summary,
      challenge: row.challenge,
      intervention: row.intervention,
      outcome: row.outcome,
      mentorNotes: row.mentorNotes,
      featured: row.featured,
      publishedAt: row.publishedAt.toISOString(),
    }));

    return NextResponse.json(items);
  } catch (error) {
    console.error("GET /api/case-studies error:", error);
    return NextResponse.json(
      { error: "Failed to fetch case studies" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = createCaseStudySchema.safeParse(body);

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
    const baseSlug = data.slug
      ? toSlug(data.slug)
      : toSlug(`${data.candidateName}-${data.entryVertical}-${data.headline}`);
    const uniqueSlug = `${baseSlug}-${Date.now().toString(36).slice(-4)}`;

    const created = await prisma.caseStudy.create({
      data: {
        slug: uniqueSlug,
        candidateName: data.candidateName,
        entryVertical: data.entryVertical,
        board: data.board,
        attemptNumber: data.attemptNumber,
        recommendationStatus: data.recommendationStatus,
        headline: data.headline,
        summary: data.summary,
        challenge: data.challenge,
        intervention: data.intervention,
        outcome: data.outcome,
        mentorNotes: data.mentorNotes || null,
        featured: data.featured ?? false,
        published: data.published ?? true,
      },
    });

    const item: CaseStudyItem = {
      id: created.id,
      slug: created.slug,
      candidateName: created.candidateName,
      entryVertical: created.entryVertical as EntryVertical,
      board: created.board,
      attemptNumber: created.attemptNumber,
      recommendationStatus: created.recommendationStatus,
      headline: created.headline,
      summary: created.summary,
      challenge: created.challenge,
      intervention: created.intervention,
      outcome: created.outcome,
      mentorNotes: created.mentorNotes,
      featured: created.featured,
      publishedAt: created.publishedAt.toISOString(),
    };

    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    console.error("POST /api/case-studies error:", error);
    return NextResponse.json(
      { error: "Failed to create case study" },
      { status: 500 }
    );
  }
}
