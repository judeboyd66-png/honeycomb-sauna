"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { HoneycombWordmark } from "./honeycomb-logo";
import { motion } from "framer-motion";

const links = [
  { label: "Saunas", href: "/saunas" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // Track if we're in the dark hero section
  const [inHero, setInHero] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      // Hero is 100vh — switch to dark nav after that
      setInHero(y < window.innerHeight * 0.85);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // On dark hero: text is offwhite. On light sections: text is darkInk
  const textColor = inHero ? "text-offwhite/80 hover:text-offwhite" : "text-mutedInk hover:text-darkInk";
  const logoVariant = inHero ? "light" : "dark";

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 transition-all duration-500 ${
        scrolled
          ? inHero
            ? "bg-warmBlack/90 backdrop-blur-md border-b border-white/5"
            : "bg-linen/90 backdrop-blur-md border-b border-darkInk/8"
          : "bg-transparent"
      }`}
    >
      {/* Logo */}
      <Link href="/">
        <HoneycombWordmark variant={logoVariant} />
      </Link>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-10">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`text-[11px] tracking-[0.2em] uppercase transition-colors duration-300 ${textColor}`}
          >
            {l.label}
          </Link>
        ))}
      </div>

      {/* CTA */}
      <Link
        href="/configurator"
        className={`hidden md:flex items-center gap-2 px-5 py-2.5 border text-[11px] tracking-[0.2em] uppercase transition-all duration-300 font-medium ${
          inHero
            ? "border-gold/50 text-gold hover:bg-gold hover:text-warmBlack"
            : "border-darkInk/30 text-darkInk hover:bg-darkInk hover:text-linen"
        }`}
      >
        Build Yours
      </Link>

      {/* Mobile hamburger */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-2"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`block w-5 h-px transition-all duration-300 ${inHero ? "bg-offwhite" : "bg-darkInk"} ${
              i === 0 && open ? "rotate-45 translate-y-2" :
              i === 1 && open ? "opacity-0" :
              i === 2 && open ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        ))}
      </button>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-linen border-b border-darkInk/10 py-6 px-6 flex flex-col gap-5 md:hidden"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-mutedInk hover:text-darkInk text-sm tracking-[0.2em] uppercase"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/configurator"
            onClick={() => setOpen(false)}
            className="mt-2 text-center px-5 py-3 border border-darkInk/30 text-darkInk text-xs tracking-[0.2em] uppercase"
          >
            Build Yours
          </Link>
        </motion.div>
      )}
    </motion.nav>
  );
}
