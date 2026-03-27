"use client";

// Horizontal scroll gallery — pinned sticky section
// Vertical scroll drives horizontal photo reveal
// 4 slides: exterior, interior, detail, garden — with Cornwall captions

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PhotoPlaceholder } from "./photo-placeholder";

const slides = [
  {
    num: "01",
    label: "The exterior",
    caption: "Shou Sugi Ban charred timber\nagainst a Cornish sky",
    photo: "sauna-exterior.jpg",
  },
  {
    num: "02",
    label: "The interior",
    caption: "Canadian Western Red Cedar —\nhand-finished in Perranporth",
    photo: "sauna-interior-1.jpg",
  },
  {
    num: "03",
    label: "The craft",
    caption: "Every joint, every panel —\nbuilt by hand in Cornwall",
    photo: "sauna-detail.jpg",
  },
  {
    num: "04",
    label: "In the garden",
    caption: "Designed for the British garden.\nBuilt for the Atlantic coast.",
    photo: "sauna-garden.jpg",
  },
];

export default function GalleryScroll() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Translate the strip left by 3 viewport-widths over the scroll distance
  const x = useTransform(scrollYProgress, [0, 1], ["0vw", "-300vw"]);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={containerRef}
      className="relative bg-charcoal"
      style={{ height: "500vh" }}
    >
      {/* Sticky viewport-height frame */}
      <div className="sticky top-0 h-screen overflow-hidden">

        {/* Top label */}
        <div className="absolute top-8 left-8 md:left-14 z-20 flex items-center gap-4">
          <p className="text-offwhite/20 text-[10px] tracking-[0.4em] uppercase font-sans">
            Perranporth, Cornwall
          </p>
          <div className="w-6 h-px bg-offwhite/10" />
          <p className="text-offwhite/10 text-[10px] tracking-[0.3em] uppercase font-sans">
            The collection
          </p>
        </div>

        {/* Scroll hint — right edge */}
        <div className="absolute right-8 md:right-12 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-3">
          <p
            className="text-offwhite/15 text-[8px] tracking-[0.3em] uppercase font-sans"
            style={{ writingMode: "vertical-rl" }}
          >
            Scroll to explore
          </p>
          <div className="w-px h-6 bg-offwhite/10" />
        </div>

        {/* Progress bar — bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-offwhite/5 z-20">
          <motion.div
            className="h-full bg-gold/40"
            style={{ width: progressWidth }}
          />
        </div>

        {/* Horizontal photo strip */}
        <motion.div
          className="flex h-full"
          style={{ x, willChange: "transform" }}
        >
          {slides.map((slide, i) => (
            <div
              key={slide.num}
              className="relative flex-shrink-0 w-screen h-full"
            >
              {/* Photo — full bleed */}
              <PhotoPlaceholder
                label={slide.photo}
                variant="dark"
                className="absolute inset-0 w-full h-full"
              />

              {/* Bottom gradient scrim */}
              <div
                className="absolute inset-x-0 bottom-0 h-2/5 z-10"
                style={{
                  background:
                    "linear-gradient(to top, rgba(10,7,3,0.80) 0%, rgba(10,7,3,0.30) 60%, transparent 100%)",
                }}
                aria-hidden
              />

              {/* Caption — bottom left */}
              <div className="absolute bottom-14 left-8 md:left-14 z-20">
                <p className="text-gold/40 text-[9px] tracking-[0.4em] uppercase font-sans mb-3">
                  {slide.num} — {String(slides.length).padStart(2, "0")}
                </p>
                <h3 className="font-serif text-3xl md:text-4xl text-offwhite italic font-light leading-tight mb-3">
                  {slide.label}
                </h3>
                <p className="text-offwhite/35 text-sm font-light whitespace-pre-line leading-relaxed font-sans">
                  {slide.caption}
                </p>
              </div>

              {/* Subtle slide number — far right */}
              <div
                className="absolute bottom-14 right-8 md:right-14 z-20 font-serif text-[80px] md:text-[120px] leading-none text-offwhite/[0.03] select-none"
                aria-hidden
              >
                {String(i + 1).padStart(2, "0")}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
