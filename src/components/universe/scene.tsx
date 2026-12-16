"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr, OrbitControls, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { buildLayout, type GalaxyPlacement, type UniverseLayout } from "./layout";
import { GalaxyBody, PlanetBody, SystemBody, useGlowTexture } from "./objects";
import type { UniverseData, UniverseFocus, UniversePlanet } from "./types";

export type UniverseSceneProps = {
  data: UniverseData;
  focus: UniverseFocus;
  selectedSlug: string | null;
  hoveredSlug: string | null;
  matchedSlugs: Set<string> | null;
  reducedMotion: boolean;
  /** 1 = framed distance; >1 pulls back, <1 moves in. */
  zoom: number;
  onHoverPlanet: (slug: string | null) => void;
  onSelectPlanet: (planet: UniversePlanet) => void;
  onFocusGalaxy: (slug: string) => void;
  onFocusSystem: (galaxySlug: string, systemId: string) => void;
  onBack: () => void;
};

type ControlsLike = {
  target: THREE.Vector3;
  update: () => void;
  enabled: boolean;
};

function frameFor(layout: UniverseLayout, focus: UniverseFocus, aspect: number, zoom: number) {
  const safeAspect = Math.min(1.35, Math.max(0.58, aspect));
  if (focus.level !== "universe") {
    const galaxy = layout.byGalaxy.get(focus.galaxySlug);
    if (galaxy) {
      if (focus.level === "galaxy") {
        const distance = (Math.max(galaxy.radius * (safeAspect < 0.8 ? 2.4 : 3.4), safeAspect < 0.8 ? 58 : 82) / safeAspect) * zoom;
        return {
          position: new THREE.Vector3(galaxy.position[0], galaxy.position[1] + distance * 0.52, galaxy.position[2] + distance * 0.86),
          target: new THREE.Vector3(galaxy.position[0], galaxy.position[1], galaxy.position[2]),
          min: galaxy.radius * 1.05,
          max: galaxy.radius * 7,
        };
      }
      const system = galaxy.systems.find((s) => s.system.id === focus.systemId);
      const offset = system?.position ?? [0, 0, 0];
      const target = new THREE.Vector3(
        galaxy.position[0] + offset[0],
        galaxy.position[1] + offset[1],
        galaxy.position[2] + offset[2],
      );
      const distance = (Math.max(24, (system?.planetOrbit ?? 7) * 3.4) / safeAspect) * zoom;
      return {
        position: target.clone().add(new THREE.Vector3(0, distance * 0.45, distance * 0.9)),
        target,
        min: 7,
        max: 150,
      };
    }
  }
  // Fit the whole field: the outermost galaxy ring plus its disc, at this aspect.
  const halfFov = Math.tan((52 * Math.PI) / 360);
  const distance = (320 / (halfFov * Math.min(1, safeAspect))) * (safeAspect < 0.8 ? 0.92 : 1) * zoom;
  return {
    position: new THREE.Vector3(0, distance * 0.55, distance * 0.85),
    target: new THREE.Vector3(0, 0, 0),
    min: distance * 0.5,
    max: distance * 2.4,
  };
}

function focusKey(focus: UniverseFocus) {
  if (focus.level === "universe") return "universe";
  if (focus.level === "galaxy") return `galaxy:${focus.galaxySlug}`;
  return `system:${focus.galaxySlug}:${focus.systemId}`;
}

function CameraRig({
  layout,
  focus,
  reducedMotion,
  zoom,
}: {
  layout: UniverseLayout;
  focus: UniverseFocus;
  reducedMotion: boolean;
  zoom: number;
}) {
  const { camera, size } = useThree();
  const controls = useRef<ControlsLike | null>(null);
  const traveling = useRef(true);
  const aspect = size.width / Math.max(size.height, 1);
  const key = focusKey(focus);
  const frame = useMemo(() => frameFor(layout, focus, aspect, zoom), [layout, focus, aspect, zoom]);

  useEffect(() => {
    traveling.current = true;
  }, [key]);

  useFrame((_, delta) => {
    if (!traveling.current) return;
    const t = reducedMotion ? 1 : 1 - Math.exp(-4.2 * Math.min(delta, 0.08));
    camera.position.lerp(frame.position, t);
    if (controls.current) controls.current.target.lerp(frame.target, t);
    if (camera.position.distanceTo(frame.position) < 0.8) traveling.current = false;
  });

  return (
    <OrbitControls
      ref={controls as never}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.08}
      rotateSpeed={0.55}
      zoomSpeed={0.65}
      minDistance={frame.min}
      maxDistance={frame.max}
      autoRotate={!reducedMotion && focus.level === "universe"}
      autoRotateSpeed={0.16}
      onStart={() => {
        traveling.current = false;
      }}
    />
  );
}

function Starfield({ reducedMotion, count = 1500 }: { reducedMotion: boolean; count?: number }) {
  const group = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 420 + Math.random() * 780;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      array[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      array[i * 3 + 1] = radius * Math.cos(phi) * 0.55;
      array[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    return array;
  }, [count]);

  useFrame((_, delta) => {
    if (reducedMotion || !group.current) return;
    group.current.rotation.y += delta * 0.004;
  });

  return (
    <points ref={group}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={1.5} color="#cbd5e1" transparent opacity={0.75} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function Nebulae({ galaxies, glow }: { galaxies: GalaxyPlacement[]; glow: THREE.Texture | null }) {
  if (!glow) return null;
  return (
    <group>
      {galaxies.map((placement) => (
        <sprite key={`nebula-${placement.galaxy.id}`} position={placement.position} scale={placement.radius * 7}>
          <spriteMaterial
            map={glow}
            color={placement.galaxy.color}
            transparent
            opacity={0.07}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
      ))}
    </group>
  );
}

function GalaxyField(props: UniverseSceneProps & { layout: UniverseLayout; glow: THREE.Texture | null }) {
  const { layout, focus, glow, reducedMotion, matchedSlugs } = props;
  const level = focus.level;
  const { size } = useThree();
  // Constant-size labels collide once the field shrinks on a phone; there they
  // appear only for the galaxy you are in.
  const wide = size.width >= 760;

  return (
    <group>
      <Nebulae galaxies={layout.galaxies} glow={glow} />
      {layout.galaxies.map((placement) => {
        const active = level !== "universe" && "galaxySlug" in focus && focus.galaxySlug === placement.galaxy.slug;
        const dimmed = level !== "universe" && !active;
        return (
          <group key={placement.galaxy.id}>
            <GalaxyBody
              placement={placement}
              dimmed={dimmed}
              active={active}
              glow={glow}
              reducedMotion={reducedMotion}
              onHover={(slug) => {
                document.body.style.cursor = slug ? "pointer" : "auto";
              }}
              onOpen={(slug) => props.onFocusGalaxy(slug)}
              showLabel={wide && (level === "universe" || !active)}
            />

            {active && (
              <group position={placement.position}>
                {placement.systems.map((system) => (
                  <SystemBody
                    key={system.system.id}
                    placement={system}
                    galaxyColor={placement.galaxy.color}
                    dimmed={false}
                    focused={focus.level === "system" && focus.systemId === system.system.id}
                    reducedMotion={reducedMotion}
                    selectedSlug={props.selectedSlug}
                    hoveredSlug={props.hoveredSlug}
                    matchedSlugs={matchedSlugs}
                    glow={glow}
                    onHoverPlanet={props.onHoverPlanet}
                    onSelectPlanet={props.onSelectPlanet}
                    onOpenSystem={() => props.onFocusSystem(placement.galaxy.slug, system.system.id)}
                    showLabel={wide && (focus.level !== "system" || focus.systemId === system.system.id)}
                  />
                ))}

                {placement.drift.length > 0 && (
                  <group>
                    <mesh rotation={[-Math.PI / 2, 0, 0]}>
                      <ringGeometry args={[placement.driftOrbit - 0.05, placement.driftOrbit + 0.05, 128]} />
                      <meshBasicMaterial
                        color={placement.galaxy.color}
                        transparent
                        opacity={0.08}
                        side={THREE.DoubleSide}
                        depthWrite={false}
                      />
                    </mesh>
                    {placement.drift.map((planet) => (
                      <PlanetBody
                        key={planet.planet.id}
                        placement={planet}
                        dimmed={matchedSlugs !== null && !matchedSlugs.has(planet.planet.slug)}
                        selected={props.selectedSlug === planet.planet.slug}
                        hovered={props.hoveredSlug === planet.planet.slug}
                        glow={glow}
                        onHover={props.onHoverPlanet}
                        onSelect={props.onSelectPlanet}
                      />
                    ))}
                  </group>
                )}
              </group>
            )}
          </group>
        );
      })}
    </group>
  );
}

export function UniverseScene(props: UniverseSceneProps) {
  const layout = useMemo(() => buildLayout(props.data), [props.data]);
  const glow = useGlowTexture();
  const [dpr, setDpr] = useState(1.6);

  return (
    <Canvas
      dpr={[1, dpr]}
      camera={{ position: [0, 150, 320], fov: 52, near: 0.5, far: 3200 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onPointerMissed={() => props.onBack()}
      style={{ position: "absolute", inset: 0 }}
    >
      <PerformanceMonitor
        onDecline={() => setDpr(1)}
        onIncline={() => setDpr((current) => (current < 1.6 ? 1.6 : current))}
      />
      <AdaptiveDpr pixelated />
      <color attach="background" args={["#05060b"]} />
      <fog attach="fog" args={["#05060b", 900, 2600]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[180, 260, 220]} intensity={1.2} color="#dbeafe" />
      <directionalLight position={[-200, -120, -180]} intensity={0.4} color="#8b5cf6" />
      <Starfield reducedMotion={props.reducedMotion} />
      <CameraRig layout={layout} focus={props.focus} reducedMotion={props.reducedMotion} zoom={props.zoom} />
      <GalaxyField {...props} layout={layout} glow={glow} />
    </Canvas>
  );
}
