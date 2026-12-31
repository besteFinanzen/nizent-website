"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sfx } from "@/lib/audio";
import { settings } from "@/lib/settings";

/*
 * The Nizent logo, rebuilt piece by piece from RealLogo.svg (1080x1080).
 * Each polygon is extruded around its own centroid so the eight pieces can
 * assemble on load and still meet flush at rest. The cube lives inside a
 * bounded canvas and is turned by dragging; no scroll choreography.
 */

const CX = 540;
const CY = 540;
const DEPTH = 18;
const BASE_SCALE = 0.0032;

type Pt = [number, number];

interface PieceDef {
  pts: Pt[];
  color: string;
  emissive: string;
}

const PIECES: PieceDef[] = [
  // Left column, lower block (dark)
  { pts: [[86.67, 854.99], [286.67, 739.52], [286.67, 929.52], [86.67, 1044.99]], color: "#0b3f60", emissive: "#062033" },
  // Left column, upper block (dark)
  { pts: [[87, 245], [287, 360.46], [287, 660.46], [87, 775.93]], color: "#0b3f60", emissive: "#062033" },
  // Left top cap (medium)
  { pts: [[87, 245], [287, 129.52], [287, 360.46]], color: "#1b5676", emissive: "#093049" },
  // Upper diagonal band (medium)
  { pts: [[287, 129.52], [726.67, 383.55], [726.67, 614.49], [287, 360.46]], color: "#1b5676", emissive: "#093049" },
  // Right top cap (medium)
  { pts: [[993.33, 225.01], [793.33, 340.48], [793.33, 150.48], [993.33, 35.01]], color: "#1b5676", emissive: "#093049" },
  // Right column, upper block (medium)
  { pts: [[993.33, 835.01], [793.33, 719.54], [793.33, 419.54], [993.33, 304.07]], color: "#1b5676", emissive: "#093049" },
  // Right bottom cap (dark)
  { pts: [[993.33, 835.01], [793.33, 950.48], [793.33, 719.54]], color: "#0b3f60", emissive: "#062033" },
  // Lower diagonal band (dark)
  { pts: [[794, 950.48], [354, 696.45], [354, 465.51], [794, 719.54]], color: "#0b3f60", emissive: "#062033" },
];

export interface CubeControl {
  yaw: number;
  pitch: number;
}

// smoothed audio energy, sampled once per frame (read by the pieces)
export const frameLevel = { bass: 0, mid: 0, high: 0 };

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function Piece({
  def,
  index,
  intro,
}: {
  def: PieceDef;
  index: number;
  intro: { current: { t: number; reduced: boolean } };
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const edgeRef = useRef<THREE.LineSegments>(null);
  const matRef = useRef<THREE.MeshStandardMaterial>(null);
  const edgeMatRef = useRef<THREE.LineBasicMaterial>(null);

  const { geometry, edges, center, dir, tumble } = useMemo(() => {
    // Piece points relative to the logo centre, then its own centroid.
    const local = def.pts.map(([x, y]) => [x - CX, -(y - CY)] as Pt);
    const cx = local.reduce((a, p) => a + p[0], 0) / local.length;
    const cy = local.reduce((a, p) => a + p[1], 0) / local.length;
    const centered = local.map(([x, y]) => [x - cx, y - cy] as Pt);

    const shape = new THREE.Shape();
    shape.moveTo(centered[0][0], centered[0][1]);
    for (let i = 1; i < centered.length; i++) shape.lineTo(centered[i][0], centered[i][1]);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: false });
    // Shape coords are already centroid-relative; only centre the extrusion depth.
    geo.translate(0, 0, -DEPTH / 2);

    const edgeGeo = new THREE.EdgesGeometry(geo, 10);

    // Explode / assemble direction: away from the logo centre, alternating z.
    const len = Math.hypot(cx, cy) || 1;
    const dir = new THREE.Vector3(cx / len, cy / len, index % 2 === 0 ? 0.5 : -0.5);

    const tumble = {
      x: ((index % 3) - 1) * 0.55,
      y: ((index % 4) - 1.5) * 0.4,
      z: (index % 2 === 0 ? 1 : -1) * 0.45,
      phase: index * 1.13,
    };

    return { geometry: geo, edges: edgeGeo, center: new THREE.Vector3(cx, cy, 0), dir, tumble };
  }, [def, index]);

  useFrame(() => {
    const mesh = meshRef.current;
    const edge = edgeRef.current;
    if (!mesh || !edge) return;
    const { t, reduced } = intro.current;

    // Each piece joins in sequence during the first ~1.1 seconds.
    const raw = reduced ? 1 : clamp01((t - index * 0.035) / 0.9);
    const eased = 1 - Math.pow(1 - raw, 3);
    const spread = 1 - eased;
    const dist = spread * 130;

    const bob = reduced ? 0 : Math.sin(t * 0.55 + tumble.phase) * 1.7;

    mesh.position.set(
      center.x + dir.x * dist,
      center.y + dir.y * dist + bob,
      dir.z * dist
    );
    mesh.rotation.set(
      spread * tumble.x,
      spread * tumble.y,
      spread * tumble.z
    );

    edge.position.copy(mesh.position);
    edge.rotation.copy(mesh.rotation);

    if (matRef.current) {
      matRef.current.emissiveIntensity =
        settings.visuals.cube.emissiveBase + frameLevel.bass * settings.visuals.cube.emissiveBoost;
    }
    if (edgeMatRef.current) {
      edgeMatRef.current.opacity =
        settings.visuals.cube.edgeOpacityBase + frameLevel.high * settings.visuals.cube.edgeOpacityBoost;
    }
  });

  return (
    <>
      <mesh ref={meshRef} geometry={geometry}>
        <meshStandardMaterial
          ref={matRef}
          color={def.color}
          emissive={def.emissive}
          emissiveIntensity={0.35}
          metalness={0.18}
          roughness={0.5}
          flatShading
        />
      </mesh>
      <lineSegments ref={edgeRef} geometry={edges}>
        <lineBasicMaterial ref={edgeMatRef} color="#8fb0c2" transparent opacity={0.35} />
      </lineSegments>
    </>
  );
}

export default function IsometricCube({
  control,
  reduced = false,
  offsetX = 0,
}: {
  control: { current: CubeControl };
  reduced?: boolean;
  offsetX?: number;
}) {
  const rig = useRef<THREE.Group>(null);
  const cur = useRef({ yaw: -0.32, pitch: -0.12 });
  const intro = useRef({ t: 0, reduced });

  useFrame((state) => {
    const g = rig.current;
    if (!g) return;
    const t = reduced ? 0 : state.clock.elapsedTime;
    intro.current.t = t;
    intro.current.reduced = reduced;

    const lv = sfx.level();
    frameLevel.bass = lv.bass;
    frameLevel.mid = lv.mid;
    frameLevel.high = lv.high;

    const target = control.current;
    const k = reduced ? 1 : 0.12;
    cur.current.yaw += (target.yaw - cur.current.yaw) * k;
    cur.current.pitch += (target.pitch - cur.current.pitch) * k;

    const idleYaw = reduced ? 0 : Math.sin(t * 0.3) * 0.11;
    const idlePitch = reduced ? 0 : Math.sin(t * 0.23) * 0.045;

    g.rotation.y = cur.current.yaw + idleYaw;
    g.rotation.x = cur.current.pitch + idlePitch;
    g.rotation.z = reduced ? 0 : Math.sin(t * 0.17) * 0.012;

    const bobY = reduced ? 0 : Math.sin(t * 0.68) * 0.035;
    g.position.set(offsetX, bobY, 0);

    // Subtle sound reaction; zero when sound is off.
    const pulse = 1 + lv.bass * 0.012;
    g.scale.setScalar(BASE_SCALE * pulse);
  });

  return (
    <group ref={rig}>
      {PIECES.map((def, i) => (
        <Piece key={i} def={def} index={i} intro={intro} />
      ))}
    </group>
  );
}
