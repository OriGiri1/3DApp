"use client";

import { OrbitControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { Vector3, type Object3D } from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { useAnatomyStore } from "@/store/useAnatomyStore";

const TMP = new Vector3();
const STEP = new Vector3();

/**
 * Free-cursor camera: rotate (left drag) and pan (right drag / shift-drag) around a pivot.
 * Zoom stays on the FOV wheel shared with first-person mode, so the HUD zoom readout means one thing.
 * Selecting a part glides the pivot (and camera, rigidly) onto it; any user drag cancels the glide.
 */
export function OrbitRig({ enabled, home }: { enabled: boolean; home: Vector3 }) {
  const ref = useRef<OrbitControlsImpl>(null);
  const camera = useThree((s) => s.camera);
  const scene = useThree((s) => s.scene);
  const focusId = useAnatomyStore((s) => s.focusId);
  // What the pivot follows: a part (tracked live, so it stays centred while the explode eases) or the heart centre.
  const goal = useRef<Object3D | Vector3 | null>(null);

  useEffect(() => {
    goal.current = (focusId && scene.getObjectByName(focusId)) || home;
  }, [focusId, scene, home]);

  // Leaving first-person: put the pivot straight ahead at the heart's distance, so the view doesn't snap,
  // and drop any pending glide (e.g. a focus made while walking) — it would drag the camera away from where the user stood.
  useEffect(() => {
    const c = ref.current;
    if (!enabled || !c) return;
    goal.current = null;
    camera.getWorldDirection(TMP);
    c.target.copy(camera.position).addScaledVector(TMP, Math.max(0.5, camera.position.distanceTo(home)));
    c.update();
  }, [enabled, camera, home]);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const cancel = () => (goal.current = null);
    c.addEventListener("start", cancel);
    return () => c.removeEventListener("start", cancel);
  }, []);

  useFrame((_, dt) => {
    const c = ref.current;
    const g = goal.current;
    if (!enabled || !c || !g) return;
    if (g instanceof Vector3) TMP.copy(g);
    else g.getWorldPosition(TMP); // part origins are their bounds centres
    STEP.subVectors(TMP, c.target).multiplyScalar(1 - Math.exp(-4 * Math.min(dt, 0.1)));
    if (STEP.lengthSq() < 1e-10) return;
    c.target.add(STEP);
    camera.position.add(STEP);
    c.update();
  });

  return (
    <OrbitControls
      ref={ref}
      enabled={enabled}
      enableZoom={false}
      enableDamping
      dampingFactor={0.12}
      rotateSpeed={0.7}
      maxPolarAngle={Math.PI * 0.62} // stops short of looking up through the floor
      minPolarAngle={0.15}
    />
  );
}
