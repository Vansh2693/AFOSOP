import { NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { isAdminAuthorized } from "@/lib/auth";
import type { EntryVertical, GuideArticle } from "@/types/afosop";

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

const createGuideSchema = z.object({
  slug: z.string().trim().min(3).max(160).optional(),
  title: z.string().trim().min(5).max(200),
  category: z.string().trim().min(2).max(100),
  entryVertical: entryVerticalSchema.nullable().optional(),
  excerpt: z.string().trim().min(10).max(600),
  content: z.string().trim().min(20).max(20000),
  readTimeMinutes: z.coerce.number().int().min(1).max(60).optional().default(5),
  author: z.string().trim().min(2).max(120).optional().default("Lt Col Ganesh Sir"),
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
    const category = searchParams.get("category");
    const vertical = searchParams.get("vertical");

    const rows = await prisma.guide.findMany({
      where: {
        published: true,
        ...(category && category !== "ALL" ? { category } : {}),
        ...(vertical && vertical !== "ALL" ? { entryVertical: vertical } : {}),
      },
      orderBy: { publishedAt: "desc" },
    });

    const articles: GuideArticle[] = rows.map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      category: row.category,
      entryVertical: (row.entryVertical as EntryVertical | null) ?? null,
      excerpt: row.excerpt,
      content: row.content,
      readTimeMinutes: row.readTimeMinutes,
      author: row.author,
      publishedAt: row.publishedAt.toISOString(),
    }));

    return NextResponse.json(articles);
  } catch (error) {
    console.error("GET /api/guides error:", error);
    return NextResponse.json(
      { error: "Failed to fetch guides" },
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
    const parsed = createGuideSchema.safeParse(body);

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
    const baseSlug = data.slug ? toSlug(data.slug) : toSlug(data.title);
    const uniqueSlug = `${baseSlug}-${Date.now().toString(36).slice(-4)}`;

    const created = await prisma.guide.create({
      data: {
        slug: uniqueSlug,
        title: data.title,
        category: data.category,
        entryVertical: data.entryVertical ?? null,
        excerpt: data.excerpt,
        content: data.content,
        readTimeMinutes: data.readTimeMinutes ?? 5,
        author: data.author || "Lt Col Ganesh Sir",
        published: data.published ?? true,
      },
    });

    const article: GuideArticle = {
      id: created.id,
      slug: created.slug,
      title: created.title,
      category: created.category,
      entryVertical: (created.entryVertical as EntryVertical | null) ?? null,
      excerpt: created.excerpt,
      content: created.content,
      readTimeMinutes: created.readTimeMinutes,
      author: created.author,
      publishedAt: created.publishedAt.toISOString(),
    };

    return NextResponse.json(article, { status: 201 });
  } catch (error) {
    console.error("POST /api/guides error:", error);
    return NextResponse.json(
      { error: "Failed to create guide" },
      { status: 500 }
    );
  }
}
