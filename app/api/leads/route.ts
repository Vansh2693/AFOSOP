import { NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { buildWhatsAppDeepLink } from "@/lib/whatsapp";
import { isAdminAuthorized } from "@/lib/auth";
import type { EntryVertical, LeadResponse } from "@/types/afosop";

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

const leadPayloadSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(120),
  phone: z
    .string()
    .trim()
    .min(8, "Valid phone number is required")
    .max(20),
  email: z.string().trim().email("Invalid email").optional().or(z.literal("")),
  entryVertical: entryVerticalSchema,
  targetBoard: z.string().trim().max(120).optional(),
  attemptCount: z.coerce.number().int().min(0).max(20).optional().default(0),
  message: z.string().trim().max(1000).optional(),
  source: z.string().trim().max(255).optional().default("website"),
  utmSource: z.string().trim().max(120).optional(),
  utmMedium: z.string().trim().max(120).optional(),
  utmCampaign: z.string().trim().max(120).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = leadPayloadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const whatsappUrl = buildWhatsAppDeepLink({
      candidateName: data.name,
      entryVertical: data.entryVertical as EntryVertical,
      attemptCount: data.attemptCount,
    });

    let leadId = `local-${Date.now().toString(36)}`;
    try {
      const lead = await prisma.lead.create({
        data: {
          name: data.name,
          phone: data.phone,
          email: data.email || null,
          entryVertical: data.entryVertical,
          targetBoard: data.targetBoard || null,
          attemptCount: data.attemptCount ?? 0,
          message: data.message || null,
          source: data.source || "website",
          utmSource: data.utmSource || null,
          utmMedium: data.utmMedium || null,
          utmCampaign: data.utmCampaign || null,
          whatsappUrl,
        },
      });
      leadId = lead.id;
    } catch (dbError) {
      console.error("POST /api/leads DB error (returning WhatsApp link anyway):", dbError);
    }

    const response: LeadResponse = {
      success: true,
      leadId,
      whatsappUrl,
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error("POST /api/leads error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to save lead" },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const [leads, audits] = await Promise.all([
      prisma.lead.findMany({
        orderBy: { createdAt: "desc" },
        include: {
          auditSubmissions: {
            orderBy: { createdAt: "desc" },
            take: 1,
          },
        },
      }),
      prisma.auditSubmission.findMany({
        orderBy: { createdAt: "desc" },
      }),
    ]);

    return NextResponse.json({ leads, audits });
  } catch (error) {
    console.error("GET /api/leads error:", error);
    return NextResponse.json(
      { error: "Failed to fetch leads" },
      { status: 500 }
    );
  }
}
