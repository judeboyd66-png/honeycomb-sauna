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
        // Light / warm — dominant palette
        linen: "#F2EAD3",          // warm cream — main background
        parchment: "#EDE4CF",      // slightly deeper cream
        sand: "#E8DFC8",           // mid warm tone
        cedar: "#C4956A",          // warm cedar accent
        timber: "#8B5E3C",         // rich timber brown

        // Dark — used for hero + dark accent sections
        warmBlack: "#18130e",      // warm dark (not cold black)
        charcoal: "#2A2118",       // warm charcoal — dark cards/sections
        forestDark: "#141a12",     // deep forest green-black

        // Brand
        gold: "#C9A84C",           // gold — very sparingly
        offwhite: "#F5F0E8",       // light text on dark sections

        // Text on light backgrounds
        darkInk: "#1a1208",        // primary dark text
        mutedInk: "#6B5C45",       // secondary / body text
        faintInk: "#A8936E",       // very muted labels

        // Keep for legacy compatibility
        background: "#18130e",
        surface: "#221d17",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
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
