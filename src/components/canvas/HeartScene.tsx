"use client";

import { ContactShadows, Environment, Lightformer, PointerLockControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef } from "react";
import { Vector3 } from "three";
import { useAnatomyStore } from "@/store/useAnatomyStore";
import { HeartModel } from "./HeartModel";
import { OrbitRig } from "./OrbitRig";
import { EYE_HEIGHT, FOV_MAX, Player } from "./Player";
import { SpatialVoice } from "./SpatialVoice";

const BG = "#f4f4f6";
const FLOOR = "#e6e6ea";
const HEART_Y = EYE_HEIGHT; // assembly centre at eye level
const HEART_CENTER = new Vector3(0, HEART_Y, 0);
const setLocked = (locked: boolean) => useAnatomyStore.setState({ locked });
const setZoom = (zoom: number) => useAnatomyStore.setState({ zoom });
// shortcut: a single mouse event this large while locked is a Chrome/Windows glitch, not a hand movement. A very fast
// flick on a high-DPI mouse at a low polling rate could come close; raise it if real turns get swallowed.
const MAX_MOUSE_STEP = 400;
/** Drops glitch deltas before PointerLockControls (a document listener) turns them into a sudden camera snap. */
function dropMouseSpikes(e: MouseEvent) {
  if (document.pointerLockElement && (Math.abs(e.movementX) > MAX_MOUSE_STEP || Math.abs(e.movementY) > MAX_MOUSE_STEP)) e.stopImmediatePropagation();
}

export function HeartScene() {
  const locked = useAnatomyStore((s) => s.locked);
  const pointer = useAnatomyStore((s) => !s.locked && !!s.hoveredId);
  const down = useRef({ x: 0, y: 0 });
  useEffect(() => {
    window.addEventListener("mousemove", dropMouseSpikes, { capture: true }); // window capture runs before any document listener
    return () => window.removeEventListener("mousemove", dropMouseSpikes, { capture: true });
  }, []);
  // A free-cursor click on a part selects it; a click that ends an orbit drag does not.
  const onSceneClick = (e: React.MouseEvent) => {
    const { locked, hoveredId, focus } = useAnatomyStore.getState();
    if (locked || !hoveredId || Math.hypot(e.clientX - down.current.x, e.clientY - down.current.y) > 5) return;
    focus(hoveredId);
  };
  return (
    <div
      id="scene"
      className={`absolute inset-0 ${pointer ? "cursor-pointer" : "cursor-grab active:cursor-grabbing"}`}
      onPointerDownCapture={(e) => (down.current = { x: e.clientX, y: e.clientY })}
      onClickCapture={onSceneClick}
      onContextMenu={(e) => e.preventDefault()}
    >
      <Canvas camera={{ position: [0, EYE_HEIGHT, 4.2], rotation: [0, 0, 0], fov: FOV_MAX, near: 0.03, far: 100 }} dpr={[1, 2]}>
        <color attach="background" args={[BG]} />
        <fog attach="fog" args={[BG, 12, 30]} />

        {/* Explicit rotation stops R3F from aiming the default camera at the floor origin; eye looks level at the heart. */}
        {/* Balanced studio rig: hemisphere fill + key / fill / rim */}
        <hemisphereLight args={["#ffffff", FLOOR, 0.9]} />
        <directionalLight position={[3, 6, 4]} intensity={2.0} />
        <directionalLight position={[-4, 3, 2]} intensity={0.7} color="#f2f2f5" />
        <directionalLight position={[0, 4, -5]} intensity={1.1} color="#fff4e0" />

        {/* Local light-former environment: soft reflections, no network fetch */}
        <Environment resolution={256} environmentIntensity={0.5}>
          <Lightformer form="rect" intensity={2} position={[0, 4, 0]} rotation-x={Math.PI / 2} scale={[8, 8, 1]} />
          <Lightformer form="rect" intensity={1} position={[-5, 1.5, 0]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
          <Lightformer form="rect" intensity={1} position={[5, 1.5, 0]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} />
        </Environment>

        <group position={[0, HEART_Y, 0]}>
          <Suspense fallback={null}>
            <HeartModel />
          </Suspense>
        </group>

        {/* Matte studio floor + minimalist pedestal ring */}
        <mesh rotation-x={-Math.PI / 2}>
          <planeGeometry args={[60, 60]} />
          <meshStandardMaterial color={FLOOR} roughness={0.85} metalness={0} />
        </mesh>
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[1.05, 1.1, 0.04, 96]} />
          <meshStandardMaterial color="#ededf0" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.042, 0]} rotation-x={-Math.PI / 2}>
          <torusGeometry args={[1.05, 0.012, 12, 128]} />
          <meshStandardMaterial color="#b4b4bc" roughness={0.5} />
        </mesh>
        <ContactShadows position={[0, 0.045, 0]} scale={8} blur={2.6} opacity={0.35} far={2.5} />

        {/* Click-to-lock is off (a nonexistent selector): canvas drags orbit; the HUD pill button requests the lock on the canvas. */}
        <PointerLockControls selector="#no-click-to-lock" onLock={() => setLocked(true)} onUnlock={() => setLocked(false)} />
        <Player enabled={locked} onZoom={setZoom} />
        <OrbitRig enabled={!locked} home={HEART_CENTER} />
        <SpatialVoice />
      </Canvas>
    </div>
  );
}
