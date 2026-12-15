"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

export interface CorePillar {
  id: string;
  label: string;
  metric: string;
  detail: string;
  color: string;
}

export const CORE_PILLARS: CorePillar[] = [
  {
    id: "web",
    label: "Web Systems",
    metric: "99.95% Uptime",
    detail: "High-throughput Next.js & cloud-native platforms",
    color: "#1595d3",
  },
  {
    id: "ai",
    label: "AI Agents",
    metric: "Sub-1ms Routing",
    detail: "RAG pipelines, tool-calling & workflow automation",
    color: "#0ea5e9",
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    metric: "Zero-Downtime CI",
    detail: "AWS, Azure & Kubernetes multi-region orchestration",
    color: "#0284c7",
  },
  {
    id: "spatial",
    label: "Mobile & 3D",
    metric: "60 FPS Spatial",
    detail: "Cross-platform mobile apps & WebGL experiences",
    color: "#38bdf8",
  },
];

function TechCoreScene({
  activeIndex,
  pointerRef,
  reducedMotion,
  boostRef,
}: {
  activeIndex: number;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  boostRef: React.MutableRefObject<number>;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const outerShellRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.Group>(null);

  const particlePositions = useMemo(() => {
    const count = 48;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic golden-angle spherical distribution
      const t = i / count;
      const phi = Math.acos(1 - 2 * t);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.05 + (i % 4) * 0.28;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  const nodeOffsets = useMemo(
    () => [
      new THREE.Vector3(1.85, 0.3, 0),
      new THREE.Vector3(-1.4, 1.1, 0.7),
      new THREE.Vector3(0.4, -1.65, 0.9),
      new THREE.Vector3(-0.7, -0.4, -1.75),
    ],
    []
  );

  const activeColor = CORE_PILLARS[activeIndex]?.color ?? "#1595d3";

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    boostRef.current = THREE.MathUtils.lerp(boostRef.current, 0, dt * 3.5);
    const speed = (reducedMotion ? 0 : 1) + boostRef.current * 2.2;

    if (rootRef.current) {
      const targetX = pointerRef.current.y * 0.28;
      const targetY = pointerRef.current.x * 0.38;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetX, dt * 4);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetY, dt * 4);
      if (!reducedMotion) {
        rootRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.1) * 0.08;
      }
    }

    if (outerShellRef.current && speed > 0) {
      outerShellRef.current.rotation.y += dt * 0.26 * speed;
      outerShellRef.current.rotation.x += dt * 0.12 * speed;
    }

    if (innerCoreRef.current && speed > 0) {
      innerCoreRef.current.rotation.y -= dt * 0.45 * speed;
      innerCoreRef.current.rotation.z += dt * 0.22 * speed;
    }

    if (ring1Ref.current && speed > 0) ring1Ref.current.rotation.z += dt * 0.32 * speed;
    if (ring2Ref.current && speed > 0) ring2Ref.current.rotation.z -= dt * 0.24 * speed;
    if (ring3Ref.current && speed > 0) ring3Ref.current.rotation.x += dt * 0.2 * speed;

    if (nodesRef.current && speed > 0) {
      nodesRef.current.rotation.y += dt * 0.22 * speed;
    }
  });

  return (
    <group ref={rootRef} scale={0.96}>
      {/* Bright Studio Lighting */}
      <ambientLight intensity={1.35} color="#eef8ff" />
      <directionalLight position={[5, 6, 5]} intensity={2.4} color="#ffffff" />
      <directionalLight position={[-5, -3, -4]} intensity={1.6} color="#7dd3fc" />
      <pointLight position={[0, 0, 2]} intensity={2.6} distance={8} color={activeColor} />

      {/* Outer Frosted Glass Shell */}
      <mesh ref={outerShellRef}>
        <icosahedronGeometry args={[1.28, 1]} />
        <meshPhysicalMaterial
          color="#e6f6ff"
          transparent
          opacity={0.34}
          roughness={0.08}
          metalness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.06}
          iridescence={0.75}
          iridescenceIOR={1.3}
          reflectivity={0.95}
          side={THREE.DoubleSide}
        />
        {/* Crisp Architectural Wireframe Overlay */}
        <mesh scale={1.005}>
          <icosahedronGeometry args={[1.28, 1]} />
          <meshBasicMaterial color={activeColor} wireframe transparent opacity={0.42} />
        </mesh>
      </mesh>

      {/* Inner Precision Navy + Cyan Core */}
      <mesh ref={innerCoreRef}>
        <octahedronGeometry args={[0.68, 0]} />
        <meshStandardMaterial
          color="#02142e"
          metalness={0.78}
          roughness={0.18}
          emissive={activeColor}
          emissiveIntensity={0.45}
        />
        <mesh scale={1.04}>
          <octahedronGeometry args={[0.68, 0]} />
          <meshBasicMaterial color="#7dd3fc" wireframe transparent opacity={0.65} />
        </mesh>
      </mesh>

      {/* Orbital Rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.35, 0]}>
        <torusGeometry args={[1.76, 0.016, 16, 100]} />
        <meshStandardMaterial
          color={activeColor}
          emissive={activeColor}
          emissiveIntensity={0.5}
          metalness={0.5}
          roughness={0.2}
        />
      </mesh>

      <mesh ref={ring2Ref} rotation={[-Math.PI / 3, -0.45, 0.4]}>
        <torusGeometry args={[2.02, 0.012, 16, 100]} />
        <meshStandardMaterial
          color="#7dd3fc"
          emissive="#7dd3fc"
          emissiveIntensity={0.35}
          transparent
          opacity={0.8}
        />
      </mesh>

      <mesh ref={ring3Ref} rotation={[0.4, Math.PI / 2.4, -0.3]}>
        <torusGeometry args={[1.55, 0.01, 12, 90]} />
        <meshStandardMaterial color="#0b2545" metalness={0.7} roughness={0.25} transparent opacity={0.55} />
      </mesh>

      {/* Orbiting Capability Nodes */}
      <group ref={nodesRef}>
        {nodeOffsets.map((pos, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <group key={CORE_PILLARS[idx].id} position={pos}>
              <mesh scale={isSelected ? 1.45 : 1}>
                <sphereGeometry args={[0.1, 20, 20]} />
                <meshStandardMaterial
                  color={isSelected ? "#ffffff" : "#1595d3"}
                  emissive={isSelected ? "#38bdf8" : "#1595d3"}
                  emissiveIntensity={isSelected ? 1.1 : 0.45}
                  metalness={0.3}
                  roughness={0.15}
                />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]} scale={isSelected ? 1.5 : 1}>
                <torusGeometry args={[0.17, 0.008, 8, 32]} />
                <meshBasicMaterial color={isSelected ? "#1595d3" : "#7dd3fc"} transparent opacity={0.75} />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Ambient Floating Micro-Particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial size={0.036} color="#1595d3" transparent opacity={0.65} sizeAttenuation />
      </points>
    </group>
  );
}

/** Interactive WebGL 3D Glass Tech Core for the Homepage Hero. */
export default function HeroTechCore() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const boostRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);

    const el = containerRef.current;
    if (!el) return () => mq.removeEventListener("change", onChange);

    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);

    return () => {
      mq.removeEventListener("change", onChange);
      io.disconnect();
    };
  }, []);

  const activePillar = CORE_PILLARS[activeIndex];

  const handleSelectPillar = (idx: number) => {
    setActiveIndex(idx);
    boostRef.current = 1;
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || reducedMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
          y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
        };
      }}
      onPointerLeave={() => {
        pointerRef.current = { x: 0, y: 0 };
      }}
      className="relative flex h-[380px] w-full flex-col justify-between overflow-hidden rounded-[32px] border border-white/75 bg-gradient-to-br from-white/45 via-[#e8f5fd]/35 to-[#cfeafd]/45 p-4 shadow-[0_28px_72px_rgba(21,149,211,0.18)] backdrop-blur-xl sm:h-[470px] sm:p-5"
    >
      {/* Subtle Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1595d3]/20 blur-3xl"
      />

      {/* Top Interactive Pillar Chips */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Inspect SysHub365 engineering pillar">
          {CORE_PILLARS.map((pillar, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={pillar.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectPillar(idx)}
                className={`cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-semibold transition-all duration-300 ${
                  active
                    ? "bg-[#020c21] text-white shadow-[0_8px_20px_rgba(2,12,33,0.22)]"
                    : "border border-white/80 bg-white/70 text-[#4d5b77] hover:border-[#1595d3]/40 hover:text-[#020c21]"
                }`}
              >
                {pillar.label}
              </button>
            );
          })}
        </div>

        <span className="hidden items-center gap-1.5 rounded-full border border-white/80 bg-white/70 px-2.5 py-1 text-[10px] font-semibold text-[#1595d3] sm:inline-flex">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#1595d3]" />
          Interactive 3D
        </span>
      </div>

      {/* 3D WebGL Canvas */}
      <div
        className="relative flex-1 cursor-grab active:cursor-grabbing"
        onClick={() => handleSelectPillar((activeIndex + 1) % CORE_PILLARS.length)}
        title="Click to cycle engineering pillars"
      >
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 5.2], fov: 42 }}
          frameloop={inView && !reducedMotion ? "always" : "demand"}
          gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        >
          <TechCoreScene
            activeIndex={activeIndex}
            pointerRef={pointerRef}
            reducedMotion={reducedMotion}
            boostRef={boostRef}
          />
        </Canvas>
      </div>

      {/* Bottom Glass Telemetry Readout */}
      <div className="relative z-10 flex items-center justify-between gap-3 rounded-2xl border border-white/80 bg-white/78 px-4 py-3 shadow-[0_10px_28px_rgba(28,52,92,0.08)] backdrop-blur-md">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#1595d3]">{activePillar.label}</p>
          <p className="truncate text-xs font-medium text-[#231f20] sm:text-sm">{activePillar.detail}</p>
        </div>
        <span className="shrink-0 rounded-full bg-[#1595d3]/12 px-3 py-1 text-[11px] font-bold text-[#020c21]">
          {activePillar.metric}
        </span>
      </div>
    </div>
  );
}
