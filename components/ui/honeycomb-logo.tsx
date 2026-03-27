"use client";

// Honeycomb logo — 4 hexagons in a true honeycomb cluster
// Matches the actual brand logo: chunky gold outlines, dark circle background

interface LogoProps {
  size?: number;
  className?: string;
}

export function HoneycombLogo({ size = 40, className = "" }: LogoProps) {
  // 4 flat-top hexagons in honeycomb arrangement
  // Hex circumradius = 16, centered in 100x100 viewBox
  // Hex points: (cx, cy-r), (cx+r√3/2, cy-r/2), (cx+r√3/2, cy+r/2),
  //             (cx, cy+r), (cx-r√3/2, cy+r/2), (cx-r√3/2, cy-r/2)
  const hexPoints = (cx: number, cy: number) => {
    const r = 16;
    const rx = r * 0.866; // r * √3/2
    return [
      [cx, cy - r],
      [cx + rx, cy - r / 2],
      [cx + rx, cy + r / 2],
      [cx, cy + r],
      [cx - rx, cy + r / 2],
      [cx - rx, cy - r / 2],
    ]
      .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
      .join(" ");
  };

  // 4 hex centers — honeycomb arrangement, cluster centered in 100x100
  const hexes = [
    { cx: 30, cy: 36 },   // top-left
    { cx: 57.8, cy: 36 }, // top-right
    { cx: 43.9, cy: 60 }, // bottom-left
    { cx: 71.7, cy: 60 }, // bottom-right
  ];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Dark circle background */}
      <circle cx="50" cy="50" r="48" fill="#232118" />
      {/* Subtle outer ring */}
      <circle cx="50" cy="50" r="47" fill="none" stroke="#1a1810" strokeWidth="2" />

      {/* 4 honeycomb hexagons */}
      {hexes.map((h, i) => (
        <polygon
          key={i}
          points={hexPoints(h.cx, h.cy)}
          fill="#1c1a10"
          stroke="#C9A84C"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

interface WordmarkProps {
  className?: string;
  variant?: "light" | "dark";
  size?: "sm" | "md";
}

export function HoneycombWordmark({
  className = "",
  variant = "light",
  size = "md",
}: WordmarkProps) {
  const logoSize = size === "sm" ? 28 : 36;
  const nameSize = size === "sm" ? "text-[11px]" : "text-[13px]";
  const subSize = size === "sm" ? "text-[8px]" : "text-[9px]";
  const nameColor = variant === "light" ? "text-offwhite" : "text-darkInk";
  const subColor = variant === "light" ? "text-gold" : "text-timber";

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <HoneycombLogo size={logoSize} />
      <div className="flex flex-col leading-none gap-0.5">
        <span className={`font-sans font-semibold tracking-[0.22em] uppercase ${nameSize} ${nameColor}`}>
          Honeycomb
        </span>
        <span className={`font-sans tracking-[0.45em] uppercase font-light ${subSize} ${subColor}`}>
          sauna
        </span>
      </div>
    </div>
  );
}
