"use client";
/* eslint-disable react-hooks/immutability -- instance matrices and curve points are mutated imperatively inside useFrame */

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { Box3, CatmullRomCurve3, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, SphereGeometry, Vector3 } from "three";

/** Waypoints are part ids in the order blood passes them; blue = oxygen-poor, red = oxygen-rich. */
export const FLOW_PATHS = [
  { color: "#2563eb", ids: ["superior_vena_cava", "right_atrium", "tricuspid_valve", "right_ventricle", "pulmonary_valve", "pulmonary_trunk", "left_pulmonary_artery"] },
  { color: "#2563eb", ids: ["inferior_vena_cava", "right_atrium", "tricuspid_valve", "right_ventricle", "pulmonary_valve", "pulmonary_trunk", "right_pulmonary_artery"] },
  { color: "#dc2626", ids: ["left_pulmonary_veins", "left_atrium", "mitral_valve", "left_ventricle", "aortic_valve", "aorta"] },
  { color: "#dc2626", ids: ["right_pulmonary_veins", "left_atrium", "mitral_valve", "left_ventricle", "aortic_valve", "aorta"] },
];
const PER_PATH = 36;
const SPEED = 0.11; // path lengths per second
const BPM = 72;
const GEO = new SphereGeometry(0.022, 10, 8);
const M = new Matrix4();
const P = new Vector3();

/** Particles stream along each path; waypoints track the live (possibly exploded) part positions every frame. */
export function BloodFlow({ parts }: { parts: { id: string; mesh: Mesh }[] }) {
  const groupRef = useRef<Group>(null);
  const streams = useMemo(() => {
    const byId = new Map(parts.map((p) => [p.id, p.mesh]));
    return FLOW_PATHS.map(({ color, ids }) => {
      const meshes = ids.map((id) => byId.get(id)).filter((m): m is Mesh => !!m);
      // Geometry bounds centre in mesh space, so the stream runs through each part even if its origin is off-centre.
      const centres = meshes.map((m) => (m.geometry.boundingBox ?? (m.geometry.computeBoundingBox(), m.geometry.boundingBox ?? new Box3())).getCenter(new Vector3()));
      const curve = new CatmullRomCurve3(meshes.map(() => new Vector3()), false, "centripetal");
      const mat = new MeshBasicMaterial({ color, transparent: true, opacity: 0.9, depthTest: false, toneMapped: false });
      const inst = new InstancedMesh(GEO, mat, PER_PATH);
      inst.renderOrder = 10; // drawn over the walls so the direction stays readable inside the heart
      inst.frustumCulled = false;
      return { meshes, centres, curve, inst };
    }).filter((s) => s.meshes.length >= 2);
  }, [parts]);
  useEffect(() => () => streams.forEach((s) => ((s.inst.material as MeshBasicMaterial).dispose(), s.inst.dispose())), [streams]);

  useFrame(({ clock }) => {
    const group = groupRef.current;
    if (!group) return;
    const time = clock.elapsedTime;
    const beat = 1 + 0.25 * Math.max(0, Math.sin(time * ((2 * Math.PI * BPM) / 60))); // particles swell on each beat
    for (const s of streams) {
      s.meshes.forEach((m, i) => group.worldToLocal(m.localToWorld(s.curve.points[i].copy(s.centres[i]))));
      for (let i = 0; i < PER_PATH; i++) {
        const t = (i / PER_PATH + time * SPEED) % 1;
        const size = beat * Math.min(1, t * 10, (1 - t) * 10); // fade in at the source, out at the exit
        s.curve.getPoint(t, P);
        s.inst.setMatrixAt(i, M.makeScale(size, size, size).setPosition(P));
      }
      s.inst.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      {streams.map((s, i) => (
        <primitive key={i} object={s.inst} />
      ))}
    </group>
  );
}
