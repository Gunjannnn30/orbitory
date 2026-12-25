"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";
import type { CompanyBook } from "@/content/types";

export type JourneyStage = "universe" | "galaxy" | "solar";

interface PlanetSystemSceneProps {
  books: CompanyBook[];
  stage: JourneyStage;
  selectedSlug: string | null;
  reducedMotion: boolean;
  starColor?: string;
  starCoreColor?: string;
  onSelectBook: (slug: string) => void;
}

function createGlowTexture(innerHex: string) {
  if (typeof document === "undefined") return null;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const color = new THREE.Color(innerHex);
  const r = Math.round(color.r * 255);
  const g = Math.round(color.g * 255);
  const b = Math.round(color.b * 255);
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, `rgba(255,248,225,1)`);
  grad.addColorStop(0.22, `rgba(${r},${g},${b},0.65)`);
  grad.addColorStop(0.52, `rgba(${r},${g},${b},0.16)`);
  grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function getPlanetPos(book: CompanyBook, elapsed: number, reducedMotion: boolean) {
  const angle = book.visual.startAngle + (reducedMotion ? 0 : elapsed * book.visual.orbitSpeed);
  return new THREE.Vector3(
    Math.cos(angle) * book.visual.orbitRadius,
    Math.sin(angle * 2) * 0.4,
    Math.sin(angle) * book.visual.orbitRadius,
  );
}

function GalaxySpiral({ visible, reducedMotion }: { visible: boolean; reducedMotion: boolean }) {
  const ref = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const count = 2600;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const warm = new THREE.Color("#f6c478");
    const amber = new THREE.Color("#f97316");
    const teal = new THREE.Color("#2dd4bf");
    const indigo = new THREE.Color("#6366f1");

    for (let i = 0; i < count; i++) {
      const arm = i % 4;
      const t = Math.pow(Math.random(), 0.78);
      const radius = 3.5 + t * 56;
      const spin = (arm / 4) * Math.PI * 2 + t * 3.8;
      const scatter = (Math.random() - 0.5) * (2.6 + t * 9.5);
      positions[i * 3] = Math.cos(spin) * radius + scatter;
      positions[i * 3 + 1] = (Math.random() - 0.5) * (1.8 + (1 - t) * 4.5);
      positions[i * 3 + 2] = Math.sin(spin) * radius + (Math.random() - 0.5) * (2.6 + t * 9.5);

      const mix = new THREE.Color();
      if (t < 0.25) mix.lerpColors(warm, amber, t / 0.25);
      else if (t < 0.65) mix.lerpColors(amber, teal, (t - 0.25) / 0.4);
      else mix.lerpColors(teal, indigo, (t - 0.65) / 0.35);

      const brightness = 0.5 + Math.random() * 0.5;
      colors[i * 3] = mix.r * brightness;
      colors[i * 3 + 1] = mix.g * brightness;
      colors[i * 3 + 2] = mix.b * brightness;
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return g;
  }, []);

  useFrame((_, delta) => {
    if (ref.current && !reducedMotion) {
      ref.current.rotation.y += delta * 0.018;
    }
  });

  return (
    <points ref={ref} geometry={geometry} visible={visible}>
      <pointsMaterial
        size={0.45}
        vertexColors
        transparent
        opacity={0.78}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function OrbitRing({ radius, active }: { radius: number; active: boolean }) {
  const geo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const segs = 128;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [radius]);

  return (
    <lineLoop geometry={geo}>
      <lineBasicMaterial
        color={active ? "#f6c478" : "#64748b"}
        transparent
        opacity={active ? 0.55 : 0.2}
      />
    </lineLoop>
  );
}

function PlanetNode({
  book,
  elapsedRef,
  selected,
  reducedMotion,
  onSelect,
}: {
  book: CompanyBook;
  elapsedRef: React.MutableRefObject<number>;
  selected: boolean;
  reducedMotion: boolean;
  onSelect: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const glowTex = useMemo(() => createGlowTexture(book.visual.color), [book.visual.color]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const pos = getPlanetPos(book, elapsedRef.current, reducedMotion);
    groupRef.current.position.copy(pos);
    if (sphereRef.current && !reducedMotion) {
      sphereRef.current.rotation.y += delta * 0.22;
    }
  });

  const scale = selected ? 1.24 : 1;

  return (
    <group ref={groupRef} scale={scale}>
      {glowTex && (
        <sprite scale={[book.visual.planetSize * 4.4, book.visual.planetSize * 4.4, 1]}>
          <spriteMaterial
            map={glowTex}
            transparent
            opacity={selected ? 0.9 : 0.45}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
      )}
      <mesh
        ref={sphereRef}
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <sphereGeometry args={[book.visual.planetSize, 40, 40]} />
        <meshStandardMaterial
          color={book.visual.color}
          emissive={book.visual.secondaryColor}
          emissiveIntensity={selected ? 0.7 : 0.35}
          roughness={0.48}
          metalness={0.12}
        />
      </mesh>
      {book.visual.ring && (
        <mesh rotation={[Math.PI * 0.42, 0.2, 0]}>
          <ringGeometry args={[book.visual.planetSize * 1.4, book.visual.planetSize * 1.98, 64]} />
          <meshBasicMaterial
            color={book.visual.ringColor ?? "#fed7aa"}
            side={THREE.DoubleSide}
            transparent
            opacity={0.55}
          />
        </mesh>
      )}
    </group>
  );
}

function SolarSystemWorld({
  books,
  stage,
  selectedSlug,
  reducedMotion,
  starColor = "#f59e0b",
  starCoreColor = "#fef3c7",
  onSelectBook,
}: PlanetSystemSceneProps) {
  const { camera } = useThree();
  const controlsRef = useRef<{ target: THREE.Vector3; update: () => void } | null>(null);
  const elapsedRef = useRef(0);
  const sunGlow = useMemo(() => createGlowTexture(starColor), [starColor]);

  const maxOrbit = useMemo(
    () => Math.max(...books.map((b) => b.visual.orbitRadius), 27),
    [books],
  );
  const targetCam = useMemo(() => new THREE.Vector3(0, 26, 56), []);
  const targetLook = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!reducedMotion) elapsedRef.current += dt;

    if (selectedSlug && stage === "solar") {
      const book = books.find((b) => b.slug === selectedSlug);
      if (book) {
        const pos = getPlanetPos(book, elapsedRef.current, reducedMotion);
        targetLook.copy(pos);
        const offsetDir = pos.clone().normalize();
        targetCam.copy(pos).addScaledVector(offsetDir, 7.8).add(new THREE.Vector3(0, 3.8, 5.8));
      }
    } else if (stage === "universe") {
      targetLook.set(0, 0, 0);
      targetCam.set(0, 34, 86);
    } else if (stage === "galaxy") {
      targetLook.set(0, 0, 0);
      targetCam.set(0, 42, 46);
    } else {
      targetLook.set(0, 0, 0);
      targetCam.set(0, maxOrbit * 0.62, maxOrbit * 1.42);
    }

    const lerpFactor = reducedMotion ? 1 : 1 - Math.exp(-3.4 * dt);
    camera.position.lerp(targetCam, lerpFactor);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(targetLook, lerpFactor);
      controlsRef.current.update();
    }
  });

  return (
    <>
      <ambientLight intensity={0.48} />
      <pointLight position={[0, 0, 0]} intensity={180} distance={160} decay={1.6} color={starCoreColor} />
      <directionalLight position={[18, 28, 24]} intensity={0.55} color="#cbd5e1" />

      <Stars radius={160} depth={80} count={2800} factor={3.2} saturation={0.18} fade speed={reducedMotion ? 0 : 0.35} />

      <GalaxySpiral visible={stage === "universe" || stage === "galaxy"} reducedMotion={reducedMotion} />

      {/* Central Star — Food Delivery & Local Commerce */}
      <group>
        {sunGlow && (
          <sprite scale={[18, 18, 1]}>
            <spriteMaterial
              map={sunGlow}
              transparent
              opacity={stage === "solar" ? 0.72 : 0.92}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </sprite>
        )}
        <mesh>
          <sphereGeometry args={[2.9, 48, 48]} />
          <meshBasicMaterial color={starCoreColor} />
        </mesh>
      </group>

      {stage === "solar" && (
        <group>
          {books.map((book) => (
            <OrbitRing key={book.slug} radius={book.visual.orbitRadius} active={selectedSlug === book.slug} />
          ))}
          {books.map((book) => (
            <PlanetNode
              key={book.slug}
              book={book}
              elapsedRef={elapsedRef}
              selected={selectedSlug === book.slug}
              reducedMotion={reducedMotion}
              onSelect={() => onSelectBook(book.slug)}
            />
          ))}
        </group>
      )}

      <OrbitControls
        ref={controlsRef as never}
        enablePan={false}
        enableZoom={stage === "solar" && !selectedSlug}
        enableRotate={stage === "solar" && !selectedSlug}
        minDistance={14}
        maxDistance={125}
        dampingFactor={0.07}
      />
    </>
  );
}

export function PlanetSystemScene(props: PlanetSystemSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 34, 86], fov: 46, near: 0.1, far: 450 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <SolarSystemWorld {...props} />
    </Canvas>
  );
}
