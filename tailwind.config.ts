import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // === OFFICIAL BRAND COLOURS (Honeycomb Saunas Brand Guidelines 2024) ===
        cream:      "#F9F1E8",   // Official brand cream — main background
        green:      "#164830",   // Official brand green — dark sections, nav
        gold:       "#AA8D4B",   // Official brand gold — accents, logo
        charcoal:   "#303538",   // Official brand charcoal — text, CTA buttons

        // Tonal cream scale (derived from brand cream)
        linen:      "#F9F1E8",   // alias for cream — main background
        parchment:  "#EEE5D3",   // slightly deeper cream panels
        sand:       "#E5DBC8",   // deeper cream / footer bg

        // Tonal green scale
        forestDark: "#164830",   // alias for green — dark hero sections
        forestMid:  "#1E5C3A",   // slightly lighter green for hover states

        // Warm timber tones (used in 3D model UI, accents)
        cedar:      "#C4956A",   // warm cedar
        timber:     "#6B4226",   // rich dark timber

        // Text colours
        darkInk:    "#303538",   // primary text (= charcoal)
        mutedInk:   "#5C5248",   // secondary / body text
        faintInk:   "#8A7C6E",   // labels, captions

        // Light text on dark backgrounds
        offwhite:   "#F9F1E8",   // = cream, used for text on dark sections

        // Dark model colours
        warmBlack:  "#181410",
        background: "#181410",
        surface:    "#221E18",
      },
      fontFamily: {
        sans:  ["var(--font-dm-sans)",      "DM Sans",         "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)",     "Playfair Display", "Georgia",  "serif"],
      },
      animation: {
        "ping-slow": "ping 2s cubic-bezier(0,0,0.2,1) infinite",
        "marquee-slow": "marquee 40s linear infinite",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
