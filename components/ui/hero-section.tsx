"use client";

// Hero — full-bleed photo slider, 88vh (peek of content below)
// Editorial serif text over photos, tiny scroll hint bottom-right
// Drop photos into /public/images/ as hero-1.jpg through hero-4.jpg

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const photos = [
  {
    src: "/images/hero-4.jpg",
    alt: "Honeycomb Sauna — view over Perranporth, Cornwall",
  },
  {
    src: "/images/hero-2.jpg",
    alt: "Honeycomb Sauna interior — L-shaped cedar bench",
  },
  {
    src: "/images/hero-3.jpg",
    alt: "Honeycomb Sauna exterior — black timber, Perranporth garden",
  },
  {
    src: "/images/hero-1.jpg",
    alt: "Honeycomb Sauna interior — Canadian cedar, warm light",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  // Auto-advance every 5.5 s
  useEffect(() => {
    const t = setInterval(
      () => setCurrent((p) => (p + 1) % photos.length),
      9000
    );
    return () => clearInterval(t);
  }, []);

  return (
    // 88vh — deliberately not full-screen so users see content below
    <section className="relative w-full overflow-hidden" style={{ height: "88vh" }}>

      {/* ── Photo slider ─────────────────────────────────────────────── */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photos[current].src}
            alt={photos[current].alt}
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Layered overlays — mood + legibility */}
      {/* Base darkening */}
      <div
        className="absolute inset-0 z-[1]"
        style={{ background: "rgba(10,7,3,0.38)" }}
        aria-hidden
      />
      {/* Strong bottom gradient — text sits here */}
      <div
        className="absolute inset-x-0 bottom-0 z-[2]"
        style={{
          height: "65%",
          background:
            "linear-gradient(to top, rgba(10,7,3,0.82) 0%, rgba(10,7,3,0.45) 50%, transparent 100%)",
        }}
        aria-hidden
      />
      {/* Top fade — nav legibility */}
      <div
        className="absolute inset-x-0 top-0 z-[2]"
        style={{
          height: "20%",
          background: "linear-gradient(to bottom, rgba(10,7,3,0.40) 0%, transparent 100%)",
        }}
        aria-hidden
      />

      {/* ── Main text — bottom-left editorial ────────────────────────── */}
      <div className="absolute inset-x-0 bottom-0 z-10 px-8 md:px-14 pb-16 md:pb-20">

        {/* Location stamp */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-offwhite/30 text-[9px] tracking-[0.45em] uppercase font-sans mb-5"
        >
          Crafted in Cornwall for modern gardens
        </motion.p>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.5, ease: "easeOut" }}
          className="font-serif italic font-light text-offwhite leading-[1.05] tracking-tight"
          style={{ fontSize: "clamp(2.7rem, 6vw, 6rem)" }}
        >
          Architectural saunas.
          <br />
          <span className="not-italic font-medium">Built for the way you live.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
          className="mt-6 max-w-xl text-offwhite/60 text-base md:text-lg leading-relaxed font-light"
        >
          Charred timber outside. Canadian cedar within. Designed with the restraint
          of a garden room and the atmosphere of a private spa.
        </motion.p>

        {/* Rule + CTA row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-10 flex flex-wrap items-center gap-4 md:gap-8"
        >
          <div className="w-8 h-px bg-gold/50" />
          <Link
            href="/configurator"
            className="group flex items-center gap-3 text-offwhite text-[11px] tracking-[0.35em] uppercase font-sans border border-offwhite/25 hover:border-gold/60 hover:text-gold px-7 py-3.5 transition-all duration-500"
          >
            Start configuring
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
          <Link
            href="/saunas"
            className="text-offwhite/45 hover:text-offwhite text-[10px] tracking-[0.28em] uppercase font-sans transition-colors duration-300"
          >
            View collection
          </Link>
          <span className="text-offwhite/20 text-[10px] tracking-[0.24em] uppercase font-sans">
            From £8,000
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="mt-10 flex flex-wrap items-center gap-4 md:gap-6"
        >
          {[
            { name: "Charcoal", color: "bg-charcoal" },
            { name: "Cream", color: "bg-cream" },
            { name: "Green", color: "bg-green" },
            { name: "Gold", color: "bg-gold" },
          ].map((swatch) => (
            <div key={swatch.name} className="flex items-center gap-2.5">
              <div className={`h-3 w-8 ${swatch.color} border border-offwhite/10`} />
              <span className="text-offwhite/32 text-[9px] tracking-[0.28em] uppercase font-sans">
                {swatch.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Left / right arrows ───────────────────────────────────────── */}
      <button
        onClick={() => setCurrent((p) => (p - 1 + photos.length) % photos.length)}
        className="absolute left-5 md:left-10 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center border border-offwhite/15 hover:border-gold/50 text-offwhite/40 hover:text-gold transition-all duration-400 group"
        aria-label="Previous photo"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition-transform duration-300 group-hover:-translate-x-0.5">
          <path d="M9 2L4 7L9 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      <button
        onClick={() => setCurrent((p) => (p + 1) % photos.length)}
        className="absolute right-5 md:right-10 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center border border-offwhite/15 hover:border-gold/50 text-offwhite/40 hover:text-gold transition-all duration-400 group"
        aria-label="Next photo"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition-transform duration-300 group-hover:translate-x-0.5">
          <path d="M5 2L10 7L5 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* ── Photo dots — bottom centre ────────────────────────────────── */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex gap-2.5">
        {photos.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-all duration-500 ${
              i === current
                ? "w-5 h-1 bg-gold/70"
                : "w-1 h-1 bg-offwhite/20 hover:bg-offwhite/40"
            }`}
            aria-label={`Photo ${i + 1}`}
          />
        ))}
      </div>

      {/* ── Scroll hint — bottom right, very small ────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 2 }}
        className="absolute bottom-5 right-8 md:right-14 z-10 flex flex-col items-center gap-1.5"
      >
        <p className="text-offwhite/20 text-[8px] tracking-[0.35em] uppercase font-sans">
          scroll
        </p>
        <div className="w-px h-5 overflow-hidden">
          <motion.div
            className="w-full h-full bg-offwhite/25"
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>

    </section>
  );
}
