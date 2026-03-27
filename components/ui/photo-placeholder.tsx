"use client";

// Photo placeholder — shows a branded hex-pattern holding area
// Replace with your real photos: drop them in /public/images/ and swap for <img>

interface PhotoPlaceholderProps {
  label?: string;
  className?: string;
  variant?: "dark" | "light"; // dark = on dark sections, light = on linen sections
  children?: React.ReactNode;
}

export function PhotoPlaceholder({
  label,
  className = "",
  variant = "dark",
  children,
}: PhotoPlaceholderProps) {
  const isDark = variant === "dark";

  const bg = isDark
    ? "linear-gradient(160deg, #2a2118 0%, #18130e 100%)"
    : "linear-gradient(160deg, #e8dfc8 0%, #d9ccb0 100%)";

  const strokeColor = isDark ? "#C9A84C" : "#8B5E3C";
  const labelColor = isDark ? "rgba(201,168,76,0.25)" : "rgba(139,94,60,0.35)";
  const fileColor = isDark ? "rgba(245,240,232,0.15)" : "rgba(26,18,8,0.2)";

  return (
    <div
      className={`relative overflow-hidden flex items-center justify-center ${className}`}
      style={{ background: bg }}
    >
      {/* Subtle wood-grain line texture */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            85deg,
            transparent,
            transparent 8px,
            ${isDark ? "rgba(201,168,76,1)" : "rgba(139,94,60,1)"} 8px,
            ${isDark ? "rgba(201,168,76,1)" : "rgba(139,94,60,1)"} 9px
          )`,
        }}
        aria-hidden
      />

      {/* Hex watermark */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.05]"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id={`hex-ph-${label}`} x="0" y="0" width="80" height="69" patternUnits="userSpaceOnUse">
            <polygon points="40,2 78,23 78,66 40,67 2,46 2,23"
              fill="none" stroke={strokeColor} strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#hex-ph-${label})`} />
      </svg>

      {/* Label */}
      {label && (
        <div className="relative z-10 text-center px-4 select-none">
          <p className="text-[10px] tracking-[0.35em] uppercase mb-1" style={{ color: labelColor }}>
            Add photo
          </p>
          <p className="text-xs tracking-wider font-light" style={{ color: fileColor }}>
            {label}
          </p>
        </div>
      )}

      {children}
    </div>
  );
}
