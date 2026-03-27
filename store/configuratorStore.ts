import { create } from "zustand";

export type ModuleType =
  | "sauna"
  | "shower"
  | "changing"
  | "storage"
  | "relaxation";

export interface ModuleDefinition {
  type: ModuleType;
  label: string;
  price: number;
  description: string;
}

export const MODULE_DEFINITIONS: Record<ModuleType, ModuleDefinition> = {
  sauna: {
    type: "sauna",
    label: "Sauna",
    price: 8000,
    description: "The core heat room — your sauna starts here.",
  },
  shower: {
    type: "shower",
    label: "Shower Room",
    price: 5000,
    description: "Cold plunge or hot rinse — the perfect contrast.",
  },
  changing: {
    type: "changing",
    label: "Changing Room",
    price: 5000,
    description: "Private space to change and prepare.",
  },
  storage: {
    type: "storage",
    label: "Storage Room",
    price: 5000,
    description: "Keep towels, wood, and accessories close.",
  },
  relaxation: {
    type: "relaxation",
    label: "Relaxation Room",
    price: 5000,
    description: "Unwind between sessions in total calm.",
  },
};

// Axial hex coordinates (q, r)
export interface HexCoord {
  q: number;
  r: number;
}

export interface PlacedModule {
  id: string;
  coord: HexCoord;
  type: ModuleType;
}

// ── New configurator types ──────────────────────────────────────────────────

export type ExteriorFinish = "black" | "larch" | "dark";
export type InteriorWood = "cedar" | "spruce" | "ash";
export type SaunaSize = "compact" | "standard" | "extended";
export type ExtraType = "shower" | "changing" | "storage" | "relaxation";

export const EXTERIOR_OPTIONS = {
  black: { label: "Shou Sugi Ban", sublabel: "Charred black timber", color: "#1c1a14", price: 0 },
  larch: { label: "Natural Cedar", sublabel: "Warm amber grain",     color: "#9B7248", price: 0 },
  dark:  { label: "Dark Timber",   sublabel: "Rich dark brown wood", color: "#3A2010", price: 500 },
} as const;

export const INTERIOR_OPTIONS = {
  cedar:  { label: "Canadian Cedar",  sublabel: "Warm amber grain",  color: "#C4956A", price: 0 },
  spruce: { label: "Siberian Spruce", sublabel: "Pale cream timber", color: "#D4C5A0", price: 500 },
  ash:    { label: "Thermory Ash",    sublabel: "Cool grey-brown",   color: "#A09070", price: 500 },
} as const;

export const SIZE_OPTIONS = {
  compact:  { label: "Compact",  sublabel: "2–3 people · 1.8m × 1.8m", price: 8000 },
  standard: { label: "Standard", sublabel: "4–6 people · 2.4m × 2.4m", price: 10000 },
  extended: { label: "Extended", sublabel: "6–8 people · 3.0m × 2.4m", price: 13000 },
} as const;

export const EXTRA_OPTIONS = {
  shower:     { label: "Shower Room",     price: 5000 },
  changing:   { label: "Changing Room",   price: 5000 },
  storage:    { label: "Storage Room",    price: 5000 },
  relaxation: { label: "Relaxation Room", price: 5000 },
} as const;

// ── Slot system — 5 available positions around the main sauna hex ────────────
// Slot 1 (front/door face, angle 90°) is reserved for the entrance.
// Remaining 5 slots at angles 30°, 150°, 210°, 270°, 330°.
// HEX_R = 2.0 → inradius = √3 → spacing between centres = 2√3 ≈ 3.464

const S = 2 * 2.0 * (Math.sqrt(3) / 2); // ≈ 3.464

export const SLOT_POSITIONS: Record<number, [number, number, number]> = {
  0: [ S * Math.cos(Math.PI / 6),      0,  S * Math.sin(Math.PI / 6)],      // 30°  right-front
  1: [ S * Math.cos(5 * Math.PI / 6),  0,  S * Math.sin(5 * Math.PI / 6)],  // 150° left-front
  2: [ S * Math.cos(7 * Math.PI / 6),  0,  S * Math.sin(7 * Math.PI / 6)],  // 210° left-back
  3: [0,                               0, -S],                                // 270° back
  4: [ S * Math.cos(11 * Math.PI / 6), 0,  S * Math.sin(11 * Math.PI / 6)], // 330° right-back
};

export const SLOT_LABELS: Record<number, string> = {
  0: "Right Front", 1: "Left Front", 2: "Left Back", 3: "Back", 4: "Right Back",
};

function computePrice(s: {
  exteriorFinish: ExteriorFinish;
  interiorWood: InteriorWood;
  saunaSize: SaunaSize;
  placedSlots: Record<number, ExtraType>;
}): number {
  return (
    SIZE_OPTIONS[s.saunaSize].price +
    EXTERIOR_OPTIONS[s.exteriorFinish].price +
    INTERIOR_OPTIONS[s.interiorWood].price +
    Object.values(s.placedSlots).reduce((acc, e) => acc + EXTRA_OPTIONS[e].price, 0)
  );
}

export function getAvailableSlots(placedSlots: Record<number, ExtraType>): number[] {
  return Object.keys(SLOT_POSITIONS).map(Number).filter(i => !(i in placedSlots));
}

// ── Hex grid helpers ────────────────────────────────────────────────────────

function hexKey(coord: HexCoord) {
  return `${coord.q},${coord.r}`;
}

function getNeighbours(coord: HexCoord): HexCoord[] {
  const directions = [
    { q: 1, r: 0 },
    { q: 1, r: -1 },
    { q: 0, r: -1 },
    { q: -1, r: 0 },
    { q: -1, r: 1 },
    { q: 0, r: 1 },
  ];
  return directions.map((d) => ({ q: coord.q + d.q, r: coord.r + d.r }));
}

export function getGhostCoords(placedModules: PlacedModule[]): HexCoord[] {
  if (placedModules.length === 0) return [{ q: 0, r: 0 }];

  const occupiedKeys = new Set(placedModules.map((m) => hexKey(m.coord)));
  const ghostKeys = new Set<string>();
  const ghosts: HexCoord[] = [];

  for (const module of placedModules) {
    for (const neighbour of getNeighbours(module.coord)) {
      const key = hexKey(neighbour);
      if (!occupiedKeys.has(key) && !ghostKeys.has(key)) {
        ghostKeys.add(key);
        ghosts.push(neighbour);
      }
    }
  }

  return ghosts;
}

// ── Store interface ─────────────────────────────────────────────────────────

interface ConfiguratorState {
  // Hex grid state (legacy)
  placedModules: PlacedModule[];
  selectedCoord: HexCoord | null;

  // Tesla configurator state
  exteriorFinish: ExteriorFinish;
  interiorWood: InteriorWood;
  saunaSize: SaunaSize;

  // Slot-based placement
  placedSlots: Record<number, ExtraType>;  // slotIndex → extraType
  pendingExtra: ExtraType | null;          // extra waiting to be placed in a slot

  totalPrice: number;

  // Hex grid actions (legacy)
  placeModule: (coord: HexCoord, type: ModuleType) => void;
  removeModule: (id: string) => void;
  selectCoord: (coord: HexCoord | null) => void;

  // Tesla configurator actions
  setExteriorFinish: (f: ExteriorFinish) => void;
  setInteriorWood: (w: InteriorWood) => void;
  setSaunaSize: (s: SaunaSize) => void;

  // Slot placement actions
  setPendingExtra: (e: ExtraType | null) => void;
  placeExtraAtSlot: (slotIndex: number) => void;
  removeExtraAtSlot: (slotIndex: number) => void;

  reset: () => void;
}

export const useConfiguratorStore = create<ConfiguratorState>((set, get) => ({
  // Hex grid initial state (legacy)
  placedModules: [],
  selectedCoord: null,

  // Tesla configurator initial state
  exteriorFinish: "black",
  interiorWood: "cedar",
  saunaSize: "standard",

  // Slot placement initial state
  placedSlots: {},
  pendingExtra: null,

  totalPrice: SIZE_OPTIONS.standard.price,

  // Hex grid actions (legacy)
  placeModule: (coord, type) => {
    const { placedModules } = get();
    const isFirst = placedModules.length === 0;
    if (isFirst && type !== "sauna") return;
    const id = `${type}-${Date.now()}`;
    const definition = MODULE_DEFINITIONS[type];
    const newModule: PlacedModule = { id, coord, type };
    set((state) => ({
      placedModules: [...state.placedModules, newModule],
      totalPrice: state.totalPrice + definition.price,
      selectedCoord: null,
    }));
  },

  removeModule: (id) => {
    const { placedModules } = get();
    const module = placedModules.find((m) => m.id === id);
    if (!module) return;
    const definition = MODULE_DEFINITIONS[module.type];
    set((state) => ({
      placedModules: state.placedModules.filter((m) => m.id !== id),
      totalPrice: state.totalPrice - definition.price,
    }));
  },

  selectCoord: (coord) => set({ selectedCoord: coord }),

  // Tesla configurator actions
  setExteriorFinish: (f) =>
    set((s) => ({
      exteriorFinish: f,
      totalPrice: computePrice({ ...s, exteriorFinish: f }),
    })),

  setInteriorWood: (w) =>
    set((s) => ({
      interiorWood: w,
      totalPrice: computePrice({ ...s, interiorWood: w }),
    })),

  setSaunaSize: (sz) =>
    set((s) => ({
      saunaSize: sz,
      totalPrice: computePrice({ ...s, saunaSize: sz }),
    })),

  // Slot placement actions
  setPendingExtra: (e) => set({ pendingExtra: e }),

  placeExtraAtSlot: (slotIndex) => {
    const { pendingExtra, placedSlots } = get();
    if (pendingExtra === null) return;
    if (slotIndex in placedSlots) return; // slot already taken
    set((s) => {
      const newSlots = { ...s.placedSlots, [slotIndex]: pendingExtra };
      return {
        placedSlots: newSlots,
        pendingExtra: null,
        totalPrice: computePrice({ ...s, placedSlots: newSlots }),
      };
    });
  },

  removeExtraAtSlot: (slotIndex) => {
    set((s) => {
      const newSlots = { ...s.placedSlots };
      delete newSlots[slotIndex];
      return {
        placedSlots: newSlots,
        totalPrice: computePrice({ ...s, placedSlots: newSlots }),
      };
    });
  },

  reset: () =>
    set({
      placedModules: [],
      selectedCoord: null,
      exteriorFinish: "black" as ExteriorFinish,
      interiorWood: "cedar",
      saunaSize: "standard",
      placedSlots: {},
      pendingExtra: null,
      totalPrice: SIZE_OPTIONS.standard.price,
    }),
}));
