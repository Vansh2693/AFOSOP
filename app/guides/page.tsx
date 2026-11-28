import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GuidesClient from "@/components/GuidesClient";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "SSB Strategy & OLQ Knowledge Hub",
  description:
    "In-depth briefings by Lt Col Ganesh Sir on SSB Psychology (TAT, WAT, SRT), forensic PIQ analysis, GTO leadership, and Service Entry (ACC, SCO, PC SL) mindset.",
  path: "/guides",
  keywords: [
    "SSB Guides",
    "SSB Psychology Tips",
    "PIQ Analysis SSB",
    "Lt Col Ganesh Sir Articles",
  ],
});

export default function GuidesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F2F3EA] text-[#243B2E]">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-[#526B50]/25 bg-[#243B2E] py-14 text-[#F2F3EA]">
          <div className="bg-tactical-grid pointer-events-none absolute inset-0 opacity-40" />
          <div className="animate-fade-up relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-bold tracking-[0.2em] text-[#EABF35] uppercase">
              AFOSOP Knowledge Hub &bull; Appreciated by DRDO &amp; DIPR
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              SSB Strategy, Psychology &amp; Real-Training Briefings
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F2F3EA]/85 sm:text-base">
              No shortcuts or memorized WAT lists. Truth-seeking essays by Lt
              Col Ganesh Sir on how SSB assessors actually evaluate Officer-Like
              Qualities—and how real training builds them.
            </p>
          </div>
        </section>

        <GuidesClient />
      </main>

      <Footer />
    </div>
  );
}
