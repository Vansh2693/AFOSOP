"use client";

import { useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { href: "/#method", label: "The Method" },
  { href: "/courses/repeaters", label: "Repeaters" },
  { href: "/courses/freshers", label: "Freshers" },
  { href: "/#entries", label: "Entry Verticals" },
  { href: "/guides", label: "Guides" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#526B50]/25 bg-[#F2F3EA]/95 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="AFOSOP Home"
          className="group flex items-center gap-3"
        >
          <div className="relative flex h-11 w-11 items-center justify-center rounded-full">
            <span
              aria-hidden="true"
              className="animate-aura-pulse absolute inset-0 rounded-full bg-gradient-to-tr from-[#526B50]/25 via-[#EABF35]/35 to-[#F2F3EA]/10 blur-[2px]"
            />
            <img
              src="/afosop-logo.jpg"
              alt="AFOSOP Torch Emblem"
              width={44}
              height={44}
              className="animate-logo-camo relative h-10 w-10 rounded-full object-cover mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <span className="font-display text-lg font-extrabold tracking-[0.16em] text-[#243B2E] uppercase transition-colors duration-200 group-hover:text-[#526B50]">
            AFOSOP
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative py-1 text-xs font-bold tracking-[0.12em] text-[#243B2E] uppercase transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#EABF35] after:transition-transform after:duration-300 hover:text-[#526B50] hover:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/courses/service-entry"
            className="border border-[#243B2E]/30 px-3.5 py-2 text-xs font-bold tracking-[0.1em] text-[#243B2E] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#243B2E] hover:bg-white"
          >
            Service Entry
          </Link>
          <Link
            href="/audit"
            className="bg-[#EABF35] px-4 py-2.5 text-xs font-extrabold tracking-[0.12em] text-[#243B2E] uppercase shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#dfb225] hover:shadow"
          >
            SSB Reality Audit
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center border border-[#243B2E]/30 bg-white px-3 py-2 text-xs font-bold tracking-widest text-[#243B2E] uppercase transition-colors hover:border-[#243B2E] lg:hidden"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {mobileOpen && (
        <div className="animate-fade-up border-t border-[#526B50]/20 bg-[#F2F3EA] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#526B50]/15 pb-2 text-xs font-bold tracking-[0.14em] text-[#243B2E] uppercase transition-colors hover:text-[#526B50]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/courses/service-entry"
              onClick={() => setMobileOpen(false)}
              className="border-b border-[#526B50]/15 pb-2 text-xs font-bold tracking-[0.14em] text-[#526B50] uppercase"
            >
              Service Entry (ACC / SCO / PC SL)
            </Link>
            <Link
              href="/audit"
              onClick={() => setMobileOpen(false)}
              className="mt-2 bg-[#EABF35] px-4 py-3 text-center text-xs font-extrabold tracking-[0.14em] text-[#243B2E] uppercase transition-colors hover:bg-[#dfb225]"
            >
              Take 10-Question SSB Reality Audit
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
