"use client";

// Adapted from scroll-expansion-hero (21st.dev)
// Sauna photo expands as user scrolls — black timber exterior reveal
// Honeycomb gold colour palette replaces blue tones

import { useEffect, useRef, useState, ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface ScrollRevealProps {
  imageSrc: string;
  bgImageSrc: string;
  titleLine1: string;
  titleLine2: string;
  scrollLabel?: string;
  children?: ReactNode;
}

export default function ScrollRevealSection({
  imageSrc,
  bgImageSrc,
  titleLine1,
  titleLine2,
  scrollLabel = "Scroll to reveal",
  children,
}: ScrollRevealProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [touchStartY, setTouchStartY] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (expanded && e.deltaY < 0 && window.scrollY <= 5) {
        setExpanded(false);
        e.preventDefault();
      } else if (!expanded) {
        e.preventDefault();
        const delta = e.deltaY * 0.001;
        const next = Math.min(Math.max(scrollProgress + delta, 0), 1);
        setScrollProgress(next);
        if (next >= 1) { setExpanded(true); setShowContent(true); }
        else if (next < 0.75) setShowContent(false);
      }
    };

    const handleTouchStart = (e: TouchEvent) => setTouchStartY(e.touches[0].clientY);

    const handleTouchMove = (e: TouchEvent) => {
      if (!touchStartY) return;
      const dy = touchStartY - e.touches[0].clientY;
      if (expanded && dy < -20 && window.scrollY <= 5) {
        setExpanded(false);
        e.preventDefault();
      } else if (!expanded) {
        e.preventDefault();
        const factor = dy < 0 ? 0.008 : 0.006;
        const next = Math.min(Math.max(scrollProgress + dy * factor, 0), 1);
        setScrollProgress(next);
        if (next >= 1) { setExpanded(true); setShowContent(true); }
        else if (next < 0.75) setShowContent(false);
        setTouchStartY(e.touches[0].clientY);
      }
    };

    const handleTouchEnd = () => setTouchStartY(0);
    const handleScroll = () => { if (!expanded) window.scrollTo(0, 0); };

    window.addEventListener("wheel", handleWheel as EventListener, { passive: false });
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("touchstart", handleTouchStart as EventListener, { passive: false });
    window.addEventListener("touchmove", handleTouchMove as EventListener, { passive: false });
    window.addEventListener("touchend", handleTouchEnd);

    return () => {
      window.removeEventListener("wheel", handleWheel as EventListener);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("touchstart", handleTouchStart as EventListener);
      window.removeEventListener("touchmove", handleTouchMove as EventListener);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [scrollProgress, expanded, touchStartY]);

  const imgW = 320 + scrollProgress * (isMobile ? 580 : 1100);
  const imgH = 420 + scrollProgress * (isMobile ? 180 : 360);
  const textShift = scrollProgress * (isMobile ? 160 : 130);

  return (
    <div ref={sectionRef} className="overflow-x-hidden bg-background">
      <section className="relative flex flex-col items-center justify-start min-h-[100dvh]">
        <div className="relative w-full flex flex-col items-center min-h-[100dvh]">

          {/* Background image — fades as scroll progresses */}
          <motion.div
            className="absolute inset-0 z-0 h-full"
            animate={{ opacity: 1 - scrollProgress * 1.2 }}
            transition={{ duration: 0.1 }}
          >
            <Image
              src={bgImageSrc}
              alt="Background sauna"
              width={1920}
              height={1080}
              className="w-screen h-screen object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-background/60" />
          </motion.div>

          <div className="container mx-auto flex flex-col items-center justify-start relative z-10">
            <div className="flex flex-col items-center justify-center w-full h-[100dvh] relative">

              {/* Expanding sauna image */}
              <div
                className="absolute z-0 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                style={{
                  width: `${imgW}px`,
                  height: `${imgH}px`,
                  maxWidth: "95vw",
                  maxHeight: "85vh",
                  boxShadow: `0 0 ${60 + scrollProgress * 40}px rgba(0,0,0,0.5)`,
                }}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={imageSrc}
                    alt="Honeycomb Sauna exterior"
                    width={1280}
                    height={800}
                    className="w-full h-full object-cover"
                    style={{ borderRadius: `${2 - scrollProgress * 2}px` }}
                  />
                  {/* Gold border reveal */}
                  <div
                    className="absolute inset-0 border border-gold/30 pointer-events-none"
                    style={{ opacity: scrollProgress * 0.8 }}
                  />
                  <motion.div
                    className="absolute inset-0 bg-background/70"
                    animate={{ opacity: 0.7 - scrollProgress * 0.65 }}
                    transition={{ duration: 0.15 }}
                  />
                </div>

                {/* Below-image labels that drift apart */}
                <div className="flex flex-col items-center text-center relative z-10 mt-5">
                  <p
                    className="text-offwhite/30 text-xs tracking-[0.3em] uppercase transition-none"
                    style={{ transform: `translateX(-${textShift}vw)` }}
                  >
                    Black Timber Exterior
                  </p>
                  <p
                    className="text-gold/60 text-xs tracking-[0.3em] uppercase mt-1 transition-none"
                    style={{ transform: `translateX(${textShift}vw)` }}
                  >
                    {scrollLabel}
                  </p>
                </div>
              </div>

              {/* Split headline that drifts as image expands */}
              <div className="flex flex-col items-center justify-center text-center gap-2 w-full relative z-10 mix-blend-difference">
                <h2
                  className="text-4xl md:text-6xl lg:text-7xl font-bold text-offwhite tracking-tight uppercase transition-none"
                  style={{ transform: `translateX(-${textShift}vw)` }}
                >
                  {titleLine1}
                </h2>
                <h2
                  className="text-4xl md:text-6xl lg:text-7xl font-bold text-offwhite tracking-tight uppercase transition-none"
                  style={{ transform: `translateX(${textShift}vw)` }}
                >
                  {titleLine2}
                </h2>
              </div>
            </div>

            {/* Content after full expansion */}
            <motion.div
              className="w-full px-6 py-16 md:px-16 md:py-24"
              initial={{ opacity: 0 }}
              animate={{ opacity: showContent ? 1 : 0 }}
              transition={{ duration: 0.8 }}
            >
              {children}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
