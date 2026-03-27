"use client";

import { useRef, useState, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { useConfiguratorStore, SLOT_POSITIONS } from "@/store/configuratorStore";

const HEX_R = 2.0;
const HEX_H = 3.2;
const INRAD = HEX_R * Math.sqrt(3) / 2;
const TS    = Math.PI / 6;

// ── Wood texture configs per exterior finish ──────────────────────────────────

interface WoodCfg {
  base: string;       // main board colour
  dark: string;       // dark grain lines
  light: string;      // light grain highlight
  joint: string;      // board joint shadow
  roughness: number;
  clearcoat: number;
  boards: number;     // vertical boards across the texture
}

const WOOD_CFGS: Record<string, WoodCfg> = {
  // Shou Sugi Ban — charred black but GRAIN visible underneath (real charred timber look)
  "#1c1a14": {
    base: "#17130E",  dark: "#070504",  light: "#302820",
    joint: "#050402", roughness: 0.96, clearcoat: 0.0, boards: 5,
  },
  // Natural Cedar — warm amber honey, your interior photo benches
  "#9B7248": {
    base: "#A86825",  dark: "#6A3E10",  light: "#D08C42",
    joint: "#3C2008", roughness: 0.74, clearcoat: 0.14, boards: 6,
  },
  // Dark Timber — rich dark chocolate brown, your lamp photo timber
  "#3A2010": {
    base: "#2E1A0C",  dark: "#140C04",  light: "#4E2E18",
    joint: "#0E0804", roughness: 0.84, clearcoat: 0.06, boards: 5,
  },
};

// ── Procedural wood cladding texture ─────────────────────────────────────────
// Generates vertical boards with grain lines — runs client-side only

const texCache = new Map<string, THREE.CanvasTexture>();

function makeWoodTexture(cfg: WoodCfg): THREE.CanvasTexture {
  const cached = texCache.get(cfg.base);
  if (cached) return cached;

  const W = 1024, H = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  const hexToRgb = (h: string) => ({
    r: parseInt(h.slice(1,3),16),
    g: parseInt(h.slice(3,5),16),
    b: parseInt(h.slice(5,7),16),
  });
  const base = hexToRgb(cfg.base);
  const isBlack = cfg.roughness > 0.95;   // Shou Sugi Ban charred
  const isCedar = cfg.clearcoat > 0.05;   // Cedar or dark timber — show knots & grain

  // Seeded PRNG — consistent grain every render
  let seed = 137;
  const rand = () => { seed = (seed * 1664525 + 1013904223) & 0xffffffff; return (seed >>> 0) / 0xffffffff; };

  // ── Base fill ──────────────────────────────────────────────────────────────
  ctx.fillStyle = cfg.base;
  ctx.fillRect(0, 0, W, H);

  // Slight overall brightness gradient top→bottom (natural lighting on vertical boards)
  const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
  bgGrad.addColorStop(0, `rgba(255,255,255,${isBlack ? 0.02 : 0.04})`);
  bgGrad.addColorStop(1, `rgba(0,0,0,${isBlack ? 0.04 : 0.06})`);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  const boardW = W / cfg.boards;

  for (let b = 0; b < cfg.boards; b++) {
    const bx = Math.round(b * boardW);
    const bw = Math.round(boardW) - 3; // 3px gap = visible joint

    // ── Per-board colour variation ───────────────────────────────────────────
    // Cedar boards vary noticeably; black barely at all
    const spread = isBlack ? 6 : isCedar ? 28 : 18;
    const v = (rand() - 0.5) * spread;
    const r2 = Math.min(255, Math.max(0, base.r + v));
    const g2 = Math.min(255, Math.max(0, base.g + v * 0.88));
    const b2 = Math.min(255, Math.max(0, base.b + v * 0.75));
    ctx.fillStyle = `rgb(${Math.round(r2)},${Math.round(g2)},${Math.round(b2)})`;
    ctx.fillRect(bx, 0, bw, H);

    // Slight edge lighting — right side of board is subtly lighter
    const edgeLit = ctx.createLinearGradient(bx + bw - 18, 0, bx + bw, 0);
    edgeLit.addColorStop(0, `rgba(255,255,255,0)`);
    edgeLit.addColorStop(1, `rgba(255,255,255,${isBlack ? 0.03 : 0.07})`);
    ctx.fillStyle = edgeLit;
    ctx.fillRect(bx, 0, bw, H);

    // ── Vertical grain lines ──────────────────────────────────────────────────
    const grainCount = isBlack
      ? 14 + Math.floor(rand() * 12)  // visible grain under charring (real SSB look)
      : isCedar
        ? 22 + Math.floor(rand() * 18) // pronounced on cedar
        : 18 + Math.floor(rand() * 14); // dark timber — strong visible grain

    for (let g3 = 0; g3 < grainCount; g3++) {
      const gx = bx + 2 + rand() * (bw - 4);
      const alpha = isBlack
        ? 0.055 + rand() * 0.09   // stronger grain — see the wood through the char
        : isCedar
          ? 0.10  + rand() * 0.20  // pronounced cedar grain
          : 0.10  + rand() * 0.18; // dark timber — each plank clearly visible
      const isDark = rand() > 0.42;
      const col = isDark ? cfg.dark : cfg.light;
      const { r: cr, g: cg, b: cb } = hexToRgb(col);
      ctx.strokeStyle = `rgba(${cr},${cg},${cb},${alpha.toFixed(3)})`;
      ctx.lineWidth = 0.3 + rand() * (isBlack ? 0.7 : isCedar ? 1.6 : 1.1);
      ctx.beginPath();
      // Gentle Bezier waviness — cedar has more sway
      const sway = isCedar ? 9 : 5;
      const w1 = (rand()-0.5)*sway, w2 = (rand()-0.5)*sway, w3 = (rand()-0.5)*sway*0.8;
      ctx.moveTo(gx, 0);
      ctx.bezierCurveTo(gx+w1, H*0.3, gx+w2, H*0.65, gx+w3, H);
      ctx.stroke();
    }

    // ── Knots — cedar/larch only ──────────────────────────────────────────────
    if (isCedar && rand() > 0.40) {
      const kx  = bx + boardW * 0.18 + rand() * boardW * 0.64;
      const ky  = H  * 0.08 + rand() * H * 0.84;
      const kr  = 8  + rand() * 16;
      const { r: jr, g: jg, b: jb } = hexToRgb(cfg.joint);

      // Outer halo — annual ring swirl
      const halo = ctx.createRadialGradient(kx, ky, kr * 0.3, kx, ky, kr * 2.2);
      halo.addColorStop(0, `rgba(${jr},${jg},${jb},0.45)`);
      halo.addColorStop(0.5, `rgba(${jr},${jg},${jb},0.18)`);
      halo.addColorStop(1, `rgba(${jr},${jg},${jb},0)`);
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.ellipse(kx, ky, kr * 2.2, kr * 1.1, (rand()-0.5) * 0.4, 0, Math.PI * 2);
      ctx.fill();

      // Dark core
      ctx.fillStyle = `rgba(${jr},${jg},${jb},0.82)`;
      ctx.beginPath();
      ctx.ellipse(kx, ky, kr * 0.3, kr * 0.22, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }

    // ── Board joint lines ────────────────────────────────────────────────────
    const { r: jr, g: jg3, b: jb } = hexToRgb(cfg.joint);

    // Hard 2px shadow line at board edge
    ctx.fillStyle = `rgba(${jr},${jg3},${jb},${isBlack ? 0.98 : 0.88})`;
    ctx.fillRect(bx, 0, 2, H);

    // Gradient shadow bleeding inward
    const jshadow = ctx.createLinearGradient(bx+2, 0, bx+18, 0);
    jshadow.addColorStop(0, `rgba(${jr},${jg3},${jb},${isBlack ? 0.55 : 0.48})`);
    jshadow.addColorStop(1, `rgba(${jr},${jg3},${jb},0.00)`);
    ctx.fillStyle = jshadow;
    ctx.fillRect(bx+2, 0, 16, H);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 1.6);
  tex.anisotropy = 16;
  texCache.set(cfg.base, tex);
  return tex;
}

// ── Interior lights ───────────────────────────────────────────────────────────

function InteriorLights({ interiorColor }: { interiorColor: string }) {
  return (
    <>
      <pointLight position={[0, 1.2, 0.8]} color={interiorColor} intensity={2.5} distance={4} />
      <pointLight position={[0, 2.8, 0]}   color="#C9A84C"       intensity={0.8} distance={5} />
    </>
  );
}

// ── Single hex module ─────────────────────────────────────────────────────────

function HexModule({
  radius, height, exteriorColor, hasDoor = false, interiorColor, accentOverride,
}: {
  radius: number; height: number; exteriorColor: string;
  hasDoor?: boolean; interiorColor?: string; accentOverride?: string;
}) {
  const accentColor = accentOverride ?? "#C9A84C";
  const frontZ = INRAD;

  const woodCfg = WOOD_CFGS[exteriorColor] ?? WOOD_CFGS["#1c1a14"];

  const woodTex = useMemo(() => makeWoodTexture(woodCfg), [woodCfg]);

  const bodyMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    map: woodTex,
    roughness: woodCfg.roughness,
    metalness: 0.0,
    clearcoat: woodCfg.clearcoat,
    clearcoatRoughness: 0.55,
  }), [woodTex, woodCfg]);

  const roofMat = useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({
      map: woodTex,
      roughness: woodCfg.roughness + 0.05,
      metalness: 0.0,
    });
    m.color.multiplyScalar(0.70);
    return m;
  }, [woodTex, woodCfg]);

  const goldMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: accentColor, roughness: 0.18, metalness: 0.82,
  }), [accentColor]);

  const glassMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#060e08", roughness: 0, metalness: 0.05,
    transparent: true, opacity: 0.82,
  }), []);

  const deckMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#2a1a0a", roughness: 0.94,
  }), []);

  useEffect(() => () => {
    bodyMat.dispose(); roofMat.dispose(); goldMat.dispose();
    glassMat.dispose(); deckMat.dispose();
  }, [bodyMat, roofMat, goldMat, glassMat, deckMat]);

  return (
    <group>
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow material={bodyMat}>
        <cylinderGeometry args={[radius, radius, height, 6, 1, false, TS]} />
      </mesh>
      <mesh position={[0, height + 0.08, 0]} castShadow material={roofMat}>
        <cylinderGeometry args={[radius * 1.06, radius * 1.06, 0.16, 6, 1, false, TS]} />
      </mesh>
      <mesh position={[0, height, 0]} material={goldMat}>
        <cylinderGeometry args={[radius * 1.07, radius * 1.07, 0.07, 6, 1, true, TS]} />
      </mesh>
      <mesh position={[0, 0.04, 0]} material={goldMat}>
        <cylinderGeometry args={[radius * 1.01, radius * 1.01, 0.07, 6, 1, true, TS]} />
      </mesh>

      {hasDoor && (
        <>
          <mesh position={[0, 1.1, frontZ + 0.03]} material={goldMat}>
            <boxGeometry args={[radius * 0.54, 2.15, 0.06]} />
          </mesh>
          <mesh position={[0, 1.03, frontZ + 0.05]} material={glassMat}>
            <boxGeometry args={[radius * 0.46, 2.0, 0.04]} />
          </mesh>
          <mesh position={[radius * 0.17, 1.0, frontZ + 0.08]} material={goldMat}>
            <boxGeometry args={[0.04, 0.22, 0.07]} />
          </mesh>
          <mesh position={[0, 0.07, frontZ + 0.46]} receiveShadow material={deckMat}>
            <boxGeometry args={[radius * 0.7, 0.14, 0.55]} />
          </mesh>
          {[0, 0.18, 0.36].map((dz, i) => (
            <mesh key={i} position={[0, 0.14, frontZ + 0.22 + dz]} receiveShadow material={deckMat}>
              <boxGeometry args={[radius * 0.65, 0.04, 0.14]} />
            </mesh>
          ))}
          {interiorColor && <InteriorLights interiorColor={interiorColor} />}
        </>
      )}
    </group>
  );
}

// ── Ghost slot ────────────────────────────────────────────────────────────────

function GhostSlot({ position, slotIndex, onPlace }: {
  position: [number, number, number]; slotIndex: number; onPlace: (i: number) => void;
}) {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#C9A84C", transparent: true, opacity: 0.06, roughness: 1,
  }), []);
  const wireMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#C9A84C", transparent: true, opacity: 0.22, roughness: 1, wireframe: true,
  }), []);
  useEffect(() => () => { mat.dispose(); wireMat.dispose(); }, [mat, wireMat]);
  useFrame(({ clock }) => {
    const t = (Math.sin(clock.getElapsedTime() * 3.5) + 1) / 2;
    mat.opacity     = 0.04 + t * 0.08;
    wireMat.opacity = 0.14 + t * 0.24;
  });
  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onPlace(slotIndex); }}>
      <mesh position={[0, HEX_H / 2, 0]} material={mat}>
        <cylinderGeometry args={[HEX_R, HEX_R, HEX_H, 6, 1, false, TS]} />
      </mesh>
      <mesh position={[0, HEX_H / 2, 0]} material={wireMat}>
        <cylinderGeometry args={[HEX_R, HEX_R, HEX_H, 6, 1, false, TS]} />
      </mesh>
    </group>
  );
}

// ── Auto-rotating wrapper ─────────────────────────────────────────────────────

function AutoRotatingGroup({ children, isInteracting }: {
  children: React.ReactNode; isInteracting: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!isInteracting && ref.current) ref.current.rotation.y += delta * 0.14;
  });
  return <group ref={ref}>{children}</group>;
}

// ── Scene ─────────────────────────────────────────────────────────────────────

function Scene({ exteriorColor, interiorColor, isInteracting }: {
  exteriorColor: string; interiorColor: string; isInteracting: boolean;
}) {
  const { placedSlots, pendingExtra, placeExtraAtSlot } = useConfiguratorStore();
  const allSlots = Object.keys(SLOT_POSITIONS).map(Number);
  return (
    <AutoRotatingGroup isInteracting={isInteracting}>
      <HexModule radius={HEX_R} height={HEX_H} exteriorColor={exteriorColor} hasDoor interiorColor={interiorColor} />
      {allSlots.filter(i => i in placedSlots).map(i => (
        <group key={i} position={SLOT_POSITIONS[i]}>
          <HexModule radius={HEX_R} height={HEX_H} exteriorColor={exteriorColor} accentOverride="#C9A84C" />
        </group>
      ))}
      {pendingExtra !== null && allSlots.filter(i => !(i in placedSlots)).map(i => (
        <GhostSlot key={i} slotIndex={i} position={SLOT_POSITIONS[i] as [number,number,number]} onPlace={placeExtraAtSlot} />
      ))}
    </AutoRotatingGroup>
  );
}

// ── Export ────────────────────────────────────────────────────────────────────

export default function SaunaModel3D({ exteriorColor, interiorColor }: {
  exteriorColor: string; interiorColor: string;
}) {
  const [isInteracting, setIsInteracting] = useState(false);
  const { pendingExtra } = useConfiguratorStore();

  return (
    <Canvas camera={{ position: [8, 6, 10], fov: 36 }} shadows dpr={[1, 2]}
      gl={{ antialias: true }} style={{ cursor: pendingExtra ? "crosshair" : "auto" }}>

      <color attach="background" args={["#EDE4CF"]} />
      <fog attach="fog" args={["#EDE4CF", 22, 50]} />

      <hemisphereLight args={["#EEE4CC", "#C8C4B0", 0.45]} />
      <directionalLight position={[9, 16, 8]} intensity={1.1} color="#FFF8F0"
        castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048}
        shadow-camera-near={0.5} shadow-camera-far={40}
        shadow-camera-left={-14} shadow-camera-right={14}
        shadow-camera-top={14} shadow-camera-bottom={-14} />
      {/* Subtle cool fill from left — stops pitch-black shadows */}
      <directionalLight position={[-8, 6, -4]} intensity={0.30} color="#D0DCC8" />
      {/* Warm backlit rim */}
      <directionalLight position={[0, 5, -14]} intensity={0.20} color="#E8C870" />

      <ContactShadows position={[0,0,0]} opacity={0.22} scale={18} blur={4} far={6} color="#2a2010" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#E8DFC8" roughness={1} />
      </mesh>

      <Scene exteriorColor={exteriorColor} interiorColor={interiorColor} isInteracting={isInteracting} />

      <OrbitControls enablePan={false} enableZoom minDistance={8} maxDistance={24}
        minPolarAngle={Math.PI / 10} maxPolarAngle={Math.PI / 2.1}
        dampingFactor={0.06} enableDamping
        onStart={() => setIsInteracting(true)}
        onEnd={() => setTimeout(() => setIsInteracting(false), 2500)} />
    </Canvas>
  );
}
