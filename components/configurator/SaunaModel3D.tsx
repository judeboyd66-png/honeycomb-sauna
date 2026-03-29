"use client";

import { useRef, useState, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { useConfiguratorStore, SLOT_POSITIONS } from "@/store/configuratorStore";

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
      <pointLight position={[0, 1.22, 0.62]} color={interiorColor} intensity={3.2} distance={4.8} />
      <pointLight position={[0, 1.96, -0.18]} color="#D69F57" intensity={1.05} distance={5.2} />
      <pointLight position={[0.5, 1.34, -0.28]} color="#BC7234" intensity={0.82} distance={3.6} />
      <pointLight position={[-0.42, 0.76, -0.66]} color="#A8642D" intensity={0.58} distance={2.8} />
    </>
  );
}

function getHexVertices(radius: number) {
  return Array.from({ length: 6 }, (_, index) => {
    const angle = (Math.PI / 3) * index;
    return {
      x: Math.cos(angle) * radius,
      z: Math.sin(angle) * radius,
    };
  });
}

function createPolygonShape(points: Array<{ x: number; z: number }>) {
  const shape = new THREE.Shape();
  shape.moveTo(points[0].x, points[0].z);

  for (let index = 1; index < points.length; index += 1) {
    shape.lineTo(points[index].x, points[index].z);
  }

  shape.closePath();
  return shape;
}

function createPolygonPath(points: Array<{ x: number; z: number }>) {
  const path = new THREE.Path();
  path.moveTo(points[0].x, points[0].z);

  for (let index = 1; index < points.length; index += 1) {
    path.lineTo(points[index].x, points[index].z);
  }

  path.closePath();
  return path;
}

// ── Single hexagonal module ─────────────────────────────────────────────────

function HexModule({
  exteriorColor, hasDoor = false, interiorColor, accentOverride,
}: {
  exteriorColor: string;
  hasDoor?: boolean; interiorColor?: string; accentOverride?: string;
}) {
  const accentColor = accentOverride ?? "#AA8D4B";
  const radius = 1.76;
  const innerRadius = 1.5;
  const height = 2.98;
  const wallThickness = 0.14;
  const outerShellRadius = radius + wallThickness / Math.sqrt(3);
  const innerWallRadius = radius - wallThickness / Math.sqrt(3);
  const roofFasciaHeight = 0.05;
  const frontZ = radius * Math.sin(Math.PI / 3);
  const outerVertices = useMemo(() => getHexVertices(radius), [radius]);
  const outerShellVertices = useMemo(() => getHexVertices(outerShellRadius), [outerShellRadius]);
  const innerWallVertices = useMemo(() => getHexVertices(innerWallRadius), [innerWallRadius]);
  const innerVertices = useMemo(() => getHexVertices(innerRadius), [innerRadius]);
  const outerShellShape = useMemo(() => createPolygonShape(outerShellVertices), [outerShellVertices]);
  const wallCapShape = useMemo(() => {
    const shape = createPolygonShape(outerShellVertices);
    shape.holes.push(createPolygonPath(innerWallVertices));
    return shape;
  }, [outerShellVertices, innerWallVertices]);
  const roofGeometry = useMemo(() => new THREE.ShapeGeometry(outerShellShape), [outerShellShape]);
  const wallCapGeometry = useMemo(() => new THREE.ShapeGeometry(wallCapShape), [wallCapShape]);
  const wallPanels = useMemo(
    () =>
      outerVertices.map((start, index) => {
        const end = outerVertices[(index + 1) % outerVertices.length];
        const dx = end.x - start.x;
        const dz = end.z - start.z;

        return {
          index,
          length: Math.hypot(dx, dz),
          rotation: Math.atan2(dz, dx),
          midX: (start.x + end.x) / 2,
          midZ: (start.z + end.z) / 2,
        };
      }),
    [outerVertices]
  );
  const frontPanel = wallPanels[1];
  const innerPanels = useMemo(
    () =>
      innerVertices.map((start, index) => {
        const end = innerVertices[(index + 1) % innerVertices.length];
        const dx = end.x - start.x;
        const dz = end.z - start.z;

        return {
          index,
          length: Math.hypot(dx, dz),
          rotation: Math.atan2(dz, dx),
          midX: (start.x + end.x) / 2,
          midZ: (start.z + end.z) / 2,
        };
      }),
    [innerVertices]
  );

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
    m.color.multiplyScalar(0.56);
    return m;
  }, [woodTex, woodCfg]);

  const goldMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: accentColor, roughness: 0.5, metalness: 0.22,
  }), [accentColor]);

  const doorFrameMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#1E1A17", roughness: 0.82, metalness: 0.06,
  }), []);

  const roofTopMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#2A211B", roughness: 0.98, metalness: 0.02,
  }), []);

  const glassMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#C4D0CF",
    roughness: 0.05,
    metalness: 0.08,
    transparent: true,
    opacity: 0.16,
    transmission: 0.22,
  }), []);

  const deckMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#2A241E", roughness: 0.96,
  }), []);

  const interiorMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: interiorColor ?? "#C4956A",
    roughness: 0.72,
  }), [interiorColor]);

  const revealMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#D2B087",
    roughness: 0.62,
  }), []);

  const glowMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#E6A55A",
    emissive: "#C97D36",
    emissiveIntensity: 1.35,
    toneMapped: false,
  }), []);

  useEffect(() => () => {
    bodyMat.dispose(); roofMat.dispose(); goldMat.dispose(); doorFrameMat.dispose();
    roofTopMat.dispose(); glassMat.dispose(); deckMat.dispose(); interiorMat.dispose();
    revealMat.dispose(); glowMat.dispose(); roofGeometry.dispose(); wallCapGeometry.dispose();
  }, [bodyMat, roofMat, goldMat, doorFrameMat, roofTopMat, glassMat, deckMat, interiorMat, revealMat, glowMat, roofGeometry, wallCapGeometry]);

  const openingBase = 0.07;
  const openingWidth = 0.86;
  const openingHeight = 2.06;
  const openingTop = openingBase + openingHeight;
  const sideFillWidth = (frontPanel.length - openingWidth) / 2;
  const topFillHeight = Math.max(height - openingTop, 0.2);
  const doorWidth = 0.64;
  const doorHeight = 1.9;
  const revealDepth = 0.16;

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.014, 0]} receiveShadow material={doorFrameMat}>
        <primitive object={wallCapGeometry} attach="geometry" />
      </mesh>

      {wallPanels
        .filter((panel) => !(hasDoor && panel.index === 1))
        .map((panel) => (
          <mesh
            key={`outer-${panel.index}`}
            position={[panel.midX, height / 2, panel.midZ]}
            rotation={[0, -panel.rotation, 0]}
            castShadow
            receiveShadow
            material={bodyMat}
          >
            <boxGeometry args={[panel.length + 0.02, height, wallThickness]} />
          </mesh>
        ))}

      {innerPanels
        .filter((panel) => panel.index !== 1)
        .map((panel) => (
          <mesh
            key={`inner-${panel.index}`}
            position={[panel.midX, height / 2, panel.midZ]}
            rotation={[0, -panel.rotation, 0]}
            receiveShadow
            material={interiorMat}
          >
            <boxGeometry args={[Math.max(panel.length - 0.16, 0.2), height - 0.3, 0.03]} />
          </mesh>
        ))}

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, height + 0.006, 0]} castShadow receiveShadow material={roofMat}>
        <primitive object={wallCapGeometry} attach="geometry" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, height + roofFasciaHeight + 0.012, 0]} castShadow receiveShadow material={roofTopMat}>
        <primitive object={roofGeometry} attach="geometry" />
      </mesh>

      <mesh position={[0, 0.1, 0]} receiveShadow material={interiorMat}>
        <cylinderGeometry args={[innerRadius, innerRadius, 0.12, 6, 1, false]} />
      </mesh>
      <mesh position={[0, height - 0.08, 0]} receiveShadow material={interiorMat}>
        <cylinderGeometry args={[innerRadius - 0.02, innerRadius - 0.02, 0.05, 6, 1, false]} />
      </mesh>

      <mesh position={[0, 0.72, -0.75]} castShadow receiveShadow material={interiorMat}>
        <boxGeometry args={[1.2, 0.14, 0.48]} />
      </mesh>
      <mesh position={[0.6, 0.58, -0.24]} rotation={[0, -Math.PI / 3, 0]} castShadow receiveShadow material={interiorMat}>
        <boxGeometry args={[0.96, 0.14, 0.46]} />
      </mesh>
      <mesh position={[0, 1.2, -0.77]} castShadow receiveShadow material={interiorMat}>
        <boxGeometry args={[1.08, 0.1, 0.16]} />
      </mesh>
      <mesh position={[0.57, 1.05, -0.3]} rotation={[0, -Math.PI / 3, 0]} castShadow receiveShadow material={interiorMat}>
        <boxGeometry args={[0.78, 0.1, 0.16]} />
      </mesh>
      <mesh position={[0.74, 0.44, -0.56]} castShadow receiveShadow material={doorFrameMat}>
        <cylinderGeometry args={[0.14, 0.14, 0.48, 18]} />
      </mesh>
      <mesh position={[0.74, 0.76, -0.56]} material={goldMat}>
        <cylinderGeometry args={[0.18, 0.12, 0.12, 18]} />
      </mesh>
      <mesh position={[0, 0.36, 0.02]} material={glowMat}>
        <boxGeometry args={[1.12, 0.04, 0.08]} />
      </mesh>
      <mesh position={[0, 1.56, -0.8]} material={glowMat}>
        <boxGeometry args={[1.08, 0.04, 0.06]} />
      </mesh>
      <mesh position={[0.65, 1.5, -0.34]} rotation={[0, -Math.PI / 3, 0]} material={glowMat}>
        <boxGeometry args={[0.86, 0.04, 0.06]} />
      </mesh>

      {hasDoor ? (
        <group position={[frontPanel.midX, 0, frontPanel.midZ]} rotation={[0, -frontPanel.rotation, 0]}>
          <mesh position={[-frontPanel.length / 2 + sideFillWidth / 2, height / 2, 0]} castShadow receiveShadow material={bodyMat}>
            <boxGeometry args={[sideFillWidth, height, wallThickness]} />
          </mesh>
          <mesh position={[frontPanel.length / 2 - sideFillWidth / 2, height / 2, 0]} castShadow receiveShadow material={bodyMat}>
            <boxGeometry args={[sideFillWidth, height, wallThickness]} />
          </mesh>
          <mesh position={[0, height - topFillHeight / 2, 0]} castShadow receiveShadow material={bodyMat}>
            <boxGeometry args={[openingWidth, topFillHeight, wallThickness]} />
          </mesh>

          <mesh position={[-openingWidth / 2 + 0.035, openingBase + openingHeight / 2, -0.02]} material={revealMat}>
            <boxGeometry args={[0.07, openingHeight, revealDepth]} />
          </mesh>
          <mesh position={[openingWidth / 2 - 0.035, openingBase + openingHeight / 2, -0.02]} material={revealMat}>
            <boxGeometry args={[0.07, openingHeight, revealDepth]} />
          </mesh>
          <mesh position={[0, openingTop - 0.035, -0.02]} material={revealMat}>
            <boxGeometry args={[openingWidth, 0.07, revealDepth]} />
          </mesh>

          <mesh position={[-doorWidth / 2 + 0.03, openingBase + doorHeight / 2, 0.04]} material={doorFrameMat}>
            <boxGeometry args={[0.06, doorHeight, 0.06]} />
          </mesh>
          <mesh position={[doorWidth / 2 - 0.03, openingBase + doorHeight / 2, 0.04]} material={doorFrameMat}>
            <boxGeometry args={[0.06, doorHeight, 0.06]} />
          </mesh>
          <mesh position={[0, openingBase + doorHeight - 0.03, 0.04]} material={doorFrameMat}>
            <boxGeometry args={[doorWidth, 0.06, 0.06]} />
          </mesh>
          <mesh position={[0, openingBase + doorHeight / 2, 0.045]} material={glassMat}>
            <boxGeometry args={[doorWidth - 0.1, doorHeight - 0.1, 0.02]} />
          </mesh>
          <mesh position={[doorWidth / 2 - 0.08, openingBase + doorHeight / 2, 0.07]} material={goldMat}>
            <boxGeometry args={[0.02, 0.34, 0.04]} />
          </mesh>
        </group>
      ) : (
        <>
          <mesh position={[0, 1.52, frontZ + 0.06]} material={glassMat}>
            <boxGeometry args={[0.28, 1.18, 0.02]} />
          </mesh>
        </>
      )}

      {hasDoor && (
        <mesh position={[0, 0.025, frontZ + 0.12]} receiveShadow material={deckMat}>
          <boxGeometry args={[0.58, 0.03, 0.18]} />
        </mesh>
      )}

      {interiorColor && <InteriorLights interiorColor={interiorColor} />}
    </group>
  );
}

// ── Ghost slot ────────────────────────────────────────────────────────────────

function GhostSlot({ position, slotIndex, onPlace }: {
  position: [number, number, number]; slotIndex: number; onPlace: (i: number) => void;
}) {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#C9A84C", transparent: true, opacity: 0.08, roughness: 1,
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
      <mesh position={[0, 1.4, 0]} material={mat}>
        <cylinderGeometry args={[2.08, 2.08, 3.0, 6, 1, false]} />
      </mesh>
      <mesh position={[0, 1.4, 0]} material={wireMat}>
        <cylinderGeometry args={[2.08, 2.08, 3.0, 6, 1, false]} />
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
    if (!isInteracting && ref.current) ref.current.rotation.y += delta * 0.08;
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
      <HexModule exteriorColor={exteriorColor} hasDoor interiorColor={interiorColor} />
      {allSlots.filter(i => i in placedSlots).map(i => (
        <group key={i} position={SLOT_POSITIONS[i]}>
          <HexModule exteriorColor={exteriorColor} />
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
    <Canvas camera={{ position: [7.7, 4.45, 9.4], fov: 31 }} shadows dpr={[1, 2]}
      gl={{ antialias: true }} style={{ cursor: pendingExtra ? "crosshair" : "auto" }}>

      <color attach="background" args={["#E9E0D1"]} />
      <fog attach="fog" args={["#E9E0D1", 20, 42]} />

      <hemisphereLight args={["#F8EFE3", "#A29786", 0.72]} />
      <directionalLight position={[9, 15, 6]} intensity={1.45} color="#FFF8F0"
        castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048}
        shadow-camera-near={0.5} shadow-camera-far={40}
        shadow-camera-left={-14} shadow-camera-right={14}
        shadow-camera-top={14} shadow-camera-bottom={-14} />
      <directionalLight position={[-8, 8, -6]} intensity={0.4} color="#D8E0DA" />
      <directionalLight position={[0, 4, -14]} intensity={0.28} color="#E8C870" />

      <ContactShadows position={[0,0,0]} opacity={0.34} scale={18} blur={3.2} far={7} color="#2a2010" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#DFD3BF" roughness={1} />
      </mesh>

      <mesh position={[0, 9, -18]} receiveShadow>
        <planeGeometry args={[48, 24]} />
        <meshStandardMaterial color="#EFE6D7" roughness={1} />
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
