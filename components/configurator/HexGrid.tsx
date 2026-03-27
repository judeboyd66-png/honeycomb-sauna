"use client";

import { useRef, useState, useCallback } from "react";
import {
  useConfiguratorStore,
  getGhostCoords,
  MODULE_DEFINITIONS,
  type HexCoord,
} from "@/store/configuratorStore";

const HEX_SIZE = 70;
const ROOT3 = Math.sqrt(3);
const VIEW_W = 900;
const VIEW_H = 580;

function hexToPixel(q: number, r: number): { x: number; y: number } {
  return {
    x: HEX_SIZE * (ROOT3 * q + (ROOT3 / 2) * r),
    y: HEX_SIZE * 1.5 * r,
  };
}

function hexVertexPoints(cx: number, cy: number, size: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 6;
    const x = cx + size * Math.cos(angle);
    const y = cy + size * Math.sin(angle);
    pts.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return pts.join(" ");
}

const MODULE_COLORS: Record<
  string,
  { fill: string; stroke: string; shortLabel: string }
> = {
  sauna:      { fill: "rgba(201,168,76,0.12)",   stroke: "#C9A84C", shortLabel: "SAUNA" },
  shower:     { fill: "rgba(80,140,180,0.12)",   stroke: "#508CB4", shortLabel: "SHOWER" },
  changing:   { fill: "rgba(180,120,60,0.12)",   stroke: "#B4783C", shortLabel: "CHANGING" },
  storage:    { fill: "rgba(110,110,110,0.12)",  stroke: "#6E6E6E", shortLabel: "STORAGE" },
  relaxation: { fill: "rgba(60,110,75,0.12)",    stroke: "#3C6E4B", shortLabel: "RELAX" },
};

function formatPrice(price: number): string {
  return "£" + price.toLocaleString("en-GB");
}

interface DragState {
  clientX: number;
  clientY: number;
  cx: number;
  cy: number;
}

export default function HexGrid() {
  const { placedModules, selectedCoord, selectCoord, removeModule } =
    useConfiguratorStore();

  const svgRef = useRef<SVGSVGElement>(null);
  const [viewCenter, setViewCenter] = useState({ x: 0, y: 0 });
  const dragRef = useRef<DragState | null>(null);

  const ghostCoords = getGhostCoords(placedModules);

  const occupiedKeys = new Set(
    placedModules.map((m) => `${m.coord.q},${m.coord.r}`)
  );

  // Background grid coords
  const bgHexes: HexCoord[] = [];
  for (let q = -16; q <= 16; q++) {
    for (let r = -10; r <= 10; r++) {
      if (!occupiedKeys.has(`${q},${r}`)) {
        bgHexes.push({ q, r });
      }
    }
  }

  const handleMouseDown = useCallback(
    (e: React.MouseEvent<SVGSVGElement>) => {
      if ((e.target as Element).closest("[data-interactive]")) return;
      dragRef.current = {
        clientX: e.clientX,
        clientY: e.clientY,
        cx: viewCenter.x,
        cy: viewCenter.y,
      };
    },
    [viewCenter]
  );

  const handleMouseMove = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    if (!dragRef.current || !svgRef.current) return;
    const { clientX, clientY, cx, cy } = dragRef.current;
    const rect = svgRef.current.getBoundingClientRect();
    const scaleX = VIEW_W / rect.width;
    const scaleY = VIEW_H / rect.height;
    setViewCenter({
      x: cx - (e.clientX - clientX) * scaleX,
      y: cy - (e.clientY - clientY) * scaleY,
    });
  }, []);

  const handleMouseUp = useCallback(() => {
    dragRef.current = null;
  }, []);

  const handleMouseLeave = useCallback(() => {
    dragRef.current = null;
  }, []);

  const viewBox = `${viewCenter.x - VIEW_W / 2} ${viewCenter.y - VIEW_H / 2} ${VIEW_W} ${VIEW_H}`;

  const isSelected = (coord: HexCoord) =>
    selectedCoord?.q === coord.q && selectedCoord?.r === coord.r;

  return (
    <svg
      ref={svgRef}
      className="w-full h-full select-none cursor-grab active:cursor-grabbing"
      viewBox={viewBox}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      style={{ userSelect: "none" }}
    >
      {/* Background grid */}
      {bgHexes.map(({ q, r }) => {
        const { x, y } = hexToPixel(q, r);
        return (
          <polygon
            key={`bg-${q},${r}`}
            points={hexVertexPoints(x, y, HEX_SIZE - 1)}
            fill="none"
            stroke="rgba(255,255,255,0.035)"
            strokeWidth="1"
          />
        );
      })}

      {/* Ghost hexes */}
      {ghostCoords.map((coord) => {
        const { q, r } = coord;
        const { x, y } = hexToPixel(q, r);
        const selected = isSelected(coord);
        return (
          <g
            key={`ghost-${q},${r}`}
            data-interactive="true"
            style={{ cursor: "pointer" }}
            onClick={() => selectCoord(coord)}
          >
            <polygon
              points={hexVertexPoints(x, y, HEX_SIZE - 1)}
              fill={selected ? "rgba(201,168,76,0.08)" : "rgba(255,255,255,0.02)"}
              stroke={selected ? "rgba(201,168,76,0.55)" : "rgba(255,255,255,0.20)"}
              strokeWidth="1.5"
              strokeDasharray={selected ? undefined : "6 4"}
            />
            <text
              x={x}
              y={y}
              fontSize="22"
              fontWeight="200"
              textAnchor="middle"
              dominantBaseline="middle"
              fill={selected ? "rgba(201,168,76,0.7)" : "rgba(255,255,255,0.30)"}
              pointerEvents="none"
            >
              +
            </text>
          </g>
        );
      })}

      {/* Placed modules */}
      {placedModules.map((mod) => {
        const { q, r } = mod.coord;
        const { x, y } = hexToPixel(q, r);
        const colors = MODULE_COLORS[mod.type] ?? MODULE_COLORS.sauna;
        const def = MODULE_DEFINITIONS[mod.type];

        return (
          <g
            key={mod.id}
            data-interactive="true"
            style={{ cursor: "context-menu" }}
            onContextMenu={(e) => {
              e.preventDefault();
              removeModule(mod.id);
            }}
          >
            {/* Outer glow */}
            <polygon
              points={hexVertexPoints(x, y, HEX_SIZE + 6)}
              fill={colors.fill}
              stroke="none"
              opacity="0.15"
              pointerEvents="none"
            />
            {/* Main hex */}
            <polygon
              points={hexVertexPoints(x, y, HEX_SIZE - 1)}
              fill={colors.fill}
              stroke={colors.stroke}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Module label */}
            <text
              x={x}
              y={y - 9}
              fontSize="9"
              letterSpacing="2.5"
              textAnchor="middle"
              dominantBaseline="middle"
              fill={colors.stroke}
              pointerEvents="none"
            >
              {colors.shortLabel}
            </text>
            {/* Price */}
            <text
              x={x}
              y={y + 10}
              fontSize="8"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.30)"
              pointerEvents="none"
            >
              {formatPrice(def.price)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
