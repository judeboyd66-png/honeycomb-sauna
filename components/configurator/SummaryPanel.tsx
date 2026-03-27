"use client";

import { useConfiguratorStore, MODULE_DEFINITIONS } from "@/store/configuratorStore";

export default function SummaryPanel() {
  const { placedModules, totalPrice, removeModule } = useConfiguratorStore();

  return (
    <aside className="w-72 flex-shrink-0 border-l border-white/[0.06] bg-[#0d0d0c] flex flex-col">
      {/* Module list */}
      <div className="flex-1 overflow-y-auto p-6">
        <p className="text-[9px] tracking-[0.4em] uppercase text-offwhite/20 mb-6">
          Your Build
        </p>

        {placedModules.length === 0 ? (
          <p className="text-offwhite/15 text-xs text-center mt-16 font-light italic font-serif">
            Click any + to begin placing your sauna
          </p>
        ) : (
          <ul>
            {placedModules.map((mod) => {
              const def = MODULE_DEFINITIONS[mod.type];
              return (
                <li
                  key={mod.id}
                  className="flex items-start justify-between py-3 border-b border-white/[0.05]"
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[10px] tracking-[0.15em] uppercase text-offwhite/60">
                      {def.label}
                    </span>
                    <span className="font-serif text-sm text-offwhite/40 font-light">
                      {"£" + def.price.toLocaleString("en-GB")}
                    </span>
                  </div>
                  <button
                    onClick={() => removeModule(mod.id)}
                    className="text-offwhite/15 hover:text-offwhite/50 transition-colors text-sm leading-none mt-0.5"
                    aria-label={`Remove ${def.label}`}
                  >
                    ×
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="p-6 border-t border-white/[0.06] flex-shrink-0">
        <div className="flex justify-between items-baseline mb-6">
          <span className="text-[9px] tracking-[0.35em] uppercase text-offwhite/25">
            Total
          </span>
          <span className="font-serif text-2xl text-offwhite font-light">
            {"£" + totalPrice.toLocaleString("en-GB")}
          </span>
        </div>

        <p className="text-[9px] text-offwhite/15 tracking-wider mb-6 font-light">
          Delivered in 14 days · Made in Cornwall
        </p>

        <button
          disabled={placedModules.length === 0}
          className="w-full py-3.5 bg-gold/90 hover:bg-gold text-darkInk text-[10px] tracking-[0.3em] uppercase font-medium transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Get Quote
        </button>

        <p className="text-[8px] text-offwhite/10 tracking-wider text-center mt-3 font-light">
          Right-click any module to remove
        </p>
      </div>
    </aside>
  );
}
