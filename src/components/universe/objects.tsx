"use client";

import { useMemo, useRef } from "react";
import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { GalaxyPlacement, PlanetPlacement, SystemPlacement } from "./layout";
import type { UniversePlanet } from "./types";

/** Radial glow sprite, generated once on the client. */
export function useGlowTexture() {
  return useMemo(() => {
    if (typeof document === "undefined") return null;
    const size = 128;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.25, "rgba(255,255,255,0.55)");
    gradient.addColorStop(0.55, "rgba(255,255,255,0.16)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);
}

type GalaxyBodyProps = {
  placement: GalaxyPlacement;
  dimmed: boolean;
  active: boolean;
  glow: THREE.Texture | null;
  reducedMotion: boolean;
  onHover: (slug: string | null) => void;
  onOpen: (slug: string) => void;
  showLabel: boolean;
};

export function GalaxyBody({
  placement,
  dimmed,
  active,
  glow,
  reducedMotion,
  onHover,
  onOpen,
  showLabel,
}: GalaxyBodyProps) {
  const group = useRef<THREE.Group>(null);
  const { galaxy, radius, position, tilt, spin } = placement;
  const color = galaxy.color;

  const disc = useMemo(() => {
    const arms = 3;
    const perArm = 460;
    const count = arms * perArm;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const base = new THREE.Color(color);
    for (let arm = 0; arm < arms; arm++) {
      for (let i = 0; i < perArm; i++) {
        const t = i / perArm;
        const r = 2 + t * radius;
        const angle = (arm / arms) * Math.PI * 2 + t * 3.1;
        const spread = 1.6 + t * 3.4;
        const jitterA = (Math.random() - 0.5) * 0.16;
        const jitterR = (Math.random() - 0.5) * spread;
        const index = (arm * perArm + i) * 3;
        positions[index] = Math.cos(angle + jitterA) * (r + jitterR);
        positions[index + 1] = (Math.random() - 0.5) * (1.6 + t * 2.2);
        positions[index + 2] = Math.sin(angle + jitterA) * (r + jitterR);
        const tint = 0.55 + Math.random() * 0.45;
        colors[index] = base.r * tint;
        colors[index + 1] = base.g * tint;
        colors[index + 2] = base.b * tint;
      }
    }
    return { positions, colors, count };
  }, [color, radius]);

  useFrame((_, delta) => {
    if (!group.current || reducedMotion) return;
    group.current.rotation.y += spin * Math.min(delta, 0.1);
  });

  const opacity = dimmed ? 0.14 : 1;
  const coreSize = active ? 2.4 : 1.9;

  return (
    <group position={position} rotation={[tilt, 0, 0]}>
      <group ref={group}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[disc.positions, 3]} />
            <bufferAttribute attach="attributes-color" args={[disc.colors, 3]} />
          </bufferGeometry>
          <pointsMaterial
            size={0.85}
            vertexColors
            transparent
            opacity={dimmed ? 0.16 : 0.62}
            sizeAttenuation
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>

        <mesh
          onPointerOver={(event) => {
            event.stopPropagation();
            onHover(galaxy.slug);
          }}
          onPointerOut={() => onHover(null)}
          onClick={(event) => {
            event.stopPropagation();
            onOpen(galaxy.slug);
          }}
        >
          <sphereGeometry args={[coreSize, 24, 24]} />
          <meshBasicMaterial color={color} transparent opacity={opacity} />
        </mesh>

        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[radius - 0.12, radius + 0.12, 128]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={dimmed ? 0.1 : 0.28}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      </group>

      {glow && (
        <sprite scale={radius * 1.5}>
          <spriteMaterial
            map={glow}
            color={color}
            transparent
            opacity={dimmed ? 0.1 : active ? 0.5 : 0.32}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
      )}

      <Html
        position={[0, radius * 0.72 + 4, 0]}
          center
          zIndexRange={[20, 0]}
          style={{ pointerEvents: "none", display: showLabel ? undefined : "none", opacity: dimmed ? 0.35 : 1 }}
        >
          <div className="flex flex-col items-center gap-0.5 whitespace-nowrap">
            <span
              className="text-[11px] font-semibold uppercase tracking-[0.22em]"
              style={{ color, textShadow: "0 2px 12px rgba(0,0,0,0.85)" }}
            >
              {galaxy.name}
            </span>
            <span className="text-[9px] uppercase tracking-[0.18em] text-white/45">
              {galaxy.planetCount} {galaxy.planetCount === 1 ? "planet" : "planets"}
              {galaxy.systems.length > 0 ? ` · ${galaxy.systems.length} systems` : ""}
            </span>
          </div>
      </Html>
    </group>
  );
}

type SystemProps = {
  placement: SystemPlacement;
  galaxyColor: string;
  dimmed: boolean;
  focused: boolean;
  reducedMotion: boolean;
  selectedSlug: string | null;
  hoveredSlug: string | null;
  matchedSlugs: Set<string> | null;
  glow: THREE.Texture | null;
  onHoverPlanet: (slug: string | null) => void;
  onSelectPlanet: (planet: UniversePlanet) => void;
  onOpenSystem: () => void;
  showLabel: boolean;
};

export function SystemBody({
  placement,
  galaxyColor,
  dimmed,
  focused,
  reducedMotion,
  selectedSlug,
  hoveredSlug,
  matchedSlugs,
  glow,
  onHoverPlanet,
  onSelectPlanet,
  onOpenSystem,
  showLabel,
}: SystemProps) {
  const spinGroup = useRef<THREE.Group>(null);
  const { position, planetOrbit, spin, planets } = placement;

  useFrame((_, delta) => {
    if (!spinGroup.current || reducedMotion) return;
    spinGroup.current.rotation.y += spin * Math.min(delta, 0.1);
  });

  return (
    <group position={position}>
      <mesh
        onClick={(event) => {
          event.stopPropagation();
          onOpenSystem();
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <icosahedronGeometry args={[1.15, 1]} />
        <meshStandardMaterial
          color={galaxyColor}
          emissive={galaxyColor}
          emissiveIntensity={focused ? 1.4 : 0.7}
          roughness={0.4}
          metalness={0.1}
          transparent
          opacity={dimmed ? 0.3 : 1}
        />
      </mesh>

      {glow && (
        <sprite scale={6.5}>
          <spriteMaterial
            map={glow}
            color={galaxyColor}
            transparent
            opacity={dimmed ? 0.12 : focused ? 0.5 : 0.3}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
      )}

      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[planetOrbit - 0.05, planetOrbit + 0.05, 96]} />
        <meshBasicMaterial color={galaxyColor} transparent opacity={dimmed ? 0.06 : 0.16} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>

      <group ref={spinGroup}>
        {planets.map((planet) => (
          <PlanetBody
            key={planet.planet.id}
            placement={planet}
            dimmed={dimmed || (matchedSlugs !== null && !matchedSlugs.has(planet.planet.slug))}
            selected={selectedSlug === planet.planet.slug}
            hovered={hoveredSlug === planet.planet.slug}
            glow={glow}
            onHover={onHoverPlanet}
            onSelect={onSelectPlanet}
          />
        ))}
      </group>

      <Html
        position={[0, -2.6, 0]}
        center
        zIndexRange={[15, 0]}
        style={{ pointerEvents: "none", display: showLabel ? undefined : "none", opacity: dimmed ? 0.4 : 1 }}
      >
        <span className="whitespace-nowrap text-[9px] uppercase tracking-[0.16em] text-white/60">
          {placement.system.name}
        </span>
      </Html>
    </group>
  );
}

type PlanetBodyProps = {
  placement: PlanetPlacement;
  dimmed: boolean;
  selected: boolean;
  hovered: boolean;
  glow: THREE.Texture | null;
  onHover: (slug: string | null) => void;
  onSelect: (planet: UniversePlanet) => void;
};

const SPHERE = new THREE.SphereGeometry(1, 20, 20);

export function PlanetBody({ placement, dimmed, selected, hovered, glow, onHover, onSelect }: PlanetBodyProps) {
  const mesh = useRef<THREE.Mesh>(null);
  const { planet, color, size, local } = placement;
  const emphasis = selected || hovered;

  useFrame((_, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += delta * 0.25;
  });

  return (
    <group position={local}>
      <mesh
        ref={mesh}
        geometry={SPHERE}
        scale={size * (emphasis ? 1.28 : 1)}
        onClick={(event) => {
          event.stopPropagation();
          onSelect(planet);
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          document.body.style.cursor = "pointer";
          onHover(planet.slug);
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
          onHover(null);
        }}
      >
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={dimmed ? 0.15 : 0.45}
          roughness={0.55}
          metalness={0.15}
          transparent
          opacity={dimmed ? 0.28 : 1}
        />
      </mesh>

      {glow && (
        <sprite scale={size * (emphasis ? 5.2 : 3.4)}>
          <spriteMaterial
            map={glow}
            color={color}
            transparent
            opacity={dimmed ? 0.08 : emphasis ? 0.55 : 0.26}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
      )}

      <Html
        position={[0, size + 1.5, 0]}
        center
        zIndexRange={[30, 0]}
        style={{ pointerEvents: "none", display: emphasis ? undefined : "none" }}
      >
        <span className="whitespace-nowrap rounded-full border border-white/15 bg-black/70 px-2 py-0.5 text-[10px] font-medium text-white shadow-lg backdrop-blur">
          {planet.name}
        </span>
      </Html>
    </group>
  );
}
