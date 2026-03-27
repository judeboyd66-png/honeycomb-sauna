"use client";

import Nav from "@/components/ui/nav";
import HeroSection from "@/components/ui/hero-section";
import Footer from "@/components/ui/footer";
import { PhotoPlaceholder } from "@/components/ui/photo-placeholder";
import { motion } from "framer-motion";
import Link from "next/link";
import { HexGridBg } from "@/components/ui/hex-grid-bg";

// ─── Photo guide ─────────────────────────────────────────────────────────────
// Drop your photos into /public/images/ and replace <PhotoPlaceholder> with:
//   <img src="/images/sauna-exterior.jpg" className="w-full h-full object-cover" />
// Suggested files:
//   sauna-exterior.jpg   — black timber exterior, ideally in a garden
//   sauna-interior-1.jpg — cedar benches, warm ambient light
//   sauna-interior-2.jpg — second angle, door open with light flooding in
//   sauna-detail.jpg     — close-up of cedar grain, timber joint, handle
// ─────────────────────────────────────────────────────────────────────────────

function FadeUp({ children, delay = 0, className = "" }: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-faintInk text-[10px] tracking-[0.4em] uppercase mb-5 font-sans ${className}`}>
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <main className="bg-linen min-h-screen">
      <Nav />

      {/* ── 1 · HERO — dark, warm, cinematic ────────────────────────── */}
      <HeroSection />

      {/* ── 2 · OPENING STATEMENT — linen, serif editorial ──────────── */}
      <section className="bg-linen px-6 md:px-16 py-28 md:py-36">
        <div className="max-w-5xl mx-auto">
          <FadeUp>
            <SectionLabel>What we make</SectionLabel>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl text-darkInk italic font-light leading-[1.05] tracking-tight max-w-4xl text-balance">
              A sauna is not a luxury.
              <br />
              <span className="not-italic font-medium">It&apos;s a practice.</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="mt-12 flex flex-col md:flex-row gap-10 md:gap-20">
              <p className="text-mutedInk text-lg leading-relaxed max-w-sm font-light">
                We build modular prefabricated saunas by hand in Perranporth,
                Cornwall. Sustainably sourced cedar inside. Shou Sugi Ban black
                timber outside. Every unit made to order.
              </p>
              <p className="text-mutedInk text-lg leading-relaxed max-w-sm font-light">
                Heat therapy, cold contrast, deep rest. The Honeycomb sauna
                is designed around how the body actually recovers — and how
                a garden actually feels.
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.3}>
            <hr className="rule-ink mt-16" />
            <div className="flex flex-wrap gap-12 pt-10">
              {[
                ["£8,000", "Starting price"],
                ["14 days", "Delivered"],
                ["5 years", "Warranty"],
                ["Cornwall", "Every unit"],
              ].map(([val, label]) => (
                <div key={label}>
                  <div className="font-serif text-3xl text-darkInk font-light">{val}</div>
                  <div className="text-[10px] tracking-[0.25em] uppercase text-faintInk mt-1">{label}</div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── 3 · EXTERIOR — full bleed dark photo + copy ─────────────── */}
      <section className="bg-charcoal relative overflow-hidden">
        {/* Faint green breath bottom-right */}
        <div className="absolute bottom-0 right-0 w-[500px] h-[300px] pointer-events-none"
          style={{ background: "radial-gradient(ellipse at bottom right, rgba(40,70,28,0.14) 0%, transparent 70%)" }} />
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
          {/* Photo left */}
          {/* TODO: replace with <img src="/images/sauna-exterior.jpg" className="w-full h-full object-cover" /> */}
          <PhotoPlaceholder label="sauna-exterior.jpg" className="min-h-[60vw] lg:min-h-0" />

          {/* Copy right */}
          <div className="flex flex-col justify-center px-10 md:px-16 py-20">
            <FadeUp>
              <SectionLabel className="text-offwhite/30">The exterior</SectionLabel>
              <h2 className="font-serif text-4xl md:text-6xl text-offwhite italic font-light leading-tight mt-4">
                Black timber.
                <br />
                <span className="not-italic">Built to last.</span>
              </h2>
              <p className="text-offwhite/40 mt-8 text-base leading-relaxed max-w-sm font-light">
                Inspired by the ancient Japanese technique of Shou Sugi Ban —
                charred timber that becomes more durable, more beautiful, and
                more resistant with age. Zero maintenance. Total character.
              </p>
              <div className="mt-10 flex flex-col gap-3">
                {[
                  "Shou Sugi Ban charred timber cladding",
                  "Sustainably sourced Scottish larch",
                  "Interlocking modular panel system",
                  "Weatherproof — designed for British climate",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="w-1 h-1 rounded-full bg-gold mt-2 flex-shrink-0" />
                    <span className="text-offwhite/50 text-sm tracking-wide">{item}</span>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── 4 · CEDAR INTERIOR — linen bg, warm photography ─────────── */}
      <section className="bg-parchment px-6 md:px-16 py-28 md:py-36">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Copy */}
            <div>
              <FadeUp>
                <SectionLabel>The interior</SectionLabel>
                <h2 className="font-serif text-4xl md:text-6xl text-darkInk italic font-light leading-tight">
                  Canadian cedar.
                  <br />
                  <span className="not-italic">Warm by design.</span>
                </h2>
                <p className="text-mutedInk mt-8 text-base leading-relaxed max-w-sm font-light">
                  Every interior is lined in kiln-dried Canadian Western Red Cedar.
                  It regulates heat. It releases terpenes. It smells exactly
                  how a sauna should. Tiered benches, ambient lighting,
                  Kiuas heater — all included.
                </p>

                {/* Spec grid */}
                <div className="grid grid-cols-2 gap-4 mt-10">
                  {[
                    { label: "Max temp", value: "100°C" },
                    { label: "Heat-up time", value: "30 min" },
                    { label: "Capacity", value: "2–8 people" },
                    { label: "Timber", value: "Canadian Cedar" },
                  ].map((s) => (
                    <div key={s.label} className="border-t border-darkInk/10 pt-4">
                      <div className="font-serif text-2xl text-darkInk font-light">{s.value}</div>
                      <div className="text-[10px] tracking-[0.2em] uppercase text-faintInk mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>
              </FadeUp>
            </div>

            {/* Photos */}
            <div className="grid grid-cols-2 gap-4">
              {/* TODO: replace placeholders with real interior photos */}
              <PhotoPlaceholder label="sauna-interior-1.jpg" className="aspect-[3/4]" />
              <PhotoPlaceholder label="sauna-interior-2.jpg" className="aspect-[3/4] mt-8" />
            </div>
          </div>
        </div>
      </section>

      {/* ── 5 · SUSTAINABILITY — dark forest section ──────────────────── */}
      <section className="bg-forestDark relative overflow-hidden px-6 md:px-16 py-28 md:py-36">
        {/* Subtle green radial glow — top-left corner */}
        <div className="absolute top-0 left-0 w-[600px] h-[400px] pointer-events-none"
          style={{ background: "radial-gradient(ellipse at top left, rgba(60,90,40,0.18) 0%, transparent 70%)" }} />
        <HexGridBg opacity={0.04} />
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <FadeUp>
              <SectionLabel className="text-offwhite/20">Sustainability</SectionLabel>
              <h2 className="font-serif text-4xl md:text-6xl text-offwhite italic font-light leading-tight">
                Made from nature.
                <br />
                <span className="not-italic">Returned to it.</span>
              </h2>
              <p className="text-offwhite/40 mt-8 text-base leading-relaxed font-light">
                Every material chosen has a reason. Larch from managed Scottish
                forests. Cedar certified by the Forest Stewardship Council.
                No MDF. No plastic. No shortcuts. Just wood, heat, and honesty.
              </p>
            </FadeUp>

            <div className="grid grid-cols-1 gap-8">
              {[
                {
                  title: "FSC Certified Cedar",
                  body: "Sourced from sustainably managed forests. Naturally antibacterial, naturally beautiful.",
                },
                {
                  title: "Shou Sugi Ban Cladding",
                  body: "Ancient Japanese charring technique. Zero paint, zero chemicals. Lasts 100+ years.",
                },
                {
                  title: "Modular = Less Waste",
                  body: "Buy what you need. Add a module later. Nothing is built until you order it.",
                },
                {
                  title: "Local Manufacture",
                  body: "Built in Britain. Short supply chain. Low transport footprint. Supporting local craft.",
                },
              ].map((item, i) => (
                <FadeUp key={item.title} delay={i * 0.08}>
                  <div className="border-t border-offwhite/10 pt-6">
                    <div className="font-sans text-[10px] tracking-[0.25em] uppercase text-gold/60 mb-2">{`0${i + 1}`}</div>
                    <h3 className="font-serif text-xl text-offwhite font-light italic mb-2">{item.title}</h3>
                    <p className="text-offwhite/35 text-sm leading-relaxed font-light">{item.body}</p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 6 · WELLNESS — linen, editorial pull quote ───────────────── */}
      <section className="bg-linen px-6 md:px-16 py-28 md:py-44">
        <div className="max-w-5xl mx-auto">
          <FadeUp>
            <SectionLabel>The ritual</SectionLabel>
          </FadeUp>
          <FadeUp delay={0.1}>
            <blockquote className="font-serif text-4xl md:text-6xl lg:text-7xl text-darkInk italic font-light leading-[1.1] tracking-tight text-balance">
              &ldquo;Heat, cold, rest. The oldest wellness practice in the world —
              finally designed for the modern British garden.&rdquo;
            </blockquote>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                {
                  heading: "Cardiovascular health",
                  body: "Regular sauna use reduces blood pressure, improves circulation, and supports heart health — backed by 30+ years of Finnish research.",
                },
                {
                  heading: "Recovery & performance",
                  body: "Deep heat accelerates muscle recovery. Used by athletes worldwide. Now available in your garden.",
                },
                {
                  heading: "Mental clarity",
                  body: "Heat stress triggers endorphin and growth hormone release. The original ice bath predecessor. Proven to reduce anxiety.",
                },
              ].map((item, i) => (
                <FadeUp key={item.heading} delay={0.1 + i * 0.08}>
                  <div>
                    <div className="w-8 h-px bg-gold/50 mb-5" />
                    <h3 className="font-serif text-xl text-darkInk italic font-light mb-3">{item.heading}</h3>
                    <p className="text-mutedInk text-sm leading-relaxed font-light">{item.body}</p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── 7 · FEATURES MARQUEE — dark warm strip ──────────────────── */}
      <div className="bg-charcoal py-5 overflow-hidden">
        <div
          className="relative flex"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
        >
          <div className="animate-marquee-slow flex gap-16 whitespace-nowrap">
            {[
              "Shou Sugi Ban Exterior",
              "Canadian Cedar Interior",
              "Made in Cornwall",
              "14-Day Delivery",
              "Modular Design",
              "FSC Certified",
              "5-Year Warranty",
              "Fully Bespoke",
              "Shou Sugi Ban Exterior",
              "Canadian Cedar Interior",
              "Made in Cornwall",
              "14-Day Delivery",
              "Modular Design",
              "FSC Certified",
              "5-Year Warranty",
              "Fully Bespoke",
            ].map((item, i) => (
              <span
                key={i}
                className="text-offwhite/20 text-[11px] tracking-[0.3em] uppercase font-light"
              >
                {item}
                <span className="ml-16 text-gold/30">·</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── 8 · CTA — linen, editorial, bespoke feel ────────────────── */}
      <section className="bg-parchment px-6 md:px-16 py-36 md:py-48 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          <FadeUp>
            <SectionLabel>Configure yours</SectionLabel>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl text-darkInk italic font-light leading-[1.05] tracking-tight">
              Your perfect sauna
              <br />
              <span className="not-italic font-medium">starts here.</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-mutedInk text-lg mt-8 max-w-sm mx-auto leading-relaxed font-light">
              Design your layout. Choose your modules.
              Get a live price. No obligation.
            </p>
          </FadeUp>
          <FadeUp delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-14">
              <Link
                href="/configurator"
                className="group flex items-center gap-3 px-10 py-4 bg-darkInk text-linen text-[11px] tracking-[0.25em] uppercase font-medium hover:bg-timber transition-colors duration-400"
              >
                Open Configurator
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
              <Link
                href="/contact"
                className="text-mutedInk hover:text-darkInk text-[11px] tracking-[0.2em] uppercase transition-colors duration-300"
              >
                Speak to us instead
              </Link>
            </div>
            <p className="text-faintInk text-xs tracking-wider mt-10 font-light">
              Starting from £8,000 · Delivered in 14 days · Handcrafted in Perranporth, Cornwall
            </p>
          </FadeUp>
        </div>
      </section>

      <Footer />
    </main>
  );
}
