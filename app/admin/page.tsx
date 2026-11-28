"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import type {
  CaseStudyItem,
  EntryVertical,
  GuideArticle,
} from "@/types/afosop";

interface AdminAuditRecord {
  id: string;
  totalScore: number;
  maxScore: number;
  roteDependenceScore: number;
  originalityScore: number;
  readinessBand: string;
  blindSpotsJson: string;
  createdAt: string;
}

interface AdminLeadRecord {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  entryVertical: string;
  targetBoard: string | null;
  attemptCount: number;
  message: string | null;
  source: string;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  whatsappUrl: string | null;
  createdAt: string;
  auditSubmissions: AdminAuditRecord[];
}

const ENTRY_VERTICALS: EntryVertical[] = [
  "NDA",
  "CDS",
  "AFCAT",
  "OTA",
  "TES",
  "NCC_SPECIAL",
  "TGC",
  "UES",
  "OTHER",
];

function escapeCsvCell(value: string | number | null | undefined): string {
  const str = String(value ?? "");
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export default function AdminDashboardPage() {
  const [leads, setLeads] = useState<AdminLeadRecord[]>([]);
  const [caseStudies, setCaseStudies] = useState<CaseStudyItem[]>([]);
  const [guides, setGuides] = useState<GuideArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [verticalFilter, setVerticalFilter] = useState<string>("ALL");
  const [repeaterFilter, setRepeaterFilter] = useState<"ALL" | "FRESHER" | "REPEATER">("ALL");

  // Case study form state
  const [csForm, setCsForm] = useState({
    candidateName: "",
    entryVertical: "CDS" as EntryVertical,
    board: "",
    attemptNumber: 1,
    recommendationStatus: "Recommended",
    headline: "",
    summary: "",
    challenge: "",
    intervention: "",
    outcome: "",
    mentorNotes: "",
    featured: false,
  });

  // Guide form state
  const [guideForm, setGuideForm] = useState({
    title: "",
    category: "PSYCHOLOGY",
    entryVertical: "CDS" as EntryVertical,
    excerpt: "",
    content: "",
    readTimeMinutes: 5,
    author: "Lt Col Ganesh Sir",
  });

  const loadDashboardData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [leadsRes, csRes, guidesRes] = await Promise.all([
        fetch("/api/leads", { cache: "no-store" }),
        fetch("/api/case-studies", { cache: "no-store" }),
        fetch("/api/guides", { cache: "no-store" }),
      ]);

      if (!leadsRes.ok) {
        throw new Error(`Failed to load leads (${leadsRes.status})`);
      }

      const leadsData = await leadsRes.json();
      const csData = csRes.ok ? await csRes.json() : [];
      const guidesData = guidesRes.ok ? await guidesRes.json() : [];

      setLeads(leadsData.leads ?? []);
      setCaseStudies(Array.isArray(csData) ? csData : []);
      setGuides(Array.isArray(guidesData) ? guidesData : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function init() {
      try {
        const [leadsRes, csRes, guidesRes] = await Promise.all([
          fetch("/api/leads", { cache: "no-store" }),
          fetch("/api/case-studies", { cache: "no-store" }),
          fetch("/api/guides", { cache: "no-store" }),
        ]);

        if (!leadsRes.ok) {
          throw new Error(`Failed to load leads (${leadsRes.status})`);
        }

        const leadsData = await leadsRes.json();
        const csData = csRes.ok ? await csRes.json() : [];
        const guidesData = guidesRes.ok ? await guidesRes.json() : [];

        if (!cancelled) {
          setLeads(leadsData.leads ?? []);
          setCaseStudies(Array.isArray(csData) ? csData : []);
          setGuides(Array.isArray(guidesData) ? guidesData : []);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load dashboard");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }
    void init();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      if (verticalFilter !== "ALL" && lead.entryVertical !== verticalFilter) {
        return false;
      }
      if (repeaterFilter === "FRESHER" && lead.attemptCount > 0) {
        return false;
      }
      if (repeaterFilter === "REPEATER" && lead.attemptCount === 0) {
        return false;
      }
      return true;
    });
  }, [leads, verticalFilter, repeaterFilter]);

  const handleExportCsv = () => {
    const headers = [
      "ID",
      "Name",
      "Phone",
      "Email",
      "Entry Vertical",
      "Attempts",
      "Status",
      "Audit Score",
      "Rote Dependence %",
      "Originality %",
      "Readiness Band",
      "Source",
      "UTM Source",
      "UTM Medium",
      "UTM Campaign",
      "Created At",
    ];

    const rows = filteredLeads.map((lead) => {
      const latestAudit = lead.auditSubmissions[0];
      return [
        lead.id,
        lead.name,
        lead.phone,
        lead.email ?? "",
        lead.entryVertical,
        lead.attemptCount,
        lead.attemptCount === 0 ? "Fresher" : "Repeater",
        latestAudit ? `${latestAudit.totalScore}/${latestAudit.maxScore}` : "",
        latestAudit ? latestAudit.roteDependenceScore : "",
        latestAudit ? latestAudit.originalityScore : "",
        latestAudit ? latestAudit.readinessBand : "",
        lead.source,
        lead.utmSource ?? "",
        lead.utmMedium ?? "",
        lead.utmCampaign ?? "",
        new Date(lead.createdAt).toISOString(),
      ]
        .map(escapeCsvCell)
        .join(",");
    });

    const csv = [headers.map(escapeCsvCell).join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `afosop-leads-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCreateCaseStudy = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    setError(null);
    try {
      const res = await fetch("/api/case-studies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(csForm),
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || "Failed to publish case study");
      }
      setStatusMessage("Case study published successfully.");
      setCsForm({
        candidateName: "",
        entryVertical: "CDS",
        board: "",
        attemptNumber: 1,
        recommendationStatus: "Recommended",
        headline: "",
        summary: "",
        challenge: "",
        intervention: "",
        outcome: "",
        mentorNotes: "",
        featured: false,
      });
      await loadDashboardData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error creating case study");
    }
  };

  const handleCreateGuide = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    setError(null);
    try {
      const res = await fetch("/api/guides", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(guideForm),
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || "Failed to publish guide");
      }
      setStatusMessage("SEO Guide published successfully.");
      setGuideForm({
        title: "",
        category: "PSYCHOLOGY",
        entryVertical: "CDS",
        excerpt: "",
        content: "",
        readTimeMinutes: 5,
        author: "Lt Col Ganesh Sir",
      });
      await loadDashboardData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error creating guide");
    }
  };

  return (
    <div className="min-h-screen bg-[#F2F3EA] text-[#243B2E]">
      <header className="bg-[#243B2E] text-white border-b-4 border-[#EABF35]">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#EABF35] font-semibold">
              AFOSOP Command Desk
            </p>
            <h1 className="text-2xl font-bold tracking-tight">
              Lt Col Ganesh Sir — Mentor Admin Dashboard
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void loadDashboardData()}
              className="px-4 py-2 rounded-md border border-white/30 text-sm font-medium hover:bg-white/10 transition"
            >
              Refresh
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="px-4 py-2 rounded-md bg-[#EABF35] text-[#243B2E] text-sm font-bold hover:brightness-95 transition"
            >
              Export Leads CSV ({filteredLeads.length})
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {error && (
          <div className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </div>
        )}
        {statusMessage && (
          <div className="rounded-lg border border-[#526B50] bg-white px-4 py-3 text-sm font-medium text-[#243B2E]">
            {statusMessage}
          </div>
        )}

        {/* Summary KPIs */}
        <section className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-[#FFFFFF] rounded-xl p-5 border border-[#243B2E]/10 shadow-sm">
            <p className="text-xs uppercase tracking-wider text-[#526B50] font-semibold">
              Total Leads
            </p>
            <p className="text-3xl font-bold mt-1">{leads.length}</p>
          </div>
          <div className="bg-[#FFFFFF] rounded-xl p-5 border border-[#243B2E]/10 shadow-sm">
            <p className="text-xs uppercase tracking-wider text-[#526B50] font-semibold">
              Repeaters
            </p>
            <p className="text-3xl font-bold mt-1">
              {leads.filter((l) => l.attemptCount > 0).length}
            </p>
          </div>
          <div className="bg-[#FFFFFF] rounded-xl p-5 border border-[#243B2E]/10 shadow-sm">
            <p className="text-xs uppercase tracking-wider text-[#526B50] font-semibold">
              Case Studies
            </p>
            <p className="text-3xl font-bold mt-1">{caseStudies.length}</p>
          </div>
          <div className="bg-[#FFFFFF] rounded-xl p-5 border border-[#243B2E]/10 shadow-sm">
            <p className="text-xs uppercase tracking-wider text-[#526B50] font-semibold">
              Published Guides
            </p>
            <p className="text-3xl font-bold mt-1">{guides.length}</p>
          </div>
        </section>

        {/* Leads & Audit Scores Table */}
        <section className="bg-[#FFFFFF] rounded-xl border border-[#243B2E]/10 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-[#243B2E]/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold">Incoming Leads & Audit Scores</h2>
              <p className="text-xs text-[#526B50]">
                Filter by Entry Vertical and Repeater status
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={verticalFilter}
                onChange={(e) => setVerticalFilter(e.target.value)}
                className="rounded-md border border-[#243B2E]/20 bg-[#F2F3EA] px-3 py-2 text-sm font-medium"
              >
                <option value="ALL">All Verticals</option>
                {ENTRY_VERTICALS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>

              <select
                value={repeaterFilter}
                onChange={(e) =>
                  setRepeaterFilter(e.target.value as "ALL" | "FRESHER" | "REPEATER")
                }
                className="rounded-md border border-[#243B2E]/20 bg-[#F2F3EA] px-3 py-2 text-sm font-medium"
              >
                <option value="ALL">All Candidates</option>
                <option value="FRESHER">Freshers (0 Attempts)</option>
                <option value="REPEATER">Repeaters (1+ Attempts)</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#243B2E] text-white text-xs uppercase">
                <tr>
                  <th className="px-4 py-3">Candidate</th>
                  <th className="px-4 py-3">Vertical</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Audit Score</th>
                  <th className="px-4 py-3">Rote vs Originality</th>
                  <th className="px-4 py-3">Source / UTM</th>
                  <th className="px-4 py-3">WhatsApp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#243B2E]/10">
                {loading ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-[#526B50]">
                      Loading candidate records...
                    </td>
                  </tr>
                ) : filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-[#526B50]">
                      No leads match the selected filters.
                    </td>
                  </tr>
                ) : (
                  filteredLeads.map((lead) => {
                    const audit = lead.auditSubmissions[0];
                    return (
                      <tr key={lead.id} className="hover:bg-[#F2F3EA]/60">
                        <td className="px-4 py-3">
                          <div className="font-semibold">{lead.name}</div>
                          <div className="text-xs text-[#526B50]">
                            {lead.phone}
                            {lead.email ? ` • ${lead.email}` : ""}
                          </div>
                        </td>
                        <td className="px-4 py-3 font-medium">{lead.entryVertical}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                              lead.attemptCount > 0
                                ? "bg-[#EABF35]/30 text-[#243B2E]"
                                : "bg-[#526B50]/15 text-[#243B2E]"
                            }`}
                          >
                            {lead.attemptCount === 0
                              ? "Fresher"
                              : `Repeater (${lead.attemptCount})`}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          {audit ? (
                            <div>
                              <span className="font-bold">
                                {audit.totalScore}/{audit.maxScore}
                              </span>
                              <div className="text-xs text-[#526B50]">
                                {audit.readinessBand}
                              </div>
                            </div>
                          ) : (
                            <span className="text-xs text-[#526B50]">No audit</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-xs">
                          {audit ? (
                            <div>
                              <div>Rote: {audit.roteDependenceScore}%</div>
                              <div>Originality: {audit.originalityScore}%</div>
                            </div>
                          ) : (
                            "—"
                          )}
                        </td>
                        <td className="px-4 py-3 text-xs text-[#526B50]">
                          <div>{lead.source}</div>
                          {(lead.utmSource || lead.utmCampaign) && (
                            <div>
                              {[lead.utmSource, lead.utmMedium, lead.utmCampaign]
                                .filter(Boolean)
                                .join(" / ")}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          {lead.whatsappUrl ? (
                            <a
                              href={lead.whatsappUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-block px-3 py-1 rounded bg-[#243B2E] text-[#EABF35] text-xs font-semibold hover:opacity-90"
                            >
                              Message
                            </a>
                          ) : (
                            "—"
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Content Publishing Forms */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Add Case Study Form */}
          <form
            onSubmit={handleCreateCaseStudy}
            className="bg-[#FFFFFF] rounded-xl border border-[#243B2E]/10 shadow-sm p-6 space-y-4"
          >
            <h2 className="text-lg font-bold border-b border-[#243B2E]/10 pb-2">
              Add Recommended Case Study
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                required
                placeholder="Candidate Name"
                value={csForm.candidateName}
                onChange={(e) =>
                  setCsForm({ ...csForm, candidateName: e.target.value })
                }
                className="rounded-md border border-[#243B2E]/20 bg-[#F2F3EA] px-3 py-2 text-sm"
              />
              <select
                value={csForm.entryVertical}
                onChange={(e) =>
                  setCsForm({
                    ...csForm,
                    entryVertical: e.target.value as EntryVertical,
                  })
                }
                className="rounded-md border border-[#243B2E]/20 bg-[#F2F3EA] px-3 py-2 text-sm"
              >
                {ENTRY_VERTICALS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
              <input
                required
                placeholder="Board (e.g. 19 SSB Allahabad)"
                value={csForm.board}
                onChange={(e) => setCsForm({ ...csForm, board: e.target.value })}
                className="rounded-md border border-[#243B2E]/20 bg-[#F2F3EA] px-3 py-2 text-sm"
              />
              <input
                required
                type="number"
                min={1}
                max={20}
                placeholder="Attempt #"
                value={csForm.attemptNumber}
                onChange={(e) =>
                  setCsForm({ ...csForm, attemptNumber: Number(e.target.value) })
                }
                className="rounded-md border border-[#243B2E]/20 bg-[#F2F3EA] px-3 py-2 text-sm"
              />
            </div>

            <input
              required
              placeholder="Recommendation Status (e.g. Recommended AIR 28)"
              value={csForm.recommendationStatus}
              onChange={(e) =>
                setCsForm({ ...csForm, recommendationStatus: e.target.value })
              }
              className="w-full rounded-md border border-[#243B2E]/20 bg-[#F2F3EA] px-3 py-2 text-sm"
            />
            <input
              required
              placeholder="Headline"
              value={csForm.headline}
              onChange={(e) => setCsForm({ ...csForm, headline: e.target.value })}
              className="w-full rounded-md border border-[#243B2E]/20 bg-[#F2F3EA] px-3 py-2 text-sm"
            />
            <textarea
              required
              rows={2}
              placeholder="Summary"
              value={csForm.summary}
              onChange={(e) => setCsForm({ ...csForm, summary: e.target.value })}
              className="w-full rounded-md border border-[#243B2E]/20 bg-[#F2F3EA] px-3 py-2 text-sm"
            />
            <textarea
              required
              rows={2}
              placeholder="Initial Challenge / Blind Spot"
              value={csForm.challenge}
              onChange={(e) => setCsForm({ ...csForm, challenge: e.target.value })}
              className="w-full rounded-md border border-[#243B2E]/20 bg-[#F2F3EA] px-3 py-2 text-sm"
            />
            <textarea
              required
              rows={2}
              placeholder="AFOSOP Intervention"
              value={csForm.intervention}
              onChange={(e) =>
                setCsForm({ ...csForm, intervention: e.target.value })
              }
              className="w-full rounded-md border border-[#243B2E]/20 bg-[#F2F3EA] px-3 py-2 text-sm"
            />
            <textarea
              required
              rows={2}
              placeholder="Final Outcome"
              value={csForm.outcome}
              onChange={(e) => setCsForm({ ...csForm, outcome: e.target.value })}
              className="w-full rounded-md border border-[#243B2E]/20 bg-[#F2F3EA] px-3 py-2 text-sm"
            />
            <label className="flex items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={csForm.featured}
                onChange={(e) =>
                  setCsForm({ ...csForm, featured: e.target.checked })
                }
              />
              Feature on homepage
            </label>

            <button
              type="submit"
              className="w-full py-2.5 rounded-md bg-[#243B2E] text-[#EABF35] font-bold text-sm hover:opacity-95 transition"
            >
              Publish Case Study
            </button>
          </form>

          {/* Add SEO Guide Form */}
          <form
            onSubmit={handleCreateGuide}
            className="bg-[#FFFFFF] rounded-xl border border-[#243B2E]/10 shadow-sm p-6 space-y-4"
          >
            <h2 className="text-lg font-bold border-b border-[#243B2E]/10 pb-2">
              Add SEO Guide
            </h2>

            <input
              required
              placeholder="Guide Title"
              value={guideForm.title}
              onChange={(e) =>
                setGuideForm({ ...guideForm, title: e.target.value })
              }
              className="w-full rounded-md border border-[#243B2E]/20 bg-[#F2F3EA] px-3 py-2 text-sm"
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select
                value={guideForm.category}
                onChange={(e) =>
                  setGuideForm({ ...guideForm, category: e.target.value })
                }
                className="rounded-md border border-[#243B2E]/20 bg-[#F2F3EA] px-3 py-2 text-sm"
              >
                <option value="PSYCHOLOGY">PSYCHOLOGY</option>
                <option value="INTERVIEW">INTERVIEW</option>
                <option value="GTO">GTO</option>
                <option value="SCREENING">SCREENING</option>
                <option value="STRATEGY">STRATEGY</option>
              </select>

              <select
                value={guideForm.entryVertical}
                onChange={(e) =>
                  setGuideForm({
                    ...guideForm,
                    entryVertical: e.target.value as EntryVertical,
                  })
                }
                className="rounded-md border border-[#243B2E]/20 bg-[#F2F3EA] px-3 py-2 text-sm"
              >
                {ENTRY_VERTICALS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>

              <input
                type="number"
                min={1}
                max={60}
                placeholder="Read mins"
                value={guideForm.readTimeMinutes}
                onChange={(e) =>
                  setGuideForm({
                    ...guideForm,
                    readTimeMinutes: Number(e.target.value),
                  })
                }
                className="rounded-md border border-[#243B2E]/20 bg-[#F2F3EA] px-3 py-2 text-sm"
              />
            </div>

            <textarea
              required
              rows={2}
              placeholder="SEO Excerpt (1-2 sentences)"
              value={guideForm.excerpt}
              onChange={(e) =>
                setGuideForm({ ...guideForm, excerpt: e.target.value })
              }
              className="w-full rounded-md border border-[#243B2E]/20 bg-[#F2F3EA] px-3 py-2 text-sm"
            />

            <textarea
              required
              rows={8}
              placeholder="Markdown Article Content"
              value={guideForm.content}
              onChange={(e) =>
                setGuideForm({ ...guideForm, content: e.target.value })
              }
              className="w-full rounded-md border border-[#243B2E]/20 bg-[#F2F3EA] px-3 py-2 text-sm font-mono"
            />

            <button
              type="submit"
              className="w-full py-2.5 rounded-md bg-[#EABF35] text-[#243B2E] font-bold text-sm hover:brightness-95 transition"
            >
              Publish SEO Guide
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
