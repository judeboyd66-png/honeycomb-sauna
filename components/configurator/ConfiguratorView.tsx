"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { HoneycombWordmark } from "@/components/ui/honeycomb-logo";
import {
  useConfiguratorStore,
  EXTERIOR_OPTIONS,
  INTERIOR_OPTIONS,
  SIZE_OPTIONS,
  EXTRA_OPTIONS,
  SLOT_LABELS,
  getAvailableSlots,
  type ExteriorFinish,
  type InteriorWood,
  type SaunaSize,
  type ExtraType,
} from "@/store/configuratorStore";

const SaunaModel3D = dynamic(() => import("./SaunaModel3D"), { ssr: false });

const SIZES     = Object.entries(SIZE_OPTIONS)     as [SaunaSize,      (typeof SIZE_OPTIONS)[SaunaSize]][];
const EXTERIORS = Object.entries(EXTERIOR_OPTIONS) as [ExteriorFinish, (typeof EXTERIOR_OPTIONS)[ExteriorFinish]][];
const INTERIORS = Object.entries(INTERIOR_OPTIONS) as [InteriorWood,   (typeof INTERIOR_OPTIONS)[InteriorWood]][];
const EXTRAS    = Object.entries(EXTRA_OPTIONS)    as [ExtraType,      (typeof EXTRA_OPTIONS)[ExtraType]][];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[9px] tracking-[0.45em] uppercase text-darkInk/30 mb-3 font-sans">
      {children}
    </p>
  );
}

export default function ConfiguratorView() {
  const {
    totalPrice, exteriorFinish, interiorWood, saunaSize,
    placedSlots, pendingExtra,
    setExteriorFinish, setInteriorWood, setSaunaSize,
    setPendingExtra, removeExtraAtSlot, reset,
  } = useConfiguratorStore();

  const exteriorColor  = EXTERIOR_OPTIONS[exteriorFinish].color;
  const interiorColor  = INTERIOR_OPTIONS[interiorWood].color;
  const exteriorLabel  = EXTERIOR_OPTIONS[exteriorFinish].label;
  const interiorLabel  = INTERIOR_OPTIONS[interiorWood].label;
  const sizeLabel      = SIZE_OPTIONS[saunaSize].label;
  const availableSlots = getAvailableSlots(placedSlots);
  const placedEntries  = Object.entries(placedSlots) as [string, ExtraType][];

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-linen">

      {/* ── Top bar ─────────────────────────────────────────────────────── */}
      <header className="h-16 border-b border-darkInk/[0.08] flex items-center px-8 flex-shrink-0 bg-linen">
        <div className="flex-1">
          <Link href="/"><HoneycombWordmark size="sm" variant="dark" /></Link>
        </div>
        <div className="flex-1 flex justify-center">
          <span className="text-[10px] tracking-[0.45em] uppercase text-darkInk/35 font-sans">
            Configurator
          </span>
        </div>
        <div className="flex-1 flex items-center justify-end gap-5">
          <button onClick={reset}
            className="text-[9px] tracking-[0.35em] uppercase text-darkInk/30 hover:text-darkInk/60 transition-colors font-sans">
            Reset
          </button>
          <span className="font-serif text-xl text-darkInk font-light">
            £{totalPrice.toLocaleString("en-GB")}
          </span>
        </div>
      </header>

      {/* ── Main area ───────────────────────────────────────────────────── */}
      <div className="flex-1 flex overflow-hidden">

        {/* ── 3D canvas ───────────────────────────────────────────────── */}
        <div className="flex-1 relative">
          <SaunaModel3D exteriorColor={exteriorColor} interiorColor={interiorColor} />
          <div className="absolute left-7 top-7 max-w-xs bg-charcoal/82 backdrop-blur-md border border-offwhite/10 px-5 py-4 text-offwhite">
            <p className="text-[8px] tracking-[0.4em] uppercase text-gold/70 font-sans">
              Signature layout
            </p>
            <h2 className="mt-2 font-serif text-2xl font-light leading-tight">
              Honeycomb One
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-offwhite/60 font-light">
              A hexagonal sauna module with charred timber cladding, framed glazing
              and a warm cedar core inspired by the brand imagery.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[sizeLabel, exteriorLabel, interiorLabel].map((item) => (
                <span
                  key={item}
                  className="border border-offwhite/12 px-2.5 py-1 text-[8px] tracking-[0.24em] uppercase text-offwhite/65 font-sans"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          {pendingExtra ? (
            <div className="absolute bottom-0 left-0 right-0 px-8 pb-7 pointer-events-none">
              <div className="flex items-center justify-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse flex-shrink-0" />
                <p className="text-[9px] tracking-[0.3em] uppercase text-gold/80 font-sans">
                  Click a position to place {EXTRA_OPTIONS[pendingExtra].label}
                </p>
                <button className="pointer-events-auto text-[9px] tracking-[0.25em] uppercase text-offwhite/40 hover:text-offwhite/70 transition-colors ml-1 font-sans"
                  onClick={() => setPendingExtra(null)}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="absolute bottom-0 left-0 right-0 px-8 pb-5 pointer-events-none">
              <p className="text-[8px] tracking-[0.3em] uppercase text-offwhite/20 text-center font-sans">
                DRAG TO ROTATE · SCROLL TO ZOOM
              </p>
            </div>
          )}
        </div>

        {/* ── Right panel — linen/parchment home-page theme ───────────── */}
        <div className="w-[380px] flex-shrink-0 border-l border-darkInk/[0.07] bg-parchment flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto px-8 py-8 flex flex-col gap-8">

            {/* Header */}
            <div>
              <h2 className="font-serif text-3xl text-darkInk font-light italic leading-tight">
                Honeycomb One
              </h2>
              <p className="text-[10px] tracking-[0.35em] uppercase text-darkInk/40 mt-1 font-sans">
                Architectural garden sauna
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-darkInk/55 font-light">
                Configure the finish palette, interior timber and supporting rooms.
                The model now stays hexagonal while using a richer material and lighting treatment.
              </p>
              <div className="flex gap-8 mt-5 pb-6 border-b border-darkInk/[0.08]">
                {[
                  { value: "100°C", label: "Max Temp" },
                  { value: "14 days", label: "Lead Time" },
                  { value: "Cornwall", label: "Built In" },
                ].map(s => (
                  <div key={s.label}>
                    <p className="font-serif text-lg text-darkInk font-light">{s.value}</p>
                    <p className="text-[8px] tracking-[0.25em] uppercase text-darkInk/30 mt-0.5 font-sans">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Size ────────────────────────────────────────────────── */}
            <div>
              <SectionLabel>Size</SectionLabel>
              <div className="flex flex-col gap-1.5">
                {SIZES.map(([key, opt]) => {
                  const sel = saunaSize === key;
                  return (
                    <button key={key} onClick={() => setSaunaSize(key)}
                      className={[
                        "border px-4 py-3 text-left w-full transition-all",
                        sel ? "border-gold/60 bg-gold/[0.05]" : "border-darkInk/[0.10] hover:border-darkInk/25",
                      ].join(" ")}>
                      <div className="flex justify-between items-center">
                        <div>
                          <p className={["text-[11px] tracking-[0.12em] uppercase font-sans",
                            sel ? "text-darkInk" : "text-darkInk/55"].join(" ")}>
                            {opt.label}
                          </p>
                          <p className="text-[9px] text-darkInk/35 mt-0.5 font-sans">{opt.sublabel}</p>
                        </div>
                        <span className={["font-serif text-sm font-light",
                          sel ? "text-darkInk/80" : "text-darkInk/40"].join(" ")}>
                          £{opt.price.toLocaleString("en-GB")}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ── Exterior Finish ─────────────────────────────────────── */}
            <div>
              <SectionLabel>Exterior Finish</SectionLabel>
              <div className="flex gap-2">
                {EXTERIORS.map(([key, opt]) => {
                  const sel = exteriorFinish === key;
                  return (
                    <button key={key} onClick={() => setExteriorFinish(key)}
                      className={[
                        "flex-1 flex flex-col items-center gap-2 py-3 border transition-all",
                        sel ? "border-gold/50 bg-gold/[0.05]" : "border-darkInk/[0.09] hover:border-darkInk/25",
                      ].join(" ")}>
                      <div className="w-7 h-7 rounded-full border-2 transition-all"
                        style={{ background: opt.color, borderColor: sel ? "#C9A84C" : "rgba(0,0,0,0.12)" }} />
                      <div className="text-center">
                        <p className={["text-[8px] tracking-[0.12em] uppercase font-sans",
                          sel ? "text-darkInk/90" : "text-darkInk/45"].join(" ")}>{opt.label}</p>
                        <p className="text-[7px] text-darkInk/30 mt-0.5 font-sans">{opt.sublabel}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ── Interior Wood ───────────────────────────────────────── */}
            <div>
              <SectionLabel>Interior Wood</SectionLabel>
              <div className="flex gap-2">
                {INTERIORS.map(([key, opt]) => {
                  const sel = interiorWood === key;
                  return (
                    <button key={key} onClick={() => setInteriorWood(key)}
                      className={[
                        "flex-1 flex flex-col items-center gap-2 py-3 border transition-all",
                        sel ? "border-gold/50 bg-gold/[0.05]" : "border-darkInk/[0.09] hover:border-darkInk/25",
                      ].join(" ")}>
                      <div className="w-7 h-7 rounded-full border-2 transition-all"
                        style={{ background: opt.color, borderColor: sel ? "#C9A84C" : "rgba(0,0,0,0.12)" }} />
                      <div className="text-center">
                        <p className={["text-[8px] tracking-[0.12em] uppercase font-sans",
                          sel ? "text-darkInk/90" : "text-darkInk/45"].join(" ")}>{opt.label}</p>
                        <p className="text-[7px] text-darkInk/30 mt-0.5 font-sans">{opt.sublabel}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ── Add-ons ─────────────────────────────────────────────── */}
            <div>
              <SectionLabel>Add-ons</SectionLabel>

              {placedEntries.length > 0 && (
                <div className="mb-3 border border-darkInk/[0.08] divide-y divide-darkInk/[0.06]">
                  {placedEntries.map(([slotStr, extraType]) => {
                    const slotIndex = Number(slotStr);
                    return (
                      <div key={slotStr} className="flex items-center justify-between px-4 py-2.5">
                        <div>
                          <p className="text-[10px] tracking-[0.1em] uppercase text-darkInk/80 font-sans">
                            {EXTRA_OPTIONS[extraType].label}
                          </p>
                          <p className="text-[8px] text-darkInk/30 mt-0.5 font-sans">
                            {SLOT_LABELS[slotIndex]}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-[9px] text-darkInk/40 font-sans">
                            £{EXTRA_OPTIONS[extraType].price.toLocaleString("en-GB")}
                          </span>
                          <button onClick={() => removeExtraAtSlot(slotIndex)}
                            className="text-darkInk/25 hover:text-darkInk/60 transition-colors text-xs leading-none">
                            ✕
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {availableSlots.length > 0 ? (
                <div className="flex flex-col gap-1">
                  {EXTRAS.map(([key, opt]) => {
                    const isPending     = pendingExtra === key;
                    const alreadyPlaced = Object.values(placedSlots).includes(key);
                    return (
                      <button key={key}
                        disabled={alreadyPlaced && !isPending}
                        onClick={() => setPendingExtra(isPending ? null : key)}
                        className={[
                          "flex items-center justify-between px-4 py-3 border text-left w-full transition-all",
                          alreadyPlaced ? "opacity-30 cursor-not-allowed border-darkInk/[0.07]"
                            : isPending ? "border-gold/60 bg-gold/[0.07]"
                            : "border-darkInk/[0.09] hover:border-darkInk/25",
                        ].join(" ")}>
                        <span className={["text-[10px] tracking-[0.12em] uppercase font-sans",
                          isPending ? "text-darkInk" : "text-darkInk/55"].join(" ")}>
                          {opt.label}
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="text-[9px] text-darkInk/35 font-sans">
                            £{opt.price.toLocaleString("en-GB")}
                          </span>
                          {isPending ? (
                            <span className="text-[7px] tracking-[0.2em] uppercase text-gold border border-gold/40 px-1.5 py-0.5 font-sans">
                              selecting
                            </span>
                          ) : (
                            <span className="text-darkInk/25 text-sm leading-none">+</span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                  {pendingExtra && (
                    <p className="text-[8px] tracking-[0.2em] uppercase text-gold/60 mt-2 text-center font-sans">
                      ↑ Click a glowing position on the model
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-[9px] tracking-[0.2em] uppercase text-darkInk/25 font-sans">
                  All 5 positions filled
                </p>
              )}
            </div>
            <div className="h-2" />
          </div>

          {/* ── Sticky CTA ──────────────────────────────────────────────── */}
          <div className="flex-shrink-0 border-t border-darkInk/[0.08] bg-parchment px-8 py-5">
            <div className="flex items-baseline justify-between mb-4">
              <span className="text-[9px] tracking-[0.45em] uppercase text-darkInk/30 font-sans">Total</span>
              <span className="font-serif text-3xl text-darkInk font-light">
                £{totalPrice.toLocaleString("en-GB")}
              </span>
            </div>
            <button className="w-full py-4 bg-darkInk hover:bg-charcoal text-offwhite text-[10px] tracking-[0.35em] uppercase font-sans font-medium transition-colors duration-300">
              Request quote →
            </button>
            <p className="text-[8px] tracking-wider text-center mt-3 text-darkInk/20 font-sans font-light">
              Delivered in 14 days · Made in Perranporth, Cornwall
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
