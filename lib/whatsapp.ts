import type { EntryVertical } from "@/types/afosop";

export interface WhatsAppLinkParams {
  candidateName: string;
  entryVertical: EntryVertical;
  attemptCount?: number;
  auditScore?: number;
  maxAuditScore?: number;
  blindSpots?: string[];
}

const DEFAULT_WHATSAPP_NUMBER = "919876543210";

function getSanitizedPhoneNumber(): string {
  const raw =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ||
    process.env.WHATSAPP_NUMBER ||
    DEFAULT_WHATSAPP_NUMBER;
  const digits = raw.replace(/\D/g, "");
  return digits.length >= 10 ? digits : DEFAULT_WHATSAPP_NUMBER;
}

export function buildWhatsAppDeepLink(params: WhatsAppLinkParams): string {
  const phone = getSanitizedPhoneNumber();
  const attempts = params.attemptCount ?? 0;
  const attemptLabel =
    attempts === 0
      ? "Fresher (1st Attempt)"
      : `Repeater (${attempts} previous ${attempts === 1 ? "attempt" : "attempts"})`;

  const lines = [
    "Jai Hind Lt Col Ganesh Sir,",
    `I am ${params.candidateName.trim()} preparing for ${params.entryVertical} SSB.`,
    `Status: ${attemptLabel}.`,
  ];

  if (typeof params.auditScore === "number") {
    const maxScore = params.maxAuditScore ?? 100;
    lines.push(`AFOSOP Readiness Audit Score: ${params.auditScore}/${maxScore}.`);
  }

  if (params.blindSpots && params.blindSpots.length > 0) {
    lines.push(`Top Blind Spots: ${params.blindSpots.slice(0, 2).join(", ")}.`);
  }

  lines.push("I would like guidance on my next SSB preparation batch.");

  const encodedText = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${phone}?text=${encodedText}`;
}
