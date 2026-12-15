"use client";

import { Canvas } from "@react-three/fiber";
import { Billboard, Cloud, Clouds } from "@react-three/drei";
import { useMemo } from "react";
import * as THREE from "three";
import type { Palette } from "./palette";

/**
 * Technique 3: @react-three/drei's volumetric <Clouds>.
 * Each cloud is dozens of soft, semi-transparent sprites arranged in 3D and lit by the scene's
 * lights, so the side facing the sun picks up its colour. The sun is a glowing disc with a
 * large soft halo behind it. The cloud texture is served from /textures/cloud.png.
 */
function glowTexture(inner: string, glow: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  // fade to a transparent version of the glow colour (not transparent black, which leaves a grey ring)
  grad.addColorStop(0, inner);
  grad.addColorStop(0.18, inner);
  grad.addColorStop(0.32, glow + "99");
  grad.addColorStop(1, glow + "00");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function Sun({ palette }: { palette: Palette }) {
  const tex = useMemo(() => glowTexture(palette.sunCore, palette.sunGlow), [palette.sunCore, palette.sunGlow]);
  // map the palette's 0..1 position onto the visible plane at z = -6
  const x = (palette.sun.x - 0.5) * 30;
  const y = (0.5 - palette.sun.y) * 14;
  return (
    <Billboard position={[x, y, -6]}>
      <mesh>
        <planeGeometry args={[9, 9]} />
        <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
      </mesh>
    </Billboard>
  );
}

export default function DreiClouds({ palette }: { palette: Palette }) {
  const still = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const speed = still ? 0 : 0.12;
  const sunPos: [number, number, number] = [(palette.sun.x - 0.5) * 30, (0.5 - palette.sun.y) * 14, -2];

  return (
    <Canvas camera={{ position: [0, 0, 20], fov: 45 }} dpr={[1, 1.5]} aria-hidden="true">
      <color attach="background" args={[palette.sky]} />
      <ambientLight intensity={4.5} color={palette.light} />
      <directionalLight position={sunPos} intensity={3} color={palette.sunGlow} />
      <Sun palette={palette} />
      <Clouds material={THREE.MeshLambertMaterial} texture="/textures/cloud.png" limit={400}>
        <Cloud seed={2} segments={24} bounds={[3, 0.8, 0.6]} volume={3} position={[-13, 0.8, 0]} color={palette.light} speed={speed} opacity={0.9} growth={4} />
        <Cloud seed={5} segments={18} bounds={[2.4, 0.6, 0.6]} volume={2.4} position={[-1, 3.8, -1]} color={palette.light} speed={speed} opacity={0.85} growth={3} />
        <Cloud seed={9} segments={22} bounds={[3, 0.7, 0.6]} volume={2.8} position={[11, -2.4, 0.5]} color={palette.light} speed={speed} opacity={0.9} growth={4} />
      </Clouds>
    </Canvas>
  );
}
