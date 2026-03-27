"use client";

import Link from "next/link";
import { HoneycombWordmark } from "./honeycomb-logo";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

const NAV = [
  { label: "Saunas", href: "/saunas" },
  { label: "Configurator", href: "/configurator" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-sand border-t border-darkInk/10 px-6 md:px-12 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10 mb-14">
          <HoneycombWordmark variant="dark" />

          <nav className="flex flex-wrap gap-x-10 gap-y-3">
            {NAV.map((l) => (
              <Link key={l.href} href={l.href}
                className="text-mutedInk hover:text-darkInk text-[11px] tracking-[0.2em] uppercase transition-colors duration-300">
                {l.label}
              </Link>
            ))}
          </nav>

          <Link href="https://instagram.com/honeycombsauna" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 text-mutedInk hover:text-timber transition-colors duration-300">
            <InstagramIcon className="w-4 h-4" />
            <span className="text-[11px] tracking-[0.2em] uppercase">@honeycombsauna</span>
          </Link>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-darkInk/8">
          <p className="text-faintInk text-xs tracking-wider">
            © {new Date().getFullYear()} Honeycomb Sauna Ltd. All rights reserved.
          </p>
          <p className="text-faintInk text-xs tracking-wider">
            Handcrafted Modular Saunas — Made in Britain
          </p>
        </div>
      </div>
    </footer>
  );
}
