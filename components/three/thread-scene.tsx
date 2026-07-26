"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function GoldThread() {
  const group = useRef<THREE.Group>(null);

  const curve = useMemo(() => {
    const points = [
      new THREE.Vector3(-2.4, 1.6, 0),
      new THREE.Vector3(-1, 0.4, 0.6),
      new THREE.Vector3(0.2, 1.2, -0.4),
      new THREE.Vector3(1.4, -0.6, 0.3),
      new THREE.Vector3(2.6, 0.8, -0.2),
    ];
    return new THREE.CatmullRomCurve3(points);
  }, []);

  const tubeGeometry = useMemo(() => new THREE.TubeGeometry(curve, 120, 0.014, 8, false), [curve]);

  const particles = useMemo(() => {
    const count = 60;
    const positions = new Float32Array(count * 3);
    // Deterministic pseudo-random (avoids calling Math.random during render)
    let seed = 42;
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.5) * 6;
      positions[i * 3 + 1] = (rand() - 0.5) * 4;
      positions[i * 3 + 2] = (rand() - 0.5) * 3;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = Math.sin(t * 0.08) * 0.25;
    group.current.rotation.x = Math.cos(t * 0.06) * 0.08;
    group.current.position.y = Math.sin(t * 0.3) * 0.08;
  });

  return (
    <group ref={group}>
      <mesh geometry={tubeGeometry}>
        <meshStandardMaterial color="#C6A05C" emissive="#7a5e2c" emissiveIntensity={0.4} roughness={0.35} metalness={0.7} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#E4CB98" size={0.02} sizeAttenuation transparent opacity={0.65} />
      </points>
    </group>
  );
}

/**
 * Ambient, decorative 3D signature for the hero. Kept intentionally quiet —
 * a single slow-drifting thread and a scatter of gold dust, not a showpiece
 * that competes with the headline.
 */
export function ThreadScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.2], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.6]}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 3, 3]} intensity={1.2} color="#E4CB98" />
      <GoldThread />
    </Canvas>
  );
}
