import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuditClient from "@/components/AuditClient";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "SSB Reality Check & Readiness Audit",
  description:
    "Take the 10-question SSB Reality Check & Readiness Audit by AFOSOP (Lt Col Ganesh Sir) to measure rote-template dependence vs. authentic Officer-Like Qualities.",
  path: "/audit",
  keywords: [
    "SSB Readiness Audit",
    "SSB Reality Check",
    "SSB Self Assessment",
    "OLQ Assessment",
  ],
});

export default function AuditPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F2F3EA] text-[#243B2E]">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-[#526B50]/25 bg-[#243B2E] py-14 text-[#F2F3EA]">
          <div className="bg-tactical-grid pointer-events-none absolute inset-0 opacity-40" />
          <div className="animate-fade-up relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-bold tracking-[0.2em] text-[#EABF35] uppercase">
              Diagnostic Assessment &bull; 10 Questions &bull; DRDO &amp; DIPR Appreciated Approach
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              SSB Reality Check &amp; Readiness Audit
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F2F3EA]/85 sm:text-base">
              Answer honestly—not how you think a coaching manual wants you to
              answer. Built on Lt Col Ganesh Sir&apos;s truth-seeking, real-training
              philosophy, this diagnostic helps you see where your natural
              strengths stand vs. memorized WAT/SRT habits.
            </p>
          </div>
        </section>

        <AuditClient />
      </main>

      <Footer />
    </div>
  );
}
