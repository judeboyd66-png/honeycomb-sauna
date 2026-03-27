"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HexGridBg } from "./hex-grid-bg";

export default function CTASection() {
  return (
    <section className="relative bg-background py-40 px-6 overflow-hidden">
      {/* Hex grid background */}
      <HexGridBg opacity={0.05} />

      {/* Gold radial glow — centre */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 50% 50%, rgba(201,168,76,0.06) 0%, transparent 70%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 mb-10 text-gold/50 text-[10px] tracking-[0.4em] uppercase"
        >
          <span className="h-px w-8 bg-gold/40 inline-block" />
          Configure Yours
          <span className="h-px w-8 bg-gold/40 inline-block" />
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-offwhite tracking-tight leading-none mb-8"
        >
          Your perfect
          <br />
          <span className="text-gold">sauna</span> starts here.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-offwhite/35 text-base md:text-lg max-w-sm mx-auto mb-16 leading-relaxed"
        >
          Design your layout. Choose your modules.
          Get a live price. No obligation.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <Link
            href="/configurator"
            className="group flex items-center gap-3 px-10 py-5 bg-gold text-background text-xs tracking-[0.25em] uppercase font-bold hover:bg-offwhite transition-all duration-300"
          >
            Open Configurator
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/contact"
            className="text-offwhite/35 hover:text-offwhite/70 text-xs tracking-[0.2em] uppercase transition-colors duration-300"
          >
            Speak to us instead →
          </Link>
        </motion.div>

        {/* Price hint */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-12 text-offwhite/15 text-xs tracking-wider"
        >
          Starting from £8,000 · Delivered in 14 days · Made in the UK
        </motion.p>
      </div>
    </section>
  );
}
