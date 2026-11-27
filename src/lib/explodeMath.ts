import { Box3, Vector3, type Object3D } from "three";

/** World units a default part travels at explode_factor = 1. */
export const EXPLODE_DISTANCE = 1.0;
const EPSILON = 1e-4;
// A part whose centre coincides with the assembly centre has no radial direction; lift it straight up.
const FALLBACK_DIR = new Vector3(0, 1, 0);
// Downward travel is damped so low parts (IVC, apex) stay above the studio floor.
const DOWN_DAMPING = 0.35;

/**
 * Layered explode. Outer shells are centred on the assembly, so a radial direction is meaningless for them:
 * they slide backwards (−Z, away from the default viewpoint) far enough to clear the interior.
 * Inner apparatus (valves, septa, chordae, papillary muscles, conduction system) moves least so it stays readable in place.
 */
type Layer = { distance: number; dir?: Vector3 };
const OUTER: Record<string, Layer> = {
  pericardium: { distance: 2.8, dir: new Vector3(0, 0.12, -1).normalize() },
  heart_wall: { distance: 2.0, dir: new Vector3(0, 0, -1) },
};
const INNER = new Set([
  "mitral_valve", "tricuspid_valve", "aortic_valve", "pulmonary_valve",
  "left_chordae_tendineae", "right_chordae_tendineae", "left_papillary_muscles", "right_papillary_muscles",
  "bundle_of_his", "left_bundle_branch", "right_bundle_branch", "left_purkinje_fibers", "right_purkinje_fibers",
  "interventricular_septum", "interatrial_septum", "sinoatrial_node", "atrioventricular_node",
]);
export const OUTER_LAYER_IDS = Object.keys(OUTER);

export function layerFor(id: string): Layer {
  return OUTER[id] ?? { distance: INNER.has(id) ? 0.55 * EXPLODE_DISTANCE : EXPLODE_DISTANCE };
}

export const clamp01 = (v: number): number => (Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0);

export function assemblyCenter(root: Object3D): Vector3 {
  root.updateMatrixWorld(true);
  return new Box3().setFromObject(root).getCenter(new Vector3());
}

/** û = (P − C) / ‖P − C‖ (downward component damped), or FALLBACK_DIR when ‖P − C‖ ≈ 0. */
export function explodeDirection(p: Vector3, c: Vector3, out = new Vector3()): Vector3 {
  out.subVectors(p, c);
  const len = out.length();
  if (len < EPSILON) return out.copy(FALLBACK_DIR);
  out.divideScalar(len);
  if (out.y < 0) out.y *= DOWN_DAMPING; // not re-normalised: a part straight below the centre must still travel less
  return out;
}

/** P + û · factor · distance */
export function explodedPosition(p: Vector3, c: Vector3, factor: number, distance = EXPLODE_DISTANCE): Vector3 {
  return explodeDirection(p, c).multiplyScalar(clamp01(factor) * distance).add(p);
}

/** Per-part target: outer shells use their fixed direction, everything else goes radially. */
export function partExplodedPosition(id: string, p: Vector3, c: Vector3, factor: number): Vector3 {
  const layer = layerFor(id);
  if (!layer.dir) return explodedPosition(p, c, factor, layer.distance);
  return layer.dir.clone().multiplyScalar(clamp01(factor) * layer.distance).add(p);
}

/**
 * Outer-to-inner peel: each tier fades over its own slice of the slider [from, to] down to `floor` opacity.
 * Parts not listed (valves, septa, chordae, papillary muscles, the conduction system) never fade.
 */
type PeelTier = { from: number; to: number; floor: number };
const PEEL_TIERS: [PeelTier, string[]][] = [
  [{ from: 0, to: 0.25, floor: 0 }, ["pericardium"]],
  [{ from: 0.2, to: 0.5, floor: 0 }, ["heart_wall"]],
  [
    { from: 0.45, to: 0.85, floor: 0 },
    ["right_coronary_artery", "left_coronary_artery", "coronary_sinus", "right_ventricle", "left_ventricle", "right_atrium", "left_atrium"],
  ],
  [
    { from: 0.7, to: 1, floor: 0.15 }, // great vessels stay faintly visible for orientation
    ["aorta", "pulmonary_trunk", "right_pulmonary_artery", "left_pulmonary_artery", "left_pulmonary_veins", "right_pulmonary_veins", "superior_vena_cava", "inferior_vena_cava"],
  ],
];
const PEEL = new Map(PEEL_TIERS.flatMap(([tier, ids]) => ids.map((id) => [id, tier] as const)));

/** Raycasts pass through a part whose peeled opacity is at or below this. */
export const PEEL_PASSTHROUGH = 0.15;
/** Below this a peeled part is hidden entirely. */
export const PEEL_HIDDEN = 0.02;

export function peelOpacity(id: string, peel: number): number {
  const t = PEEL.get(id);
  if (!t) return 1;
  const k = clamp01((clamp01(peel) - t.from) / (t.to - t.from));
  return t.floor + (1 - k) * (1 - t.floor);
}
