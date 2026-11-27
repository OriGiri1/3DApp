"use client";
/* eslint-disable react-hooks/immutability -- three.js objects are mutated imperatively inside useFrame, as R3F intends */

import { useGLTF } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { AudioListener, Color, Mesh, MeshStandardMaterial, PositionalAudio, Raycaster, Vector2, Vector3 } from "three";
import { BloodFlow } from "./BloodFlow";
import { useAnatomyStore } from "@/store/useAnatomyStore";
import { assemblyCenter, clamp01, OUTER_LAYER_IDS, partExplodedPosition, PEEL_HIDDEN, PEEL_PASSTHROUGH, peelOpacity } from "@/lib/explodeMath";

export const MODEL_URL = "/models/model.glb";

type Part = {
  id: string;
  mesh: Mesh;
  mat: MeshStandardMaterial;
  original: MeshStandardMaterial;
  home: Vector3;
  /** Explode target in the parts' parent space; position eases toward it every frame. */
  to: Vector3;
  fx: { glow: number; opacity: number };
  fxGoal: { glow: number; opacity: number };
  /** Final opacity this frame: X-ray fade composed with the layer peel. */
  alpha: number;
};


const GLOW = new Color("#f2b33d"); // warm amber: reads on red tissue without a blue/neon cast
const TMP_COLOR = new Color();
const SCREEN_CENTER = new Vector2(0, 0);

function makeChime(listener: AudioListener): AudioBuffer {
  const ctx = listener.context;
  const len = Math.floor(ctx.sampleRate * 0.6);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    const t = i / ctx.sampleRate;
    data[i] = 0.5 * Math.exp(-6 * t) * (Math.sin(2 * Math.PI * 880 * t) + 0.5 * Math.sin(2 * Math.PI * 1320 * t));
  }
  return buf;
}

export function HeartModel() {
  const explodeFactor = useAnatomyStore((s) => s.explodeFactor);
  const focusId = useAnatomyStore((s) => s.focusId);
  const xray = useAnatomyStore((s) => s.xray);
  const bloodFlow = useAnatomyStore((s) => s.bloodFlow);
  const peel = useAnatomyStore((s) => s.peel);
  const cue = useAnatomyStore((s) => s.cue);
  const locked = useAnatomyStore((s) => s.locked);
  const { scene } = useGLTF(MODEL_URL);
  const camera = useThree((s) => s.camera);
  const gl = useThree((s) => s.gl);

  const { parts, center } = useMemo(() => {
    const list: Part[] = [];
    scene.traverse((o) => {
      if (!(o instanceof Mesh) || !(o.material instanceof MeshStandardMaterial)) return;
      // Keep the pristine glTF material on userData so remounts (Strict Mode) never clone a modified copy.
      const original = (o.userData.originalMaterial as MeshStandardMaterial | undefined) ?? o.material;
      o.userData.originalMaterial = original;
      const mat = original.clone();
      o.material = mat;
      const home = (o.userData.home as Vector3 | undefined) ?? o.position.clone();
      o.userData.home = home;
      o.position.copy(home);
      list.push({ id: o.name, mesh: o, mat, original, home, to: home.clone(), fx: { glow: 0, opacity: 1 }, fxGoal: { glow: 0, opacity: 1 }, alpha: 1 });
    });
    // Explode offsets live in the parts' parent space, independent of where the assembly is placed in the room.
    const c = assemblyCenter(scene);
    list[0]?.mesh.parent?.worldToLocal(c);
    return { parts: list, center: c };
  }, [scene]);

  const meshes = useMemo(() => parts.map((p) => p.mesh), [parts]);
  const byMesh = useMemo(() => new Map(parts.map((p) => [p.mesh as object, p])), [parts]);

  // Spatial audio cue: listener rides on the camera, the emitter is parented to the target mesh.
  const audio = useMemo(() => {
    const listener = new AudioListener();
    const sound = new PositionalAudio(listener);
    sound.setBuffer(makeChime(listener));
    sound.setRefDistance(1.2);
    return { listener, sound };
  }, []);
  useEffect(() => {
    camera.add(audio.listener);
    return () => {
      if (audio.sound.isPlaying) audio.sound.stop();
      audio.sound.removeFromParent();
      camera.remove(audio.listener);
    };
  }, [camera, audio]);

  // Own the cloned materials: (re)attach on mount, restore the glTF originals and free the clones on unmount.
  // Geometries stay: they belong to useGLTF's cache and are reused on the next mount.
  useEffect(() => {
    for (const p of parts) p.mesh.material = p.mat;
    return () => {
      for (const p of parts) {
        p.mesh.material = p.original;
        p.mesh.position.copy(p.home);
        p.mat.dispose();
      }
    };
  }, [parts]);

  useEffect(() => {
    const factor = clamp01(explodeFactor);
    for (const p of parts) p.to.copy(partExplodedPosition(p.id, p.home, center, factor));
  }, [explodeFactor, parts, center]);

  useEffect(() => {
    const target = parts.find((p) => p.id === focusId) ?? null;
    for (const p of parts) {
      const isTarget = p === target;
      // X-ray with a focus isolates it; X-ray alone just peels the outer shells.
      const faded = xray > 0 && (target ? !isTarget : OUTER_LAYER_IDS.includes(p.id));
      p.fxGoal.glow = isTarget ? 1 : 0;
      p.fxGoal.opacity = faded ? 1 - clamp01(xray) : 1;
    }
  }, [focusId, xray, parts]);

  useEffect(() => {
    const target = parts.find((p) => p.id === focusId);
    if (!cue || !target) return;
    void audio.listener.context.resume();
    if (audio.sound.isPlaying) audio.sound.stop();
    audio.sound.removeFromParent();
    target.mesh.add(audio.sound); // origin is the mesh's bounds centre
    audio.sound.play();
    // Only a new cue should replay the sound, not a focus change on its own.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cue]);

  const raycaster = useMemo(() => new Raycaster(), []);
  const hoveredRef = useRef<string | null>(null);
  const statsRef = useRef({ frames: 0, elapsed: 0 });
  const peelRef = useRef(peel);
  // Cursor position in NDC while it is over the canvas. drei forces R3F's own pointer to the centre, so track it here.
  const cursorRef = useRef<Vector2 | null>(null);
  useEffect(() => {
    const el = gl.domElement;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      (cursorRef.current ??= new Vector2()).set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    };
    const leave = () => {
      cursorRef.current = null;
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [gl]);

  useFrame((state, dt) => {
    // Locked: centre-screen pick. Free cursor: pick under the mouse. X-ray-faded and peeled parts are see-through for aiming.
    const aim = locked ? SCREEN_CENTER : cursorRef.current;
    let hovered: string | null = null;
    if (aim) {
      raycaster.setFromCamera(aim, state.camera);
      const hit = raycaster.intersectObjects(meshes, false).find((h) => {
        const p = byMesh.get(h.object);
        return !!p && p.fx.opacity > 0.5 && p.alpha > PEEL_PASSTHROUGH;
      });
      hovered = hit ? (byMesh.get(hit.object)?.id ?? null) : null;
    }
    if (hovered !== hoveredRef.current) {
      hoveredRef.current = hovered;
      useAnatomyStore.getState().hover(hovered);
    }

    peelRef.current += (clamp01(peel) - peelRef.current) * (1 - Math.exp(-12 * dt)); // eases Reset's jump back to 0
    // Exponential damping: frame-rate independent, ~95% of the way in 0.6 s (explode) / 0.5 s (fx).
    const kMove = 1 - Math.exp(-5 * Math.min(dt, 0.1));
    const kFx = 1 - Math.exp(-6 * Math.min(dt, 0.1));
    for (const p of parts) {
      p.mesh.position.lerp(p.to, kMove);
      p.fx.glow += (p.fxGoal.glow - p.fx.glow) * kFx;
      p.fx.opacity += (p.fxGoal.opacity - p.fx.opacity) * kFx;
      // The focused part ignores the peel so it always stays fully opaque.
      p.alpha = p.id === focusId ? p.fx.opacity : Math.min(p.fx.opacity, peelOpacity(p.id, peelRef.current));
      p.mesh.visible = p.alpha > PEEL_HIDDEN;
      const hoverTint = p.id === hovered ? 0.22 : 0;
      p.mat.emissive
        .copy(p.original.emissive)
        .add(TMP_COLOR.copy(p.original.color).multiplyScalar(hoverTint))
        .add(TMP_COLOR.copy(GLOW).multiplyScalar(p.fx.glow * 0.55));
      const xr = p.alpha < 0.999;
      p.mat.opacity = xr ? Math.min(p.alpha, p.original.opacity) : p.original.opacity;
      if (p.mat.transparent !== (xr || p.original.transparent)) {
        p.mat.transparent = xr || p.original.transparent;
        p.mat.needsUpdate = true;
      }
      p.mat.depthWrite = xr ? false : p.original.depthWrite;
    }

    const s = statsRef.current;
    s.frames++;
    s.elapsed += dt;
    if (s.elapsed >= 0.5) {
      const focus = parts.find((p) => p.id === focusId);
      const displacement = focus
        ? focus.mesh.position.distanceTo(focus.home)
        : parts.reduce((m, p) => Math.max(m, p.mesh.position.distanceTo(p.home)), 0);
      useAnatomyStore.setState({ stats: { fps: Math.round(s.frames / s.elapsed), displacement } });
      s.frames = 0;
      s.elapsed = 0;
    }
  });

  return (
    <>
      <primitive object={scene} />
      {bloodFlow && <BloodFlow parts={parts} />}
    </>
  );
}

// Browser only: on the server the preload starts drei's Draco Wasm decoder, which Cloudflare Workers refuse to compile.
if (typeof window !== "undefined") useGLTF.preload(MODEL_URL);
