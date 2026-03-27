"use client";

// Adapted from glassmorphism-trust-hero (21st.dev)
// "Why Honeycomb" stats + features marquee
// Gold/dark Honeycomb brand — replaces blue/zinc design system

import { motion } from "framer-motion";
import {
  Hexagon,
  Truck,
  ShieldCheck,
  Flame,
  Droplets,
  TreePine,
  Layers,
  Hammer,
  Wind,
} from "lucide-react";

const STATS = [
  { value: "14", label: "Days to deliver", suffix: " days" },
  { value: "5", label: "Year warranty", suffix: " yr" },
  { value: "100%", label: "UK Handcrafted" },
  { value: "2–8", label: "Person capacity" },
];

const FEATURES = [
  { label: "Modular Design", icon: Layers },
  { label: "Black Timber Exterior", icon: TreePine },
  { label: "Cedar Interior", icon: Flame },
  { label: "Pre-fabricated", icon: Hammer },
  { label: "UK Made", icon: ShieldCheck },
  { label: "Outdoor Shower Add-on", icon: Droplets },
  { label: "Sauna Stones Included", icon: Wind },
  { label: "Bespoke Sizing", icon: Hexagon },
  { label: "14-Day Delivery", icon: Truck },
];

function StatCard({ value, label, suffix }: { value: string; label: string; suffix?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="flex flex-col items-center justify-center text-center"
    >
      <span className="text-3xl md:text-4xl font-bold text-offwhite tracking-tight">
        {value}
        {suffix && <span className="text-gold text-xl ml-0.5">{suffix}</span>}
      </span>
      <span className="text-[10px] uppercase tracking-[0.2em] text-offwhite/30 mt-1 font-medium">
        {label}
      </span>
    </motion.div>
  );
}

export default function WhyHoneycomb() {
  return (
    <section className="bg-background py-28 px-6 relative overflow-hidden">
      {/* Faint hex accent top-right */}
      <div className="absolute top-0 right-0 w-80 h-80 opacity-[0.03] pointer-events-none">
        <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="150,10 280,80 280,220 150,290 20,220 20,80" fill="none" stroke="#C9A84C" strokeWidth="60" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <p className="text-gold text-[10px] tracking-[0.4em] uppercase mb-4">
            Why Honeycomb
          </p>
          <h2 className="text-4xl md:text-6xl font-bold text-offwhite tracking-tight leading-tight max-w-xl">
            A different kind of sauna company.
          </h2>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* Left — Description + Stats */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-10">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-offwhite/50 text-lg leading-relaxed max-w-md"
            >
              We design and build modular prefabricated saunas entirely in the UK.
              Every unit is handcrafted, precision-fitted, and delivered ready to install.
              No compromises. No months of waiting.
            </motion.p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-8">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: i * 0.08 }}
                  viewport={{ once: true }}
                >
                  <StatCard {...s} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — Glassmorphism feature card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            viewport={{ once: true }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-sm border border-white/8 bg-surface/60 backdrop-blur-xl p-8 shadow-2xl">
              {/* Gold corner glow */}
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-gold/5 blur-3xl pointer-events-none" />

              {/* Active badge */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <div className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-60" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-gold" />
                  </div>
                  <span className="text-[10px] tracking-[0.3em] uppercase text-offwhite/40">
                    Available Now
                  </span>
                </div>
                <span className="text-[10px] tracking-[0.2em] uppercase text-gold/60 border border-gold/20 px-3 py-1">
                  UK-Made
                </span>
              </div>

              {/* Large stat */}
              <div className="mb-8">
                <div className="text-5xl font-bold text-offwhite tracking-tight mb-1">
                  £8,000
                </div>
                <div className="text-offwhite/30 text-sm tracking-wider">
                  Starting price — single sauna module
                </div>
              </div>

              {/* Progress bars */}
              <div className="space-y-4 mb-8">
                {[
                  { label: "Build Quality", pct: 98 },
                  { label: "On-time Delivery", pct: 94 },
                  { label: "Client Satisfaction", pct: 100 },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-offwhite/40 tracking-wider">{item.label}</span>
                      <span className="text-offwhite/60 font-medium">{item.pct}%</span>
                    </div>
                    <div className="h-px w-full bg-white/8 overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-gold to-gold/50"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.pct}%` }}
                        transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="h-px w-full bg-white/6 mb-6" />

              {/* Features grid */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Sauna", icon: Flame },
                  { label: "Shower", icon: Droplets },
                  { label: "Modular", icon: Layers },
                ].map(({ label, icon: Icon }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center gap-2 p-3 border border-white/6 hover:border-gold/30 transition-colors duration-300"
                  >
                    <Icon className="w-5 h-5 text-gold/60" />
                    <span className="text-[10px] tracking-[0.15em] uppercase text-offwhite/30">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features marquee */}
        <div className="mt-24 relative overflow-hidden">
          <div
            className="relative flex overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
            }}
          >
            <style>{`
              @keyframes marquee-left {
                from { transform: translateX(0); }
                to { transform: translateX(-50%); }
              }
              .animate-marquee-hc {
                animation: marquee-left 35s linear infinite;
              }
            `}</style>
            <div className="animate-marquee-hc flex gap-10 whitespace-nowrap py-4">
              {[...FEATURES, ...FEATURES, ...FEATURES].map((f, i) => {
                const Icon = f.icon;
                return (
                  <div
                    key={i}
                    className="flex items-center gap-3 opacity-25 hover:opacity-70 transition-opacity duration-300"
                  >
                    <Icon className="w-4 h-4 text-gold" />
                    <span className="text-offwhite text-sm tracking-[0.15em] uppercase font-medium">
                      {f.label}
                    </span>
                    <span className="text-gold/40 text-xs">—</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
