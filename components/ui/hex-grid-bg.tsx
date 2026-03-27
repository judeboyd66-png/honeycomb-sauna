"use client";

// Decorative hexagonal grid background — used as a subtle overlay
export function HexGridBg({ opacity = 0.04 }: { opacity?: number }) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity }}
    >
      <defs>
        <pattern
          id="hex-pattern"
          x="0"
          y="0"
          width="60"
          height="52"
          patternUnits="userSpaceOnUse"
        >
          {/* Pointy-top hexagon row A */}
          <polygon
            points="30,1 59,17 59,35 30,51 1,35 1,17"
            fill="none"
            stroke="#C9A84C"
            strokeWidth="0.8"
          />
        </pattern>
        <pattern
          id="hex-pattern-offset"
          x="30"
          y="26"
          width="60"
          height="52"
          patternUnits="userSpaceOnUse"
        >
          <polygon
            points="30,1 59,17 59,35 30,51 1,35 1,17"
            fill="none"
            stroke="#C9A84C"
            strokeWidth="0.8"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hex-pattern)" />
      <rect width="100%" height="100%" fill="url(#hex-pattern-offset)" />
    </svg>
  );
}
