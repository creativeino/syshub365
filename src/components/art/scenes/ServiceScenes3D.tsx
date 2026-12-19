"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { SceneRigProps } from "../Scene3D";
import {
  CircuitPedestal,
  EnergyPulseArc,
  FresnelGlow,
  MicroParticles,
  OrbitTrack,
  RoundedSlab,
  SoftHalo,
  useBrowserUITexture,
  useCodeTexture,
  useMobileUITexture,
} from "./studioKit";

/* 1. Web Development — Beveled 3D titanium browser + crisp dashboard + floating code pane */
function WebScene({ accent, secondary, boostRef }: SceneRigProps) {
  const ref = useRef<THREE.Group>(null);
  const uiTex = useBrowserUITexture(accent);
  const codeTex = useCodeTexture();

  useFrame(state => {
    if (ref.current) {
      ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.58) * 0.22 - 0.14 + boostRef.current * 0.85;
    }
  });

  return (
    <group>
      <SoftHalo color={secondary} size={2.9} position={[0, 0.08, -0.35]} opacity={0.36} />
      <group ref={ref}>
        <RoundedSlab args={[2.16, 1.42, 0.08]} radius={0.1} position={[-0.36, 0.16, -0.45]} rotation={[0.04, 0.22, -0.05]}>
          <meshPhysicalMaterial color={secondary} transparent opacity={0.34} metalness={0.22} roughness={0.08} clearcoat={1} />
        </RoundedSlab>
        <group position={[0.05, 0, 0]}>
          <RoundedSlab args={[2.28, 1.48, 0.12]} radius={0.09}>
            <meshPhysicalMaterial color="#071f42" metalness={0.8} roughness={0.18} clearcoat={1} />
          </RoundedSlab>
          <mesh position={[0, 0, 0.064]}>
            <planeGeometry args={[2.12, 1.32]} />
            <meshBasicMaterial map={uiTex} />
          </mesh>
        </group>
        {/* Floating code pane lifting off front-right */}
        <group position={[0.96, -0.44, 0.42]} rotation={[-0.06, -0.28, 0.05]}>
          <RoundedSlab args={[1.08, 0.74, 0.06]} radius={0.055}>
            <meshPhysicalMaterial color="#071e3e" metalness={0.78} roughness={0.18} clearcoat={1} />
          </RoundedSlab>
          <mesh position={[0, 0, 0.032]}>
            <planeGeometry args={[0.98, 0.65]} />
            <meshBasicMaterial map={codeTex} />
          </mesh>
        </group>
      </group>
      <OrbitTrack radius={1.8} tube={0.016} color={secondary} rotation={[1.28, -0.25, 0]} boostRef={boostRef} />
      <MicroParticles color={secondary} radius={2.25} count={40} />
    </group>
  );
}

/* 2. Mobile Apps — Milled titanium 3D smartphone + crisp app UI + floating glass chips */
function MobileScene({ accent, secondary, boostRef }: SceneRigProps) {
  const ref = useRef<THREE.Group>(null);
  const mobileTex = useMobileUITexture(accent);

  useFrame(state => {
    if (ref.current) {
      ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.68) * 0.28 - 0.24 + boostRef.current * 1.1;
      ref.current.rotation.z = -0.09;
    }
  });

  return (
    <group>
      <SoftHalo color={secondary} size={2.8} position={[0, 0.05, -0.3]} opacity={0.38} />
      <group ref={ref}>
        {/* Milled titanium chassis */}
        <RoundedSlab args={[1.24, 2.34, 0.16]} radius={0.2}>
          <meshPhysicalMaterial color="#0a244a" metalness={0.88} roughness={0.16} clearcoat={1} clearcoatRoughness={0.06} />
        </RoundedSlab>
        {/* Crisp edge display */}
        <mesh position={[0, 0, 0.083]}>
          <planeGeometry args={[1.08, 2.14]} />
          <meshBasicMaterial map={mobileTex} />
        </mesh>
        {/* Floating glass notification card lifting off top-right */}
        <RoundedSlab args={[1.0, 0.42, 0.07]} radius={0.09} position={[0.58, 0.52, 0.34]} rotation={[0.04, -0.18, 0.04]}>
          <meshPhysicalMaterial color="#07224d" metalness={0.76} roughness={0.16} clearcoat={1} />
        </RoundedSlab>
        <mesh position={[0.3, 0.52, 0.39]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial color="#5eead4" emissive="#2dd4bf" emissiveIntensity={1.8} />
        </mesh>
        {/* Floating metric pill bottom-left */}
        <RoundedSlab args={[0.88, 0.32, 0.06]} radius={0.1} position={[-0.56, -0.58, 0.38]} rotation={[-0.04, 0.18, -0.04]}>
          <meshPhysicalMaterial color={accent} emissive={accent} emissiveIntensity={0.38} metalness={0.42} roughness={0.12} clearcoat={1} />
        </RoundedSlab>
      </group>
      <OrbitTrack radius={1.7} tube={0.016} color={secondary} rotation={[1.3, 0.34, 0]} boostRef={boostRef} />
      <MicroParticles color={secondary} radius={2.2} count={38} />
    </group>
  );
}

/* 3. AI Integration — 3D Neural crystal lattice with live synaptic pulse arcs */
function AIScene({ accent, secondary, boostRef }: SceneRigProps) {
  const ref = useRef<THREE.Group>(null);
  const pts: [number, number, number][] = useMemo(
    () => [
      [1.18, 0.46, 0.22],
      [-1.12, 0.56, 0.36],
      [0.42, 1.12, -0.5],
      [-0.36, -1.06, 0.58],
      [0.88, -0.62, -0.78],
      [-0.86, -0.35, -0.88],
    ],
    []
  );

  useFrame((_, delta) => {
    if (ref.current) {
      const dt = Math.min(delta, 0.05);
      ref.current.rotation.y += dt * (0.34 + boostRef.current * 2.2);
      ref.current.rotation.x += dt * 0.1;
    }
  });

  return (
    <group>
      <SoftHalo color={secondary} size={3.1} opacity={0.42} />
      <group ref={ref}>
        <mesh>
          <icosahedronGeometry args={[0.58, 1]} />
          <meshPhysicalMaterial color="#ffffff" emissive={accent} emissiveIntensity={1.4} metalness={0.82} roughness={0.08} clearcoat={1} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.7, 1]} />
          <meshBasicMaterial color={secondary} wireframe transparent opacity={0.5} />
        </mesh>
        <FresnelGlow radius={0.82} color={secondary} intensity={1.25} power={2.2} />
        {pts.map((p, i) => (
          <group key={i}>
            <EnergyPulseArc
              start={[0, 0, 0]}
              end={p}
              midOffset={0.28}
              color={i % 2 ? "#5eead4" : secondary}
              speed={0.48 + i * 0.07}
              phase={i * 0.16}
              boostRef={boostRef}
            />
            <mesh position={p}>
              <sphereGeometry args={[i % 2 ? 0.17 : 0.13, 22, 22]} />
              <meshPhysicalMaterial
                color={i % 3 === 0 ? "#5eead4" : i % 2 ? "#07224d" : secondary}
                emissive={i % 3 === 0 ? "#2dd4bf" : accent}
                emissiveIntensity={0.6}
                metalness={0.6}
                roughness={0.12}
                clearcoat={1}
              />
            </mesh>
          </group>
        ))}
      </group>
      <OrbitTrack radius={1.72} tube={0.017} color={secondary} rotation={[1.25, 0.35, 0]} boostRef={boostRef} />
      <OrbitTrack radius={1.96} tube={0.012} color="#5eead4" rotation={[1.1, -0.5, 0.2]} speed={-0.28} boostRef={boostRef} opacity={0.68} />
      <MicroParticles color={secondary} radius={2.3} count={48} />
    </group>
  );
}

/* 4. Cloud Solutions — Glossy sculpted cloud hovering over machined server blades */
function CloudScene({ accent, secondary, boostRef }: SceneRigProps) {
  const cloudRef = useRef<THREE.Group>(null);
  useFrame(state => {
    if (cloudRef.current) {
      cloudRef.current.position.y = 0.68 + Math.sin(state.clock.elapsedTime * 1.4) * 0.09;
      cloudRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.14 + boostRef.current * 0.9;
    }
  });

  return (
    <group>
      <SoftHalo color={secondary} size={2.9} position={[0, 0.6, -0.25]} opacity={0.36} />
      <group ref={cloudRef} position={[0, 0.68, 0]}>
        {[
          [0, 0.14, 0, 0.58],
          [-0.56, -0.06, 0.08, 0.44],
          [0.56, -0.08, 0.06, 0.42],
          [-0.24, 0.34, -0.1, 0.4],
          [0.26, 0.22, -0.08, 0.36],
        ].map(([x, y, z, r], i) => (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[r, 32, 32]} />
            <meshPhysicalMaterial color="#eef9ff" metalness={0.28} roughness={0.1} clearcoat={1} clearcoatRoughness={0.05} />
          </mesh>
        ))}
      </group>

      {/* Stacked machined server blades with glowing LED rails */}
      {[-0.4, -0.78, -1.16].map((y, i) => (
        <group key={i} position={[0, y, 0]}>
          <RoundedSlab args={[1.76, 0.26, 1.16]} radius={0.055}>
            <meshPhysicalMaterial color="#071f42" metalness={0.82} roughness={0.18} clearcoat={1} />
          </RoundedSlab>
          <RoundedSlab args={[0.42, 0.045, 0.03]} radius={0.015} position={[-0.5, 0, 0.59]}>
            <meshStandardMaterial color={secondary} emissive={secondary} emissiveIntensity={1.6} />
          </RoundedSlab>
          <mesh position={[0.56, 0, 0.59]}>
            <sphereGeometry args={[0.048, 12, 12]} />
            <meshStandardMaterial color="#ffffff" emissive="#5eead4" emissiveIntensity={2.0} />
          </mesh>
        </group>
      ))}
      <EnergyPulseArc start={[-0.58, -0.26, 0.25]} end={[-0.25, 0.42, 0.1]} midOffset={0.25} color={secondary} speed={0.55} boostRef={boostRef} />
      <EnergyPulseArc start={[0.58, -0.26, -0.15]} end={[0.25, 0.42, -0.05]} midOffset={0.25} color="#5eead4" speed={0.62} phase={0.5} boostRef={boostRef} />
      <OrbitTrack radius={1.7} tube={0.015} color={accent} rotation={[Math.PI / 2, 0, 0]} boostRef={boostRef} opacity={0.68} />
      <MicroParticles color={secondary} radius={2.2} count={38} />
    </group>
  );
}

/* 5. ERP Solutions — 4 rounded enterprise quadrant cubes linked to a glowing hub */
function ERPScene({ accent, secondary, boostRef }: SceneRigProps) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += Math.min(delta, 0.05) * (0.26 + boostRef.current * 2);
  });
  const quads: [number, number, number, string][] = [
    [-0.66, 0.08, -0.66, "#07224d"],
    [0.66, 0.26, -0.66, accent],
    [-0.66, 0.34, 0.66, secondary],
    [0.66, 0.0, 0.66, "#0d9488"],
  ];
  return (
    <group position={[0, -0.12, 0]}>
      <CircuitPedestal y={-1.08} size={2.15} accent={accent} dark />
      <SoftHalo color={secondary} size={2.4} position={[0, 0.35, 0]} opacity={0.35} />
      <group ref={ref}>
        <mesh position={[0, 0.38, 0]}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshPhysicalMaterial color="#ffffff" emissive={secondary} emissiveIntensity={1.55} metalness={0.8} roughness={0.08} />
        </mesh>
        <FresnelGlow radius={0.55} color={secondary} intensity={1.1} power={2.4} />
        {quads.map(([x, y, z, color], i) => (
          <group key={i}>
            <RoundedSlab args={[0.68, 0.68 + (i % 2) * 0.22, 0.68]} radius={0.11} position={[x, y, z]}>
              <meshPhysicalMaterial color={color} metalness={0.62} roughness={0.16} clearcoat={1} />
            </RoundedSlab>
            <EnergyPulseArc start={[x, y + 0.15, z]} end={[0, 0.38, 0]} midOffset={0.28} color="#5eead4" speed={0.45} phase={i * 0.25} boostRef={boostRef} />
          </group>
        ))}
      </group>
      <OrbitTrack radius={1.76} tube={0.017} color={secondary} rotation={[1.38, 0.2, 0]} boostRef={boostRef} />
      <MicroParticles color={secondary} radius={2.25} count={40} />
    </group>
  );
}

/* 6. CRM Solutions — Glass pipeline funnel tiers with orbiting & converting deal pearls */
function CRMScene({ accent, secondary, boostRef }: SceneRigProps) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += Math.min(delta, 0.05) * (0.34 + boostRef.current * 2);
  });
  return (
    <group>
      <SoftHalo color={secondary} size={2.7} opacity={0.34} />
      <group ref={ref}>
        {[
          { y: 0.72, rTop: 1.32, rBot: 0.98, h: 0.38, color: secondary, opacity: 0.52 },
          { y: 0.24, rTop: 0.95, rBot: 0.62, h: 0.38, color: accent, opacity: 0.88 },
          { y: -0.24, rTop: 0.58, rBot: 0.34, h: 0.38, color: "#07224d", opacity: 1 },
        ].map((tier, i) => (
          <mesh key={i} position={[0, tier.y, 0]}>
            <cylinderGeometry args={[tier.rTop, tier.rBot, tier.h, 48]} />
            <meshPhysicalMaterial
              color={tier.color}
              transparent={tier.opacity < 1}
              opacity={tier.opacity}
              metalness={0.62}
              roughness={0.14}
              clearcoat={1}
            />
          </mesh>
        ))}
        <mesh position={[0, -0.84, 0]}>
          <sphereGeometry args={[0.26, 28, 28]} />
          <meshStandardMaterial color="#ffffff" emissive="#2dd4bf" emissiveIntensity={1.65} />
        </mesh>
        {[-0.65, 0, 0.65].map((x, i) => (
          <mesh key={i} position={[x, 1.24 + (i === 1 ? 0.14 : 0), i === 1 ? 0.35 : -0.18]}>
            <sphereGeometry args={[0.16, 22, 22]} />
            <meshPhysicalMaterial color="#f2fbff" metalness={0.38} clearcoat={1} roughness={0.1} />
          </mesh>
        ))}
      </group>
      <OrbitTrack radius={1.72} tube={0.017} color={secondary} rotation={[1.38, -0.22, 0]} boostRef={boostRef} />
      <MicroParticles color={secondary} radius={2.2} count={40} />
    </group>
  );
}

/* 7. E-Commerce — Glossy sculpted shopping bag + floating glass checkout card */
function CommerceScene({ accent, secondary, boostRef }: SceneRigProps) {
  const ref = useRef<THREE.Group>(null);
  useFrame(state => {
    if (ref.current) ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.65) * 0.25 - 0.18 + boostRef.current;
  });
  return (
    <group>
      <SoftHalo color={secondary} size={2.7} opacity={0.32} />
      <group ref={ref} position={[0, -0.14, 0]}>
        <RoundedSlab args={[1.44, 1.58, 0.74]} radius={0.14}>
          <meshPhysicalMaterial color="#07224d" metalness={0.76} roughness={0.18} clearcoat={1} />
        </RoundedSlab>
        <mesh position={[0, 0.79, 0]}>
          <torusGeometry args={[0.42, 0.08, 20, 48, Math.PI]} />
          <meshPhysicalMaterial color={secondary} metalness={0.85} roughness={0.12} clearcoat={1} />
        </mesh>
        <RoundedSlab args={[0.98, 0.6, 0.07]} radius={0.08} position={[0.7, -0.16, 0.56]} rotation={[0.06, -0.22, 0.08]}>
          <meshPhysicalMaterial color={accent} emissive={accent} emissiveIntensity={0.28} metalness={0.48} roughness={0.12} clearcoat={1} />
        </RoundedSlab>
        <mesh position={[-0.56, 0.54, 0.54]} rotation={[0.1, 0.2, -0.1]}>
          <octahedronGeometry args={[0.24, 0]} />
          <meshPhysicalMaterial color="#ffffff" emissive="#2dd4bf" emissiveIntensity={1.5} metalness={0.7} roughness={0.08} />
        </mesh>
      </group>
      <OrbitTrack radius={1.72} tube={0.016} color={secondary} rotation={[1.3, 0.3, 0]} boostRef={boostRef} />
      <MicroParticles color={secondary} radius={2.2} count={36} />
    </group>
  );
}

/* 8. Data & Analytics — Beveled 3D rising KPI towers on glowing PCB stage */
function AnalyticsScene({ accent, secondary, boostRef }: SceneRigProps) {
  const ref = useRef<THREE.Group>(null);
  useFrame(state => {
    if (ref.current) ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.55) * 0.2 - 0.32 + boostRef.current * 0.9;
  });
  const heights = [0.64, 1.08, 0.88, 1.5, 1.92];
  return (
    <group position={[0, -0.26, 0]}>
      <SoftHalo color={secondary} size={2.9} position={[0, 0.35, -0.3]} opacity={0.34} />
      <group ref={ref}>
        <RoundedSlab args={[2.42, 0.16, 1.3]} radius={0.06} position={[0, -0.78, 0]}>
          <meshPhysicalMaterial color="#07224d" metalness={0.82} roughness={0.18} clearcoat={1} />
        </RoundedSlab>
        {heights.map((h, i) => (
          <group key={i} position={[-0.8 + i * 0.4, 0, 0]}>
            <RoundedSlab args={[0.26, h, 0.26]} radius={0.055} position={[0, -0.7 + h * 0.5, 0]}>
              <meshPhysicalMaterial
                color={i === 4 ? "#5eead4" : i % 2 ? secondary : accent}
                emissive={i === 4 ? "#2dd4bf" : accent}
                emissiveIntensity={0.35}
                metalness={0.48}
                roughness={0.12}
                clearcoat={1}
              />
            </RoundedSlab>
            <mesh position={[0, -0.7 + h + 0.18, 0]}>
              <sphereGeometry args={[0.082, 18, 18]} />
              <meshStandardMaterial color="#ffffff" emissive={i === 4 ? "#5eead4" : secondary} emissiveIntensity={1.8} />
            </mesh>
          </group>
        ))}
      </group>
      <OrbitTrack radius={1.8} tube={0.016} color={secondary} rotation={[1.38, 0.18, 0]} boostRef={boostRef} opacity={0.68} />
      <MicroParticles color={secondary} radius={2.25} count={40} />
    </group>
  );
}

/* 9. Product Strategy — Ascending beveled roadmap blocks & luminous summit star */
function StrategyScene({ accent, secondary, boostRef }: SceneRigProps) {
  const starRef = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (starRef.current) {
      const dt = Math.min(delta, 0.05);
      starRef.current.rotation.y += dt * (0.75 + boostRef.current * 2.5);
      starRef.current.rotation.x += dt * 0.28;
    }
  });
  return (
    <group position={[-0.1, -0.25, 0]}>
      <SoftHalo color="#5eead4" size={2.2} position={[0.92, 1.05, -0.2]} opacity={0.4} />
      {[0, 1, 2, 3].map(i => (
        <RoundedSlab
          key={i}
          args={[0.56, 0.34 + i * 0.34, 0.85]}
          radius={0.08}
          position={[-0.95 + i * 0.62, -0.72 + i * 0.34, 0.15 - i * 0.1]}
        >
          <meshPhysicalMaterial
            color={i === 3 ? "#07224d" : i === 2 ? accent : i === 1 ? secondary : "#bae6fd"}
            metalness={0.55}
            roughness={0.14}
            clearcoat={1}
          />
        </RoundedSlab>
      ))}
      <mesh ref={starRef} position={[0.92, 1.08, -0.15]}>
        <octahedronGeometry args={[0.38, 0]} />
        <meshPhysicalMaterial color="#ffffff" emissive="#5eead4" emissiveIntensity={1.65} metalness={0.85} roughness={0.08} />
      </mesh>
      <OrbitTrack radius={1.74} tube={0.016} color={secondary} rotation={[1.3, -0.35, 0]} boostRef={boostRef} />
      <MicroParticles color={secondary} radius={2.2} count={38} />
    </group>
  );
}

/* 10. UI/UX Design — Layered frosted glass artboards + liquid torus knot */
function UXScene({ accent, secondary, boostRef }: SceneRigProps) {
  const knotRef = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (knotRef.current) {
      const dt = Math.min(delta, 0.05);
      knotRef.current.rotation.y += dt * (0.45 + boostRef.current * 2.2);
      knotRef.current.rotation.x += dt * 0.2;
    }
  });
  return (
    <group>
      <SoftHalo color={secondary} size={2.8} opacity={0.34} />
      <RoundedSlab args={[1.98, 1.4, 0.09]} radius={0.1} position={[-0.36, -0.05, -0.45]} rotation={[0.04, 0.24, -0.05]}>
        <meshPhysicalMaterial color={secondary} transparent opacity={0.38} clearcoat={1} roughness={0.08} metalness={0.22} />
      </RoundedSlab>
      <mesh ref={knotRef} position={[0.1, 0.14, 0.28]}>
        <torusKnotGeometry args={[0.52, 0.17, 128, 24]} />
        <meshPhysicalMaterial color={accent} metalness={0.78} roughness={0.1} clearcoat={1} clearcoatRoughness={0.04} />
      </mesh>
      {["#07224d", accent, secondary, "#5eead4"].map((color, i) => (
        <mesh key={i} position={[-0.6 + i * 0.4, -0.95, 0.55]}>
          <sphereGeometry args={[0.16, 24, 24]} />
          <meshPhysicalMaterial color={color} metalness={0.4} clearcoat={1} roughness={0.1} />
        </mesh>
      ))}
      <MicroParticles color={secondary} radius={2.2} count={36} />
    </group>
  );
}

/* 11. Digital Marketing — Titanium broadcast horn & pulsing concentric waves */
function MarketingScene({ accent, secondary, boostRef }: SceneRigProps) {
  const grpRef = useRef<THREE.Group>(null);
  useFrame(state => {
    if (grpRef.current) grpRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.1) * 0.08 + 0.32;
  });
  return (
    <group>
      <SoftHalo color={secondary} size={2.8} position={[0.45, 0.2, -0.2]} opacity={0.35} />
      <group ref={grpRef} position={[-0.32, 0, 0]} rotation={[0, -0.25, 0.32]}>
        <mesh rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.78, 1.5, 48]} />
          <meshPhysicalMaterial color="#07224d" metalness={0.82} roughness={0.16} clearcoat={1} />
        </mesh>
        <mesh position={[0.92, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.54, 0.042, 18, 56]} />
          <meshStandardMaterial color={secondary} emissive={secondary} emissiveIntensity={1.6} />
        </mesh>
        <mesh position={[1.36, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.88, 0.03, 18, 64]} />
          <meshStandardMaterial color="#5eead4" emissive="#2dd4bf" emissiveIntensity={1.3} transparent opacity={0.78} />
        </mesh>
      </group>
      <OrbitTrack radius={1.74} tube={0.015} color={accent} rotation={[1.3, 0.25, 0]} boostRef={boostRef} opacity={0.62} />
      <MicroParticles color={secondary} radius={2.2} count={38} />
    </group>
  );
}

/* 12. Graphic Design — Sculptural liquid-chrome torus knot & prism totem */
function GraphicsScene({ accent, secondary, boostRef }: SceneRigProps) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += Math.min(delta, 0.05) * (0.38 + boostRef.current * 2.2);
  });
  return (
    <group ref={ref}>
      <SoftHalo color={secondary} size={2.9} opacity={0.34} />
      <mesh position={[0, 0.35, 0]} rotation={[0.4, 0.3, 0]}>
        <torusKnotGeometry args={[0.64, 0.2, 128, 24]} />
        <meshPhysicalMaterial color={accent} metalness={0.82} roughness={0.1} clearcoat={1} clearcoatRoughness={0.04} />
      </mesh>
      <mesh position={[-0.96, -0.62, 0.36]}>
        <octahedronGeometry args={[0.38, 0]} />
        <meshPhysicalMaterial color="#07224d" metalness={0.84} roughness={0.14} clearcoat={1} />
      </mesh>
      <mesh position={[0.98, -0.56, -0.2]}>
        <dodecahedronGeometry args={[0.35, 0]} />
        <meshPhysicalMaterial color="#5eead4" metalness={0.5} roughness={0.12} clearcoat={1} />
      </mesh>
      <mesh position={[0, -0.96, 0.65]}>
        <sphereGeometry args={[0.25, 28, 28]} />
        <meshPhysicalMaterial color={secondary} metalness={0.35} clearcoat={1} roughness={0.08} />
      </mesh>
      <MicroParticles color={secondary} radius={2.2} count={36} />
    </group>
  );
}

/* 13. Cybersecurity — Extruded titanium shield & glowing glass vault lock */
function SecurityScene({ accent, secondary, boostRef }: SceneRigProps) {
  const ref = useRef<THREE.Group>(null);
  const shieldGeo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 1.28);
    s.bezierCurveTo(0.45, 0.94, 0.94, 0.86, 1.08, 0.8);
    s.lineTo(1.08, -0.05);
    s.bezierCurveTo(1.02, -0.84, 0.42, -1.18, 0, -1.38);
    s.bezierCurveTo(-0.42, -1.18, -1.02, -0.84, -1.08, -0.05);
    s.lineTo(-1.08, 0.8);
    s.bezierCurveTo(-0.94, 0.86, -0.45, 0.94, 0, 1.28);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.28, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.07, bevelSegments: 6 });
    g.center();
    return g;
  }, []);
  useEffect(() => () => shieldGeo.dispose(), [shieldGeo]);

  useFrame(state => {
    if (ref.current) ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.68) * 0.26 + boostRef.current;
  });
  return (
    <group>
      <SoftHalo color="#5eead4" size={2.8} opacity={0.36} />
      <group ref={ref}>
        <mesh geometry={shieldGeo}>
          <meshPhysicalMaterial color="#07224d" metalness={0.82} roughness={0.16} clearcoat={1} />
        </mesh>
        <RoundedSlab args={[0.78, 0.64, 0.24]} radius={0.11} position={[0, -0.14, 0.34]}>
          <meshPhysicalMaterial color={secondary} metalness={0.42} roughness={0.1} clearcoat={1} transparent opacity={0.92} />
        </RoundedSlab>
        <mesh position={[0, 0.24, 0.34]}>
          <torusGeometry args={[0.24, 0.066, 20, 48, Math.PI]} />
          <meshPhysicalMaterial color="#f0faff" metalness={0.95} roughness={0.12} clearcoat={1} />
        </mesh>
        <mesh position={[0, -0.14, 0.49]}>
          <sphereGeometry args={[0.095, 18, 18]} />
          <meshStandardMaterial color="#ffffff" emissive="#5eead4" emissiveIntensity={2.0} />
        </mesh>
      </group>
      <OrbitTrack radius={1.7} tube={0.017} color={secondary} rotation={[1.28, 0.3, 0]} boostRef={boostRef} />
      <OrbitTrack radius={1.96} tube={0.012} color={accent} rotation={[1.1, -0.45, 0.15]} speed={-0.3} boostRef={boostRef} opacity={0.68} />
      <MicroParticles color={secondary} radius={2.25} count={40} />
    </group>
  );
}

/* 14. Software Licensing — Machined hexagonal token badge & glowing crystal core */
function LicenseScene({ accent, secondary, boostRef }: SceneRigProps) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += Math.min(delta, 0.05) * (0.45 + boostRef.current * 2.4);
  });
  return (
    <group>
      <SoftHalo color={secondary} size={2.7} opacity={0.34} />
      <group ref={ref}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.08, 1.08, 0.24, 6]} />
          <meshPhysicalMaterial color="#07224d" metalness={0.82} roughness={0.16} clearcoat={1} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.14]}>
          <cylinderGeometry args={[0.74, 0.74, 0.09, 6]} />
          <meshPhysicalMaterial color={secondary} metalness={0.55} roughness={0.12} clearcoat={1} />
        </mesh>
        <mesh position={[0, 0, 0.26]}>
          <octahedronGeometry args={[0.3, 0]} />
          <meshPhysicalMaterial color="#ffffff" emissive="#5eead4" emissiveIntensity={1.65} metalness={0.8} roughness={0.08} />
        </mesh>
      </group>
      <OrbitTrack radius={1.66} tube={0.017} color={accent} rotation={[1.3, 0.28, 0]} boostRef={boostRef} />
      <MicroParticles color={secondary} radius={2.2} count={36} />
    </group>
  );
}

/* 15. Managed IT & Support — Interlocking brushed-titanium precision rings */
function SupportScene({ accent, secondary, boostRef }: SceneRigProps) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const mult = 1 + boostRef.current * 2.4;
    if (outerRef.current) outerRef.current.rotation.z += dt * 0.42 * mult;
    if (innerRef.current) innerRef.current.rotation.z -= dt * 0.65 * mult;
  });
  return (
    <group>
      <SoftHalo color="#5eead4" size={2.6} opacity={0.34} />
      <mesh ref={outerRef}>
        <torusGeometry args={[1.15, 0.16, 20, 12]} />
        <meshPhysicalMaterial color="#07224d" metalness={0.84} roughness={0.16} clearcoat={1} />
      </mesh>
      <mesh ref={innerRef} rotation={[0, 0, 0.25]}>
        <torusGeometry args={[0.72, 0.11, 20, 8]} />
        <meshPhysicalMaterial color={accent} metalness={0.68} roughness={0.12} clearcoat={1} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.34, 28, 28]} />
        <meshStandardMaterial color="#ffffff" emissive="#2dd4bf" emissiveIntensity={1.7} />
      </mesh>
      <OrbitTrack radius={1.7} tube={0.016} color={secondary} rotation={[1.28, 0.35, 0]} boostRef={boostRef} />
      <MicroParticles color={secondary} radius={2.2} count={38} />
    </group>
  );
}

export default function ServiceSceneRouter({ slug, ...props }: SceneRigProps & { slug: string }) {
  switch (slug) {
    case "web-development": return <WebScene {...props} />;
    case "mobile-apps": return <MobileScene {...props} />;
    case "ai-integration": return <AIScene {...props} />;
    case "cloud-solutions": return <CloudScene {...props} />;
    case "erp-solutions": return <ERPScene {...props} />;
    case "crm-solutions": return <CRMScene {...props} />;
    case "ecommerce-development": return <CommerceScene {...props} />;
    case "data-analytics": return <AnalyticsScene {...props} />;
    case "product-strategy": return <StrategyScene {...props} />;
    case "ui-ux-design": return <UXScene {...props} />;
    case "digital-marketing": return <MarketingScene {...props} />;
    case "graphic-design": return <GraphicsScene {...props} />;
    case "cybersecurity": return <SecurityScene {...props} />;
    case "software-licensing": return <LicenseScene {...props} />;
    case "managed-services": return <SupportScene {...props} />;
    default: return <WebScene {...props} />;
  }
}
