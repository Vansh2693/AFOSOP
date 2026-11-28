import Link from "next/link";

const COURSE_LINKS = [
  { href: "/courses/repeaters", label: "Repeaters Root-Cause Reset" },
  { href: "/courses/freshers", label: "Freshers Foundation" },
  { href: "/courses/exam-entry", label: "Exam Entry (NDA / CDS / AFCAT)" },
  { href: "/courses/cutoff-entry", label: "Cutoff Entry (TES / TGC / NCC)" },
  { href: "/courses/service-entry", label: "Service Entry (ACC / SCO / PC SL)" },
];

const RESOURCE_LINKS = [
  { href: "/audit", label: "SSB Reality Check & Readiness Audit" },
  { href: "/guides", label: "SSB Strategy & OLQ Guides" },
  { href: "/#method", label: "Conventional Coaching vs. AFOSOP" },
  { href: "/#case-studies", label: "Verified Candidate Turnarounds" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#526B50]/30 bg-[#243B2E] text-[#F2F3EA]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="relative flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-[#EABF35]/40">
                <img
                  src="/afosop-logo.jpg"
                  alt="AFOSOP Emblem"
                  width={44}
                  height={44}
                  className="animate-logo-camo h-10 w-10 rounded-full object-cover"
                />
              </div>
              <div>
                <p className="font-display text-base font-extrabold tracking-[0.16em] text-white uppercase">
                  AFOSOP
                </p>
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#EABF35] uppercase">
                  Armed Forces Officers Selection Oriented Programme
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F2F3EA]/85">
              Mentored by <strong className="text-white">Lt Col Ganesh Sir</strong>
              —strict on standards, approachable in guidance, and an
              uncompromising truth-seeker. We replace memorized WAT/SRT
              shortcuts with real, ground-tested training appreciated by{" "}
              <strong className="text-[#EABF35]">DRDO</strong> and{" "}
              <strong className="text-[#EABF35]">DIPR</strong>.
            </p>
            <div className="mt-6">
              <Link
                href="/audit"
                className="inline-block bg-[#EABF35] px-5 py-3 text-xs font-extrabold tracking-[0.14em] text-[#243B2E] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#dfb225]"
              >
                Start SSB Reality Audit
              </Link>
            </div>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-xs font-bold tracking-[0.18em] text-[#EABF35] uppercase">
              Entry Verticals &amp; Tracks
            </h3>
            <ul className="mt-4 space-y-2.5">
              {COURSE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#F2F3EA]/85 transition-colors hover:text-[#EABF35]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-[0.18em] text-[#EABF35] uppercase">
              Assessment &amp; Briefings
            </h3>
            <ul className="mt-4 space-y-2.5">
              {RESOURCE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#F2F3EA]/85 transition-colors hover:text-[#EABF35]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#526B50]/40 pt-6 text-xs text-[#F2F3EA]/65 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 AFOSOP — Real SSB Mentorship by Lt Col Ganesh Sir. Built
            for sincere Defence Aspirants.
          </p>
          <p className="font-mono text-[11px] tracking-wider uppercase text-[#EABF35]/85">
            Appreciated by DRDO &amp; DIPR &bull; Zero Templates
          </p>
        </div>
      </div>
    </footer>
  );
}
