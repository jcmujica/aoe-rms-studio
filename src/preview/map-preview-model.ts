import type { BaseTerrain } from "@/domain/constants";
import type { MapSpec } from "@/domain/map-spec";
import {
  deriveRmsParamsFromSpec,
  previewElevationBlendT,
  previewPlayerLandBlobRadii,
} from "@/domain/spec-rms-derived";

/** Deterministic 0..1 raw hash at integer lattice points. */
export function hashNoise2D(x: number, y: number, seed: number): number {
  let h = seed ^ (x * 374761393) ^ (y * 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 2 ** 32;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

/** Smooth value noise on a continuous grid — gives blobby landforms instead of TV static. */
function valueNoiseSmooth(px: number, py: number, seed: number): number {
  const x0 = Math.floor(px);
  const y0 = Math.floor(py);
  const fx = px - x0;
  const fy = py - y0;
  const sx = smoothstep(fx);
  const sy = smoothstep(fy);
  const n00 = hashNoise2D(x0, y0, seed);
  const n10 = hashNoise2D(x0 + 1, y0, seed);
  const n01 = hashNoise2D(x0, y0 + 1, seed);
  const n11 = hashNoise2D(x0 + 1, y0 + 1, seed);
  const nx0 = n00 + sx * (n10 - n00);
  const nx1 = n01 + sx * (n11 - n01);
  return nx0 + sy * (nx1 - nx0);
}

/** Fractal sum for forests / hills (clumped patterns). */
function fbm(nx: number, ny: number, seed: number, octaves: number): number {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let o = 0; o < octaves; o++) {
    sum += amp * valueNoiseSmooth(nx * freq, ny * freq, seed + o * 911);
    norm += amp;
    freq *= 2;
    amp *= 0.52;
  }
  return norm > 0 ? sum / norm : 0;
}

export type PreviewPalette = {
  grass: string;
  dirt: string;
  desert: string;
  snow: string;
  palm: string;
  water: string;
  forest: string;
  gold: string;
  stone: string;
  tc: string;
};

export const defaultPreviewPalette: PreviewPalette = {
  grass: "#6b9e3e",
  dirt: "#8b7355",
  desert: "#d4a84b",
  snow: "#e8eef2",
  palm: "#a4c069",
  water: "#3a7ca5",
  forest: "#2d5a27",
  gold: "#d4af37",
  stone: "#9e9e9e",
  tc: "#c45c2a",
};

function terrainColor(terrain: BaseTerrain, palette: PreviewPalette): string {
  switch (terrain) {
    case "GRASS":
      return palette.grass;
    case "DIRT":
      return palette.dirt;
    case "DESERT":
    case "PALM_DESERT":
      return terrain === "PALM_DESERT" ? palette.palm : palette.desert;
    case "SNOW":
      return palette.snow;
    case "WATER":
      return palette.water;
    default:
      return palette.grass;
  }
}

export type PreviewGridOpts = {
  seed: number;
  gridSize?: number;
  palette?: PreviewPalette;
};

export type CellKind =
  | "water"
  | "open"
  | "playerLand"
  | "forest"
  | "gold"
  | "stone"
  | "tc";

type Vec2 = { x: number; y: number };

function dist(a: Vec2, b: Vec2): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

function mixHex(a: string, b: string, t: number): string {
  const ar = parseInt(a.slice(1, 3), 16);
  const ag = parseInt(a.slice(3, 5), 16);
  const ab = parseInt(a.slice(5, 7), 16);
  const br = parseInt(b.slice(1, 3), 16);
  const bg = parseInt(b.slice(3, 5), 16);
  const bb = parseInt(b.slice(5, 7), 16);
  const r = Math.round(ar + (br - ar) * t);
  const g = Math.round(ag + (bg - ag) * t);
  const bl = Math.round(ab + (bb - ab) * t);
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${bl.toString(16).padStart(2, "0")}`;
}

const PREVIEW_PLAYER_COUNT = 8;

/** Imperfect “TC ring” like many land maps: starts arranged around mid, not on water. */
function playerStarts(seed: number): Vec2[] {
  const out: Vec2[] = [];
  const ringJitter = hashNoise2D(seed, 0, 333) * 0.08;
  const ringR = 0.34 + hashNoise2D(seed, 1, 333) * 0.04;
  for (let i = 0; i < PREVIEW_PLAYER_COUNT; i++) {
    const ang = (i / PREVIEW_PLAYER_COUNT) * Math.PI * 2 + ringJitter;
    const jr =
      ringR + (hashNoise2D(seed, i + 2, 444) - 0.5) * 0.03;
    out.push({
      x: 0.5 + Math.cos(ang) * jr,
      y: 0.5 + Math.sin(ang) * jr,
    });
  }
  return out;
}

function nearestStartDist(uv: Vec2, starts: Vec2[]): number {
  let d = 1e9;
  for (const s of starts) d = Math.min(d, dist(uv, s));
  return d;
}

function resourceSites(
  starts: Vec2[],
  seed: number,
  goldPct: number,
  stonePct: number,
): { gold: Vec2[]; stone: Vec2[] } {
  const gold: Vec2[] = [];
  const stone: Vec2[] = [];
  const goldPatches = Math.max(
    1,
    Math.round((goldPct / 100) * PREVIEW_PLAYER_COUNT * 1.25),
  );
  const stonePatches = Math.max(
    0,
    Math.round((stonePct / 100) * PREVIEW_PLAYER_COUNT * 0.9),
  );

  for (let i = 0; i < starts.length; i++) {
    const s = starts[i]!;
    const towardMid = { x: 0.5 - s.x, y: 0.5 - s.y };
    const len = Math.hypot(towardMid.x, towardMid.y) || 1;
    const ux = towardMid.x / len;
    const uy = towardMid.y / len;
    // “Forward” gold along the line to map center (very rough stand-in for map control resources).
    const gT = 0.18 + hashNoise2D(seed, i, 11) * 0.08;
    if (gold.length < goldPatches * 2) {
      gold.push({
        x: s.x + ux * gT + (hashNoise2D(seed, i, 22) - 0.5) * 0.04,
        y: s.y + uy * gT + (hashNoise2D(seed, i, 33) - 0.5) * 0.04,
      });
    }
    // Stone slightly wider / off-axis (secondary line).
    if (stone.length < stonePatches * 2) {
      const perp = { x: -uy, y: ux };
      const st = 0.22 + hashNoise2D(seed, i, 44) * 0.06;
      if (hashNoise2D(seed, i, 55) < stonePct / 100 + 0.15) {
        stone.push({
          x: s.x + ux * st + perp.x * 0.07 + (hashNoise2D(seed, i, 66) - 0.5) * 0.03,
          y: s.y + uy * st + perp.y * 0.07 + (hashNoise2D(seed, i, 77) - 0.5) * 0.03,
        });
      }
    }
  }
  return { gold, stone };
}

/**
 * RMS-aligned **approximation**: uses {@link deriveRmsParamsFromSpec} so clamps and
 * `create_terrain WATER` `land_percent` / `create_elevation` max height match emitted
 * text. Terrain layout is heuristic (noise), not AoE runtime.
 */
export function computePreviewGrid(
  spec: MapSpec,
  opts: PreviewGridOpts,
): { colors: string[][]; kinds: CellKind[][] } {
  const palette = opts.palette ?? defaultPreviewPalette;
  const n = Math.max(16, Math.min(96, opts.gridSize ?? 64));
  const seed = opts.seed;

  const colors: string[][] = [];
  const kinds: CellKind[][] = [];

  const derived = deriveRmsParamsFromSpec(spec);

  const avgTile = (spec.minSize + spec.maxSize) / 2;
  const mapScale = Math.max(0.45, Math.min(1.35, 120 / avgTile));
  const { blobCore, blobFalloff } = previewPlayerLandBlobRadii(derived, avgTile);
  const elevT = previewElevationBlendT(derived);
  const starts = playerStarts(seed);
  const { gold: goldSites, stone: stoneSites } = resourceSites(
    starts,
    seed,
    derived.objectGoldPct,
    derived.objectStonePct,
  );

  for (let y = 0; y < n; y++) {
    colors[y] = [];
    kinds[y] = [];
    for (let x = 0; x < n; x++) {
      const uv: Vec2 = { x: (x + 0.5) / n, y: (y + 0.5) / n };
      const ringDist = nearestStartDist(uv, starts);

      const playerSoft =
        ringDist < blobCore
          ? 1
          : ringDist < blobFalloff
            ? 1 - (ringDist - blobCore) / (blobFalloff - blobCore)
            : 0;

      const baseIsWater = derived.baseTerrain === "WATER";
      const wf = derived.waterTerrainLandPercent / 100;

      let isWater = false;

      if (baseIsWater) {
        /** Archipelago heuristic: RMS `base_terrain WATER` fills the map unless player growth shows land */
        isWater = playerSoft <= 0.28;
      } else {
        /** `create_terrain WATER { land_percent }` replaces parts of dry `base_terrain` */
        const edge = Math.min(uv.x, uv.y, 1 - uv.x, 1 - uv.y);
        const waterNoise = fbm(uv.x * 8.2, uv.y * 8.2, seed + 5000, 4);
        const playerMask =
          ringDist >= blobFalloff * 0.5 ? 1 : ringDist / (blobFalloff * 0.5);
        const interior =
          wf > 0 &&
          playerMask > 0.12 &&
          waterNoise > 1 - (0.1 + wf * 0.82 * Math.min(1, playerMask));

        const edgeNoise = fbm(uv.x * 15, uv.y * 15, seed + 6000, 2);
        const edgeWater =
          wf > 0 &&
          edge < 0.04 + wf * 0.22 &&
          edgeNoise > 0.3 + (1 - wf) * 0.25;

        isWater = !!interior || !!edgeWater;
      }

      let kind: CellKind = isWater ? "water" : "open";
      let base = isWater ? palette.water : terrainColor(derived.baseTerrain, palette);

      let atTc = false;
      for (const s of starts) {
        if (dist(uv, s) < 0.014 * mapScale) atTc = true;
      }

      if (!isWater) {
        if (playerSoft > 0.18) {
          kind = "playerLand";
          const playerTint = terrainColor(derived.playerTerrain, palette);
          base = mixHex(base, playerTint, 0.33 + 0.58 * playerSoft);
        }

        const hill = fbm(uv.x * 7, uv.y * 7, seed + 12000, 4);
        if (hill > 0.58 - elevT * 0.28) {
          base = mixHex(base, "#1a1a1a", 0.08 + elevT * 0.16);
        }

        const forestField = fbm(uv.x * 18, uv.y * 18, seed + 9000, 4);
        const forestStrength = Math.min(
          100,
          derived.objectForestPct + (derived.forestTerrainLandPercent > 0 ? 15 : 0),
        );
        const forestCut = 0.62 - (forestStrength / 100) * 0.38;
        const onOpenOrPlayer = kind === "open" || kind === "playerLand";
        if (onOpenOrPlayer && forestField > forestCut && !atTc) {
          kind = "forest";
          base = mixHex(palette.forest, base, 0.72);
        }
      }

      if (!isWater) {
        const minGoldD = Math.min(...goldSites.map((g) => dist(uv, g)), 1e9);
        const minStoneD = Math.min(...stoneSites.map((g) => dist(uv, g)), 1e9);
        const spotR = 0.016 * mapScale;
        if (minGoldD < spotR) {
          kind = "gold";
          base = palette.gold;
        } else if (minStoneD < spotR * 1.05) {
          kind = "stone";
          base = palette.stone;
        }
      }

      if (atTc && !isWater) {
        kind = "tc";
        base = mixHex(palette.tc, base, 0.85);
      }

      colors[y][x] = base;
      kinds[y][x] = kind;
    }
  }

  return { colors, kinds };
}
