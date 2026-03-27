"use client";

// Adapted from modern-hero / SmoothScrollHero (21st.dev)
// Parallax floating sauna images with a sticky clip-path reveal
// Honeycomb gold tones replace SpaceX aesthetic

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "framer-motion";

const SECTION_HEIGHT = 1400;

// TODO: Replace placeholder colours with your real photo paths
// e.g. src: "/images/sauna-exterior.jpg"
// Suggested shots: black timber exterior, cedar bench interior, garden view, detail
const SAUNA_IMAGES = [
  {
    src: "/images/sauna-exterior.jpg",
    alt: "Sauna exterior black timber",
    start: -180,
    end: 180,
    className: "w-1/3",
    placeholderBg: "#111",
  },
  {
    src: "/images/sauna-interior-1.jpg",
    alt: "Sauna cedar interior benches",
    start: 160,
    end: -220,
    className: "mx-auto w-2/3",
    placeholderBg: "#181410",
  },
  {
    src: "/images/sauna-garden.jpg",
    alt: "Garden sauna in landscape",
    start: -160,
    end: 160,
    className: "ml-auto w-1/3",
    placeholderBg: "#0e120e",
  },
  {
    src: "/images/sauna-interior-2.jpg",
    alt: "Sauna timber detail",
    start: 0,
    end: -420,
    className: "ml-20 w-5/12",
    placeholderBg: "#120f0a",
  },
];

// Hero sticky image with scroll-driven clip-path reveal
// TODO: src="/images/sauna-exterior.jpg" once photos are added
function StickyImage() {
  const { scrollY } = useScroll();

  const clip1 = useTransform(scrollY, [0, 1500], [22, 0]);
  const clip2 = useTransform(scrollY, [0, 1500], [78, 100]);
  const clipPath = useMotionTemplate`polygon(${clip1}% ${clip1}%, ${clip2}% ${clip1}%, ${clip2}% ${clip2}%, ${clip1}% ${clip2}%)`;
  const backgroundSize = useTransform(
    scrollY,
    [0, SECTION_HEIGHT + 500],
    ["175%", "100%"]
  );
  const opacity = useTransform(
    scrollY,
    [SECTION_HEIGHT, SECTION_HEIGHT + 500],
    [1, 0]
  );

  return (
    <motion.div
      className="sticky top-0 h-screen w-full"
      style={{
        clipPath,
        backgroundSize,
        opacity,
        // Replace with: backgroundImage: "url(/images/sauna-exterior.jpg)"
        background: "linear-gradient(160deg, #1c1812 0%, #0a0a0a 60%, #121008 100%)",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Hex grid overlay on sticky bg */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="hex-sticky" x="0" y="0" width="60" height="52" patternUnits="userSpaceOnUse">
            <polygon points="30,1 59,17 59,35 30,51 1,35 1,17" fill="none" stroke="#C9A84C" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hex-sticky)" />
      </svg>
    </motion.div>
  );
}

// Individual parallax image — shows placeholder until real photo is added
function ParallaxImg({
  src: _src, // eslint-disable-line @typescript-eslint/no-unused-vars
  alt,
  start,
  end,
  className,
  placeholderBg,
}: {
  src: string;
  alt: string;
  start: number;
  end: number;
  className?: string;
  placeholderBg?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`${start}px end`, `end ${end * -1}px`],
  });

  const opacity = useTransform(scrollYProgress, [0.75, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0.75, 1], [1, 0.88]);
  const y = useTransform(scrollYProgress, [0, 1], [start, end]);
  const transform = useMotionTemplate`translateY(${y}px) scale(${scale})`;

  return (
    <motion.div
      ref={ref}
      className={`rounded-sm overflow-hidden relative ${className}`}
      style={{ transform, opacity, aspectRatio: "4/3", background: placeholderBg || "#111" }}
    >
      {/* Placeholder hex pattern — remove once real image added */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.05]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={`hex-p-${alt}`} x="0" y="0" width="50" height="43" patternUnits="userSpaceOnUse">
            <polygon points="25,1 49,14 49,30 25,42 1,30 1,14" fill="none" stroke="#C9A84C" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#hex-p-${alt})`} />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <p className="text-offwhite/20 text-[9px] tracking-[0.3em] uppercase">{alt}</p>
      </div>
      {/* Once your photo is ready, replace this div with:
          <img src={src} alt={alt} className="w-full h-full object-cover" /> */}
    </motion.div>
  );
}

export default function ParallaxGallery() {
  return (
    <div className="bg-background">
      {/* Section label */}
      <div className="flex items-center justify-center gap-6 py-20 px-6">
        <div className="h-px flex-1 max-w-xs bg-gradient-to-r from-transparent to-gold/30" />
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-offwhite/40 text-[10px] tracking-[0.4em] uppercase"
        >
          Precision · Craft · Space
        </motion.p>
        <div className="h-px flex-1 max-w-xs bg-gradient-to-l from-transparent to-gold/30" />
      </div>

      {/* Sticky reveal + parallax layout */}
      <div
        style={{ height: `calc(${SECTION_HEIGHT}px + 100vh)` }}
        className="relative w-full"
      >
        <StickyImage />

        {/* Parallax images floating over */}
        <div className="mx-auto max-w-5xl px-4 pt-[160px] space-y-16">
          {SAUNA_IMAGES.map((img) => (
            <ParallaxImg key={img.alt} {...img} />
          ))}
        </div>

        {/* Bottom gradient fade to background */}
        <div className="absolute bottom-0 left-0 right-0 h-80 bg-gradient-to-b from-background/0 to-background pointer-events-none" />
      </div>
    </div>
  );
}
