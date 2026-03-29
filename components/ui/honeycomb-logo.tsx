"use client";

interface LogoProps {
  size?: number;
  className?: string;
}

export function HoneycombLogo({ size = 44, className = "" }: LogoProps) {
  const hexPoints = (cx: number, cy: number, r: number) => {
    const ry = r * 0.866;

    return [
      [cx - r, cy],
      [cx - r / 2, cy - ry],
      [cx + r / 2, cy - ry],
      [cx + r, cy],
      [cx + r / 2, cy + ry],
      [cx - r / 2, cy + ry],
    ]
      .map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`)
      .join(" ");
  };

  const r = 12;
  const dx = r * 1.5;
  const dy = r * 0.866;
  const hexes = [
    { cx: 40, cy: 16 },
    { cx: 40 - dx, cy: 16 + dy },
    { cx: 40 + dx, cy: 16 + dy },
    { cx: 40, cy: 16 + dy * 2 },
  ];

  return (
    <svg
      width={size}
      height={Math.round(size * 0.62)}
      viewBox="0 0 80 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {hexes.map((hex, index) => (
        <polygon
          key={index}
          points={hexPoints(hex.cx, hex.cy, r)}
          stroke="currentColor"
          strokeWidth="3.5"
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
  const logoSize = size === "sm" ? 46 : 56;
  const nameSize = size === "sm" ? "text-[17px]" : "text-[21px]";
  const subSize = size === "sm" ? "text-[8px]" : "text-[9px]";

  const markColor = variant === "light" ? "text-gold" : "text-green";
  const nameColor = variant === "light" ? "text-offwhite" : "text-green";
  const subColor = variant === "light" ? "text-gold" : "text-gold";

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <HoneycombLogo size={logoSize} className={markColor} />

      <div className="flex flex-col leading-none">
        <span
          className={`font-serif font-bold lowercase tracking-[-0.055em] ${nameSize} ${nameColor}`}
        >
          honeycomb
        </span>
        <span
          className={`mt-1.5 font-sans font-light uppercase tracking-[0.35em] ${subSize} ${subColor}`}
        >
          SAUNAS
        </span>
      </div>
    </div>
  );
}
