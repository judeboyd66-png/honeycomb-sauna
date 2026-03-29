"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Nav from "@/components/ui/nav";
import HeroSection from "@/components/ui/hero-section";
import Footer from "@/components/ui/footer";
import { HoneycombWordmark } from "@/components/ui/honeycomb-logo";

// ─── Animation primitives ──────────────────────────────────────────────────

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1.4, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Label({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`text-[9px] tracking-[0.55em] uppercase font-sans mb-7 ${
        light ? "text-offwhite/25" : "text-faintInk"
      }`}
    >
      {children}
    </p>
  );
}

// ─── Parallax photo section ────────────────────────────────────────────────

function ParallaxPhoto({
  src,
  alt,
  children,
  height = "92vh",
  overlay = "rgba(12,8,4,0.38)",
}: {
  src: string;
  alt: string;
  children?: React.ReactNode;
  height?: string;
  overlay?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-14%", "14%"]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden w-full"
      style={{ height }}
    >
      {/* Parallax image */}
      <motion.div
        style={{ y, top: "-14%", bottom: "-14%", left: 0, right: 0 }}
        className="absolute will-change-transform"
        aria-hidden
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </motion.div>

      {/* Overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{ background: overlay }}
        aria-hidden
      />

      {/* Bottom gradient for text legibility */}
      <div
        className="absolute inset-x-0 bottom-0 z-[2]"
        style={{
          height: "60%",
          background:
            "linear-gradient(to top, rgba(10,7,3,0.75) 0%, transparent 100%)",
        }}
        aria-hidden
      />

      {/* Content */}
      <div className="relative z-10 h-full">{children}</div>
    </section>
  );
}

// ─── Horizontal drag gallery ───────────────────────────────────────────────

const galleryItems = [
  { src: "/images/hero-4.jpg", label: "Garden install", sub: "Perranporth" },
  { src: "/images/hero-1.jpg", label: "Cedar interior", sub: "Canadian cedar" },
  { src: "/images/hero-2.jpg", label: "L-bench layout", sub: "Tiered benches" },
  { src: "/images/hero-3.jpg", label: "Shou Sugi Ban", sub: "Charred timber" },
  { src: "/images/hero-4.jpg", label: "Evening mood", sub: "Ambient lighting" },
];

function Gallery() {
  return (
    <div className="overflow-x-auto pb-6 hide-scrollbar cursor-grab active:cursor-grabbing">
      <motion.div
        drag="x"
        dragConstraints={{ right: 0, left: -(galleryItems.length - 1) * 340 }}
        className="flex gap-3 select-none"
        style={{ width: `${galleryItems.length * 340 + 80}px`, paddingLeft: "5vw", paddingRight: "5vw" }}
      >
        {galleryItems.map((item, i) => (
          <motion.div
            key={i}
            className="relative flex-shrink-0 overflow-hidden"
            style={{ width: 320, height: 440 }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.src}
              alt={item.label}
              className="w-full h-full object-cover pointer-events-none"
              draggable={false}
            />
            <div
              className="absolute inset-x-0 bottom-0"
              style={{
                height: "40%",
                background: "linear-gradient(to top, rgba(8,5,2,0.8), transparent)",
              }}
            />
            <div className="absolute bottom-5 left-5">
              <p className="text-offwhite text-sm font-serif italic font-light">
                {item.label}
              </p>
              <p className="text-offwhite/40 text-[9px] tracking-[0.3em] uppercase mt-1">
                {item.sub}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main className="bg-cream overflow-x-hidden">
      <Nav />

      {/* ── 1 · HERO — photo slider, cinematic ─────────────────────────── */}
      <HeroSection />

      {/* ── 2 · BRAND STATEMENT — deep green, editorial ─────────────────── */}
      <section className="bg-green px-8 md:px-16 lg:px-24 py-32 md:py-52 relative overflow-hidden">
        {/* Subtle hex pattern faint in background */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='52' viewBox='0 0 60 52' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0 L60 17.3 L60 34.6 L30 52 L0 34.6 L0 17.3Z' fill='none' stroke='%23AA8D4B' strokeWidth='1'/%3E%3C/svg%3E")`,
            backgroundSize: "60px 52px",
          }}
        />

        <div className="max-w-7xl mx-auto relative grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-16 items-start">
          <div>
            <FadeUp>
              <Label light>Honeycomb Saunas · Perranporth, Cornwall</Label>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h2
                className="font-serif text-offwhite font-light leading-[0.92] tracking-tight"
                style={{ fontSize: "clamp(3rem, 7vw, 7.5rem)" }}
              >
                A garden sauna
                <br />
                <span className="text-gold">with the calm of</span>
                <br />
                architecture.
              </h2>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div className="mt-10 max-w-xl">
                <p className="text-offwhite/48 text-lg leading-relaxed font-light">
                  Honeycomb brings together charred timber, cedar warmth, and a cleaner
                  architectural silhouette. Built in Cornwall. Made to feel permanent.
                  Never temporary.
                </p>
                <div className="mt-10">
                  <Link
                    href="/configurator"
                    className="group inline-flex items-center gap-4 border border-gold/40 text-gold text-[10px] tracking-[0.4em] uppercase px-8 py-4 hover:bg-gold hover:text-green transition-all duration-500"
                  >
                    Open configurator
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.3}>
              <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-0 border-t border-offwhite/10 pt-12">
                {[
                  ["14 days", "Lead time"],
                  ["Cornwall", "Crafted here"],
                  ["Shou Sugi Ban", "Exterior"],
                  ["Canadian cedar", "Interior"],
                ].map(([val, label], i) => (
                  <div
                    key={label}
                    className={`pr-8 ${i > 0 ? "border-l border-offwhite/10 pl-8" : ""}`}
                  >
                    <div className="font-serif text-2xl md:text-3xl text-offwhite font-light">
                      {val}
                    </div>
                    <div className="text-[9px] tracking-[0.4em] uppercase text-gold/40 mt-2 font-sans">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>

          <FadeUp delay={0.22} className="lg:pt-10">
            <div className="border border-offwhite/10 bg-offwhite/[0.04] p-8 md:p-10 backdrop-blur-sm">
              <HoneycombWordmark variant="light" />
              <p className="mt-8 text-offwhite/42 leading-relaxed font-light">
                Four tones. One language. Cream, charcoal, green and gold let the
                product feel grounded, warm and architectural instead of decorative.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-px bg-offwhite/10">
                {[
                  ["Charcoal", "bg-charcoal", "text-offwhite"],
                  ["Cream", "bg-cream", "text-charcoal"],
                  ["Green", "bg-green", "text-offwhite"],
                  ["Gold", "bg-gold", "text-offwhite"],
                ].map(([label, bg, text]) => (
                  <div key={label} className={`${bg} ${text} px-5 py-6`}>
                    <p className="font-serif text-2xl font-light">{label}</p>
                    <p className="mt-1 text-[9px] tracking-[0.28em] uppercase opacity-70 font-sans">
                      Brand tone
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 text-offwhite/35 text-sm leading-relaxed">
                <p>Quiet form over clutter.</p>
                <p>Materials you can recognise by eye and touch.</p>
                <p>Warmth, light and restraint in equal measure.</p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── 3 · EXTERIOR — full bleed parallax photo ────────────────────── */}
      <ParallaxPhoto
        src="/images/hero-4.jpg"
        alt="Honeycomb Sauna exterior — black Shou Sugi Ban timber, Cornwall"
        height="95vh"
        overlay="rgba(10,6,2,0.3)"
      >
        <div className="absolute inset-x-0 bottom-0 z-10 px-8 md:px-16 lg:px-24 pb-16 md:pb-24">
          <FadeUp>
            <Label light>The exterior</Label>
            <h2
              className="font-serif text-offwhite font-light italic leading-tight"
              style={{ fontSize: "clamp(2.5rem, 6vw, 6rem)" }}
            >
              Black timber.
              <br />
              <span className="not-italic">Built to weather.</span>
            </h2>
            <p className="text-offwhite/40 mt-6 max-w-md text-base leading-relaxed font-light">
              Shou Sugi Ban — an ancient Japanese technique of charring timber to make
              it impervious to the elements. Zero paint. Zero maintenance.
              Character that deepens over decades.
            </p>
            <div className="mt-8 flex flex-wrap gap-6">
              {[
                "Charred Scottish larch",
                "Weatherproof cladding",
                "Zero maintenance",
                "100+ year lifespan",
              ].map((f) => (
                <div key={f} className="flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-gold/60" />
                  <span className="text-offwhite/40 text-[10px] tracking-[0.25em] uppercase">
                    {f}
                  </span>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </ParallaxPhoto>

      {/* ── 4 · INTERIOR — split layout, real photo ─────────────────────── */}
      <section className="bg-cream">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[85vh]">
          {/* Copy side */}
          <div className="flex flex-col justify-center px-8 md:px-16 lg:px-20 py-24 md:py-32 order-2 lg:order-1">
            <FadeUp>
              <Label>The interior</Label>
              <h2
                className="font-serif text-charcoal font-light italic leading-tight"
                style={{ fontSize: "clamp(2.4rem, 5vw, 5rem)" }}
              >
                Canadian cedar.
                <br />
                <span className="not-italic">Warm by design.</span>
              </h2>
              <p className="text-mutedInk mt-8 max-w-sm leading-relaxed font-light text-base">
                Every interior is lined in kiln-dried Canadian Western Red Cedar. It
                regulates heat, releases terpenes, and smells exactly how a sauna
                should. Tiered benches, LED ambient lighting, and Kiuas heater
                included as standard.
              </p>

              {/* Spec grid */}
              <div className="grid grid-cols-2 gap-0 mt-12 border-t border-charcoal/10">
                {[
                  { val: "100°C", label: "Max temp" },
                  { val: "30 min", label: "Heat-up" },
                  { val: "2–8", label: "Capacity" },
                  { val: "Cedar", label: "Interior timber" },
                ].map((s, i) => (
                  <div
                    key={s.label}
                    className={`py-6 ${i % 2 === 1 ? "pl-8 border-l border-charcoal/10" : "pr-8"} border-b border-charcoal/10`}
                  >
                    <div className="font-serif text-2xl text-charcoal font-light">
                      {s.val}
                    </div>
                    <div className="text-[9px] tracking-[0.35em] uppercase text-faintInk mt-1 font-sans">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <Link
                  href="/configurator"
                  className="group inline-flex items-center gap-3 text-[10px] tracking-[0.35em] uppercase text-charcoal border border-charcoal/20 px-7 py-4 hover:bg-charcoal hover:text-cream transition-all duration-500"
                >
                  Choose your interior
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </FadeUp>
          </div>

          {/* Photo side — full bleed */}
          <FadeIn className="relative min-h-[60vw] lg:min-h-0 order-1 lg:order-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero-2.jpg"
              alt="Honeycomb Sauna interior — Canadian cedar benches"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Gold accent line */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold/30" />
          </FadeIn>
        </div>
      </section>

      {/* ── 5 · MARQUEE ────────────────────────────────────────────────────── */}
      <div className="bg-charcoal py-4 overflow-hidden border-t border-offwhite/5">
        <div
          className="relative flex"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          }}
        >
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            className="flex gap-0 whitespace-nowrap"
          >
            {[
              "Shou Sugi Ban Exterior",
              "Canadian Cedar Interior",
              "Made in Cornwall",
              "14-Day Delivery",
              "Modular Hexagonal Design",
              "FSC Certified Timber",
              "5-Year Warranty",
              "Fully Bespoke",
              "Shou Sugi Ban Exterior",
              "Canadian Cedar Interior",
              "Made in Cornwall",
              "14-Day Delivery",
              "Modular Hexagonal Design",
              "FSC Certified Timber",
              "5-Year Warranty",
              "Fully Bespoke",
            ].map((item, i) => (
              <span
                key={i}
                className="text-offwhite/15 text-[10px] tracking-[0.45em] uppercase font-sans px-10"
              >
                {item}
                <span className="ml-10 text-gold/20">◆</span>
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── 6 · GALLERY — drag to scroll ────────────────────────────────── */}
      <section className="bg-charcoal pt-24 pb-16 overflow-hidden">
        <div className="px-8 md:px-16 lg:px-24 mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <FadeUp>
            <Label light>The build</Label>
            <h2
              className="font-serif text-offwhite font-light italic leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
            >
              Real saunas.
              <br />
              <span className="not-italic">Real gardens.</span>
            </h2>
          </FadeUp>
          <FadeIn delay={0.2}>
            <p className="text-offwhite/20 text-[10px] tracking-[0.3em] uppercase font-sans">
              ← Drag to explore
            </p>
          </FadeIn>
        </div>

        <Gallery />
      </section>

      {/* ── 7 · SECOND PARALLAX — interior mood shot ────────────────────── */}
      <ParallaxPhoto
        src="/images/hero-1.jpg"
        alt="Honeycomb Sauna — warm interior lighting"
        height="80vh"
        overlay="rgba(8,5,2,0.2)"
      >
        <div className="absolute inset-0 z-10 flex items-center justify-center text-center px-8">
          <FadeUp>
            <blockquote
              className="font-serif text-offwhite font-light italic leading-tight max-w-4xl"
              style={{ fontSize: "clamp(2rem, 5vw, 5rem)" }}
            >
              &ldquo;Heat, cold, rest.
              <br />
              The oldest wellness practice —
              <br />
              <span className="not-italic text-gold">
                designed for your garden.
              </span>
              &rdquo;
            </blockquote>
          </FadeUp>
        </div>
      </ParallaxPhoto>

      {/* ── 8 · SUSTAINABILITY — deep green ─────────────────────────────── */}
      <section className="bg-green px-8 md:px-16 lg:px-24 py-28 md:py-44 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='52' viewBox='0 0 60 52' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0 L60 17.3 L60 34.6 L30 52 L0 34.6 L0 17.3Z' fill='none' stroke='%23AA8D4B' strokeWidth='1'/%3E%3C/svg%3E")`,
            backgroundSize: "60px 52px",
          }}
        />
        <div className="max-w-7xl mx-auto relative grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <FadeUp>
            <Label light>Sustainability</Label>
            <h2
              className="font-serif text-offwhite font-light italic leading-tight"
              style={{ fontSize: "clamp(2.4rem, 5vw, 5rem)" }}
            >
              Made from nature.
              <br />
              <span className="not-italic">Returned to it.</span>
            </h2>
            <p className="text-offwhite/35 mt-8 max-w-sm text-base leading-relaxed font-light">
              No MDF. No plastic. No shortcuts. Every material chosen has a
              reason. Wood, heat, and honesty.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 gap-0">
            {[
              {
                n: "01",
                title: "FSC Certified Cedar",
                body: "Sustainably managed forests. Naturally antibacterial, naturally beautiful.",
              },
              {
                n: "02",
                title: "Shou Sugi Ban Cladding",
                body: "Zero paint, zero chemicals. Ancient technique. Lasts 100+ years.",
              },
              {
                n: "03",
                title: "Modular = Less Waste",
                body: "Buy what you need. Add a module later. Nothing built until you order.",
              },
              {
                n: "04",
                title: "Local Manufacture",
                body: "Built in Cornwall. Short supply chain. Low footprint. Supporting local craft.",
              },
            ].map((item, i) => (
              <FadeUp key={item.n} delay={i * 0.08}>
                <div className="border-t border-offwhite/10 py-7 grid grid-cols-[3rem,1fr] gap-6 items-start group hover:border-gold/30 transition-colors duration-300">
                  <span className="font-sans text-[10px] tracking-[0.3em] text-gold/40 pt-0.5">
                    {item.n}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg text-offwhite font-light italic group-hover:text-gold transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-offwhite/30 text-sm leading-relaxed font-light mt-2">
                      {item.body}
                    </p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9 · WELLNESS PULL QUOTE ─────────────────────────────────────── */}
      <section className="bg-cream px-8 md:px-16 lg:px-24 py-32 md:py-52">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <FadeUp>
            <Label>The ritual</Label>
            <h2
              className="font-serif text-charcoal font-light italic leading-tight"
              style={{ fontSize: "clamp(2.4rem, 5vw, 5rem)" }}
            >
              Your body knows
              <br />
              <span className="not-italic">how to recover.</span>
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 gap-12">
            {[
              {
                heading: "Cardiovascular health",
                body: "Regular sauna use reduces blood pressure and supports heart health — backed by 30+ years of Finnish research.",
              },
              {
                heading: "Recovery & performance",
                body: "Deep heat accelerates muscle recovery. Used by elite athletes worldwide. Now in your garden.",
              },
              {
                heading: "Mental clarity",
                body: "Heat stress triggers endorphin release. The original ice bath predecessor. Proven to reduce anxiety and improve sleep.",
              },
            ].map((item, i) => (
              <FadeUp key={item.heading} delay={0.1 + i * 0.1}>
                <div className="border-t border-charcoal/10 pt-7">
                  <div className="w-6 h-px bg-gold/50 mb-5" />
                  <h3 className="font-serif text-xl text-charcoal font-light italic mb-3">
                    {item.heading}
                  </h3>
                  <p className="text-mutedInk text-sm leading-relaxed font-light">
                    {item.body}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── 10 · CONFIGURATOR CTA — cream with charcoal panel ───────────── */}
      <section className="bg-charcoal relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[70vh]">
          {/* Left — dark, copy */}
          <div className="flex flex-col justify-center px-8 md:px-16 lg:px-20 py-24 md:py-32">
            <FadeUp>
              <Label light>Interactive configurator</Label>
              <h2
                className="font-serif text-offwhite font-light italic leading-tight"
                style={{ fontSize: "clamp(2.4rem, 5vw, 5rem)" }}
              >
                Design yours
                <br />
                <span className="not-italic">in 3D.</span>
              </h2>
              <p className="text-offwhite/35 mt-8 max-w-sm leading-relaxed font-light">
                Pick your size. Choose your exterior finish and interior wood.
                Add modules. Get a live price. No obligation, no salesperson.
              </p>
              <div className="mt-12 flex flex-col sm:flex-row gap-5">
                <Link
                  href="/configurator"
                  className="group inline-flex items-center gap-3 bg-gold text-green text-[10px] tracking-[0.4em] uppercase px-8 py-4 font-medium hover:bg-offwhite transition-colors duration-500"
                >
                  Open configurator
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center text-offwhite/30 hover:text-offwhite text-[10px] tracking-[0.35em] uppercase transition-colors duration-300"
                >
                  Speak to us instead
                </Link>
              </div>
              <p className="text-offwhite/15 text-[9px] tracking-wider mt-10 font-sans">
                From £8,000 · Delivered in 14 days · Handcrafted in Perranporth, Cornwall
              </p>
            </FadeUp>
          </div>

          {/* Right — configurator preview screenshot feel */}
          <div className="relative bg-[#1a1612] flex items-center justify-center min-h-[50vw] lg:min-h-0 overflow-hidden">
            {/* Grid lines for depth */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(170,141,75,1) 1px, transparent 1px), linear-gradient(90deg, rgba(170,141,75,1) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
            {/* Glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 50%, rgba(170,141,75,0.07) 0%, transparent 65%)",
              }}
            />
            {/* Hex icon */}
            <FadeIn delay={0.3}>
              <div className="relative z-10 text-center">
                <svg
                  width="80"
                  height="80"
                  viewBox="0 0 100 100"
                  fill="none"
                  className="mx-auto mb-6 opacity-60"
                >
                  <path
                    d="M50 5 L92 28.5 L92 71.5 L50 95 L8 71.5 L8 28.5 Z"
                    stroke="#AA8D4B"
                    strokeWidth="1.5"
                    fill="none"
                  />
                  <path
                    d="M50 18 L80 34.5 L80 65.5 L50 82 L20 65.5 L20 34.5 Z"
                    stroke="#AA8D4B"
                    strokeWidth="1"
                    fill="rgba(170,141,75,0.05)"
                  />
                </svg>
                <p className="text-offwhite/20 text-[10px] tracking-[0.4em] uppercase">
                  Interactive 3D model
                </p>
                <Link
                  href="/configurator"
                  className="mt-6 inline-flex items-center gap-2 text-gold/60 hover:text-gold text-[10px] tracking-[0.3em] uppercase transition-colors duration-300"
                >
                  Launch →
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── 11 · FINAL CTA — cream, editorial ───────────────────────────── */}
      <section className="bg-cream px-8 md:px-16 lg:px-24 py-40 md:py-60 text-center relative overflow-hidden">
        {/* Faint concentric hex */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
          <svg width="800" height="800" viewBox="0 0 800 800" fill="none">
            {[120, 200, 280, 360].map((r) => (
              <path
                key={r}
                d={`M400 ${400 - r} L${400 + r * 0.866} ${400 - r / 2} L${400 + r * 0.866} ${400 + r / 2} L400 ${400 + r} L${400 - r * 0.866} ${400 + r / 2} L${400 - r * 0.866} ${400 - r / 2} Z`}
                stroke="#164830"
                strokeWidth="1"
              />
            ))}
          </svg>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <FadeUp>
            <Label>Your sauna awaits</Label>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2
              className="font-serif text-charcoal font-light italic leading-[0.95] tracking-tight"
              style={{ fontSize: "clamp(3rem, 8vw, 8rem)" }}
            >
              Your garden.
              <br />
              <span className="not-italic text-green">Your sanctuary.</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-mutedInk text-lg mt-10 max-w-md mx-auto leading-relaxed font-light">
              Every Honeycomb sauna is made to order. Configure yours online or
              speak to us — no pressure, no sales team.
            </p>
          </FadeUp>
          <FadeUp delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-14">
              <Link
                href="/configurator"
                className="group flex items-center gap-3 px-10 py-4 bg-charcoal text-cream text-[10px] tracking-[0.35em] uppercase font-medium hover:bg-green transition-colors duration-500"
              >
                Start designing
                <span className="transition-transform group-hover:translate-x-1 duration-300">
                  →
                </span>
              </Link>
              <Link
                href="/contact"
                className="text-faintInk hover:text-charcoal text-[10px] tracking-[0.3em] uppercase transition-colors duration-300"
              >
                Get in touch
              </Link>
            </div>
            <p className="text-faintInk text-[9px] tracking-[0.3em] mt-12 uppercase font-sans">
              From £8,000 · 14 days delivery · 5-year warranty · Cornwall
            </p>
          </FadeUp>
        </div>
      </section>

      <Footer />
    </main>
  );
}
