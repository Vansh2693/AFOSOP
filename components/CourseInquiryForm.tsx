"use client";

import { useState, type FormEvent } from "react";
import { useUtmTracker } from "@/hooks/useUtmTracker";
import type { EntryVertical, LeadPayload, LeadResponse } from "@/types/afosop";

interface CourseInquiryFormProps {
  courseSlug: string;
  courseTitle: string;
  defaultVertical: EntryVertical;
  showAttemptCount?: boolean;
}

const ENTRY_OPTIONS: { value: EntryVertical; label: string }[] = [
  { value: "NDA", label: "NDA" },
  { value: "CDS", label: "CDS" },
  { value: "AFCAT", label: "AFCAT" },
  { value: "OTA", label: "OTA" },
  { value: "TES", label: "TES" },
  { value: "TGC", label: "TGC" },
  { value: "NCC_SPECIAL", label: "NCC Special Entry" },
  { value: "UES", label: "UES / SSC Tech" },
  { value: "OTHER", label: "Service Entry (ACC / SCO / PC SL) / Other" },
];

export default function CourseInquiryForm({
  courseSlug,
  courseTitle,
  defaultVertical,
  showAttemptCount = true,
}: CourseInquiryFormProps) {
  const { formatSourceTag, utm } = useUtmTracker();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [entryVertical, setEntryVertical] =
    useState<EntryVertical>(defaultVertical);
  const [targetBoard, setTargetBoard] = useState("");
  const [attemptCount, setAttemptCount] = useState<string>("1");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<LeadResponse | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const payload: LeadPayload & {
      utmSource?: string;
      utmMedium?: string;
      utmCampaign?: string;
    } = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      entryVertical,
      targetBoard: targetBoard.trim() || undefined,
      attemptCount: showAttemptCount ? Number(attemptCount) || 0 : 0,
      message: message.trim() || undefined,
      source: formatSourceTag(`course:${courseSlug}`),
      utmSource: utm.utm_source,
      utmMedium: utm.utm_medium,
      utmCampaign: utm.utm_campaign,
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as Partial<LeadResponse> & {
        error?: string;
      };

      if (!res.ok || !data.whatsappUrl) {
        throw new Error(
          data.error || "Unable to submit inquiry. Please verify your details."
        );
      }

      const leadRes: LeadResponse = {
        success: Boolean(data.success),
        leadId: data.leadId || "submitted",
        whatsappUrl: data.whatsappUrl,
      };

      setResult(leadRes);
      window.open(leadRes.whatsappUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Network error while submitting inquiry."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="border border-[#526B50]/30 bg-white p-6 shadow-sm sm:p-8">
      <div className="border-b border-[#526B50]/20 pb-4">
        <p className="text-[11px] font-bold tracking-[0.18em] text-[#526B50] uppercase">
          Direct Mentorship Application
        </p>
        <h3 className="mt-1 text-xl font-extrabold text-[#243B2E]">
          Apply for {courseTitle}
        </h3>
        <p className="mt-1 text-xs text-[#243B2E]/75">
          Submit your dossier details to connect directly with the AFOSOP desk
          on WhatsApp.
        </p>
      </div>

      {result ? (
        <div className="mt-6 border border-[#526B50]/30 bg-[#F2F3EA] p-5">
          <p className="text-xs font-extrabold tracking-[0.15em] text-[#243B2E] uppercase">
            Dossier Logged &bull; Reference #{result.leadId}
          </p>
          <p className="mt-2 text-sm text-[#243B2E]/85">
            Your application has been recorded. If WhatsApp did not open
            automatically, use the direct briefing link below.
          </p>
          <a
            href={result.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex w-full items-center justify-center bg-[#EABF35] px-5 py-3.5 text-xs font-extrabold tracking-[0.14em] text-[#243B2E] uppercase hover:bg-[#dfb225]"
          >
            Continue to AFOSOP WhatsApp Desk &rarr;
          </a>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && (
            <div
              role="alert"
              className="border border-red-700/30 bg-red-50 px-4 py-3 text-xs font-semibold text-red-900"
            >
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="lead-name"
              className="block text-xs font-bold tracking-wider text-[#243B2E] uppercase"
            >
              Full Name *
            </label>
            <input
              id="lead-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Cadet Vikramaditya Nair"
              className="mt-1.5 w-full border border-[#526B50]/35 bg-[#F2F3EA]/40 px-3.5 py-2.5 text-sm text-[#243B2E] outline-none focus:border-[#243B2E] focus:bg-white"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="lead-phone"
                className="block text-xs font-bold tracking-wider text-[#243B2E] uppercase"
              >
                WhatsApp / Phone *
              </label>
              <input
                id="lead-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXXXXXXX"
                className="mt-1.5 w-full border border-[#526B50]/35 bg-[#F2F3EA]/40 px-3.5 py-2.5 text-sm text-[#243B2E] outline-none focus:border-[#243B2E] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="lead-email"
                className="block text-xs font-bold tracking-wider text-[#243B2E] uppercase"
              >
                Email (Optional)
              </label>
              <input
                id="lead-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aspirant@example.com"
                className="mt-1.5 w-full border border-[#526B50]/35 bg-[#F2F3EA]/40 px-3.5 py-2.5 text-sm text-[#243B2E] outline-none focus:border-[#243B2E] focus:bg-white"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="lead-vertical"
                className="block text-xs font-bold tracking-wider text-[#243B2E] uppercase"
              >
                Entry Vertical *
              </label>
              <select
                id="lead-vertical"
                value={entryVertical}
                onChange={(e) =>
                  setEntryVertical(e.target.value as EntryVertical)
                }
                className="mt-1.5 w-full border border-[#526B50]/35 bg-[#F2F3EA]/40 px-3.5 py-2.5 text-sm text-[#243B2E] outline-none focus:border-[#243B2E] focus:bg-white"
              >
                {ENTRY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {showAttemptCount && (
              <div>
                <label
                  htmlFor="lead-attempts"
                  className="block text-xs font-bold tracking-wider text-[#243B2E] uppercase"
                >
                  Previous SSB Attempts
                </label>
                <input
                  id="lead-attempts"
                  type="number"
                  min={0}
                  max={25}
                  value={attemptCount}
                  onChange={(e) => setAttemptCount(e.target.value)}
                  className="mt-1.5 w-full border border-[#526B50]/35 bg-[#F2F3EA]/40 px-3.5 py-2.5 text-sm text-[#243B2E] outline-none focus:border-[#243B2E] focus:bg-white"
                />
              </div>
            )}
          </div>

          <div>
            <label
              htmlFor="lead-board"
              className="block text-xs font-bold tracking-wider text-[#243B2E] uppercase"
            >
              Target SSB Board &amp; Reporting Date (If Known)
            </label>
            <input
              id="lead-board"
              type="text"
              value={targetBoard}
              onChange={(e) => setTargetBoard(e.target.value)}
              placeholder="e.g. 19 SSB Allahabad / Jan 2027"
              className="mt-1.5 w-full border border-[#526B50]/35 bg-[#F2F3EA]/40 px-3.5 py-2.5 text-sm text-[#243B2E] outline-none focus:border-[#243B2E] focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="lead-message"
              className="block text-xs font-bold tracking-wider text-[#243B2E] uppercase"
            >
              Biggest Stage Bottleneck
            </label>
            <textarea
              id="lead-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g. Screened out twice / Conference out at Bhopal / Struggling with Psych time pressure"
              className="mt-1.5 w-full border border-[#526B50]/35 bg-[#F2F3EA]/40 px-3.5 py-2.5 text-sm text-[#243B2E] outline-none focus:border-[#243B2E] focus:bg-white"
            />
          </div>

          {utm.utm_source && (
            <p className="font-mono text-[10px] text-[#526B50]">
              Attribution attached: {utm.utm_source}
              {utm.utm_campaign ? ` / ${utm.utm_campaign}` : ""}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full cursor-pointer bg-[#EABF35] px-6 py-4 text-xs font-extrabold tracking-[0.15em] text-[#243B2E] uppercase shadow-sm transition-colors hover:bg-[#dfb225] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting
              ? "Logging Dossier..."
              : "Submit & Connect on WhatsApp →"}
          </button>
        </form>
      )}
    </div>
  );
}
