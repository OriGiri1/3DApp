"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { PerspectiveCamera, Vector3 } from "three";

export const EYE_HEIGHT = 1.65;
const GRAVITY = -18; // m/s²
const JUMP_SPEED = 5.5;
const WALK = 2.6; // m/s
const SPRINT = 4.8;
const ACCEL = 9; // higher = snappier acceleration / damping
const ROOM_HALF = 9; // square room boundary
export const PEDESTAL_RADIUS = 1.25; // keeps the eye outside the heart + pedestal
const BOB_AMPLITUDE = 0.035;
export const FOV_MIN = 22;
export const FOV_MAX = 75;
const FOV_STEP = 6;
const UP = new Vector3(0, 1, 0);

export const isTyping = (t: EventTarget | null): boolean =>
  t instanceof HTMLElement && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);

/** 1.0x at the widest FOV, 3.0x at macro. */
export const zoomMultiplier = (fov: number): number => 1 + (2 * (FOV_MAX - fov)) / (FOV_MAX - FOV_MIN);

/** Grounded first-person body: WASD + Shift sprint + Space jump, gravity, floor/room/pedestal collision, FOV zoom. */
export function Player({ enabled, onZoom }: { enabled: boolean; onZoom: (multiplier: number) => void }) {
  const keys = useRef(new Set<string>());
  const s = useRef({
    body: null as Vector3 | null, // eye position without head-bob
    vel: new Vector3(),
    grounded: true,
    bobPhase: 0,
    bob: 0,
    /** Easing from the orbit camera's height to eye height after locking (instead of a one-frame snap). */
    settling: false,
    fovTarget: FOV_MAX,
    lastZoom: 0,
    fwd: new Vector3(),
    right: new Vector3(),
    wish: new Vector3(),
  });

  useEffect(() => {
    const clampFov = (v: number) => Math.min(FOV_MAX, Math.max(FOV_MIN, v));
    const down = (e: KeyboardEvent) => {
      if (isTyping(e.target)) return;
      keys.current.add(e.code);
      if (e.code === "Space" && document.pointerLockElement) e.preventDefault();
      if (e.code === "Equal" || e.code === "NumpadAdd") s.current.fovTarget = clampFov(s.current.fovTarget - FOV_STEP);
      if (e.code === "Minus" || e.code === "NumpadSubtract") s.current.fovTarget = clampFov(s.current.fovTarget + FOV_STEP);
    };
    const up = (e: KeyboardEvent) => keys.current.delete(e.code);
    const clear = () => keys.current.clear();
    const wheel = (e: WheelEvent) => {
      if (!document.pointerLockElement && !(e.target instanceof HTMLCanvasElement)) return;
      s.current.fovTarget = clampFov(s.current.fovTarget + e.deltaY * 0.025);
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", clear);
    window.addEventListener("wheel", wheel, { passive: true });
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", clear);
      window.removeEventListener("wheel", wheel);
    };
  }, []);

  useFrame(({ camera }, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const st = s.current;
    // Smooth zoom
    if (camera instanceof PerspectiveCamera && Math.abs(camera.fov - st.fovTarget) > 0.01) {
      camera.fov += (st.fovTarget - camera.fov) * (1 - Math.exp(-10 * dt));
      camera.updateProjectionMatrix();
      const z = Math.round(zoomMultiplier(camera.fov) * 10) / 10;
      if (z !== st.lastZoom) {
        st.lastZoom = z;
        onZoom(z);
      }
    }

    // Free cursor: OrbitControls owns the camera. Re-lock resumes walking from wherever the orbit left it.
    if (!enabled) {
      st.body = null;
      st.vel.set(0, 0, 0);
      return;
    }
    if (!st.body) {
      st.body = camera.position.clone();
      st.settling = true;
    }
    const body = st.body;
    const k = keys.current;

    // Horizontal intent
    st.wish.set(0, 0, 0);
    {
      camera.getWorldDirection(st.fwd);
      st.fwd.y = 0;
      st.fwd.normalize();
      st.right.crossVectors(st.fwd, UP);
      if (k.has("KeyW")) st.wish.add(st.fwd);
      if (k.has("KeyS")) st.wish.sub(st.fwd);
      if (k.has("KeyD")) st.wish.add(st.right);
      if (k.has("KeyA")) st.wish.sub(st.right);
      const speed = k.has("ShiftLeft") || k.has("ShiftRight") ? SPRINT : WALK;
      if (st.wish.lengthSq() > 0) st.wish.normalize().multiplyScalar(speed);
      if (k.has("Space") && st.grounded) {
        st.vel.y = JUMP_SPEED;
        st.grounded = false;
      }
    }
    const a = 1 - Math.exp(-ACCEL * dt);
    st.vel.x += (st.wish.x - st.vel.x) * a;
    st.vel.z += (st.wish.z - st.vel.z) * a;
    if (st.settling) {
      body.y += (EYE_HEIGHT - body.y) * (1 - Math.exp(-6 * dt));
      if (Math.abs(body.y - EYE_HEIGHT) < 0.005) st.settling = false;
    } else st.vel.y += GRAVITY * dt;
    body.addScaledVector(st.vel, dt);

    // Floor
    if (!st.settling && body.y <= EYE_HEIGHT) {
      body.y = EYE_HEIGHT;
      st.vel.y = 0;
      st.grounded = true;
    }
    // Room walls
    body.x = Math.min(ROOM_HALF, Math.max(-ROOM_HALF, body.x));
    body.z = Math.min(ROOM_HALF, Math.max(-ROOM_HALF, body.z));
    // Pedestal / heart cylinder: push the eye back out radially
    const d = Math.hypot(body.x, body.z);
    if (d < PEDESTAL_RADIUS) {
      if (d < 1e-4) body.set(0, body.y, PEDESTAL_RADIUS);
      else body.set((body.x / d) * PEDESTAL_RADIUS, body.y, (body.z / d) * PEDESTAL_RADIUS);
    }

    // Head-bob while walking on the ground
    const hSpeed = Math.hypot(st.vel.x, st.vel.z);
    if (st.grounded && hSpeed > 0.3) {
      st.bobPhase += dt * hSpeed * 3.2;
      st.bob = Math.sin(st.bobPhase) * BOB_AMPLITUDE * Math.min(1, hSpeed / WALK);
    } else {
      st.bob *= 1 - a;
    }
    camera.position.set(body.x, body.y + st.bob, body.z);

  });

  return null;
}
