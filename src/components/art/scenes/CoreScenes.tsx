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
  useDocumentTexture,
  useEarthTexture,
} from "./studioKit";

export type SceneName =
  | "techcore"
  | "systems"
  | "globe"
  | "team"
  | "portfolio"
  | "journal"
  | "privacy"
  | "terms"
  | "notfound";

export interface SceneProps extends SceneRigProps {
  category?: string;
}

/* ---------------- 1. TECHCORE (About hero) ---------------- */
function TechCoreSculpture({ accent, secondary, boostRef }: SceneProps) {
  const cubeRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const satsRef = useRef<THREE.Group>(null);
  const codeTex = useCodeTexture();
  const uiTex = useBrowserUITexture(accent);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const mult = 1 + boostRef.current * 2.2;
    if (cubeRef.current) {
      cubeRef.current.rotation.y += dt * 0.34 * mult;
      cubeRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.7) * 0.14 + 0.3;
      cubeRef.current.position.y = 0.42 + Math.sin(state.clock.elapsedTime * 1.4) * 0.08;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= dt * 0.85 * mult;
      innerRef.current.rotation.z += dt * 0.55 * mult;
    }
    if (satsRef.current) satsRef.current.rotation.y -= dt * 0.2 * mult;
  });

  return (
    <group position={[0, -0.15, 0]}>
      <CircuitPedestal y={-1.18} size={2.05} accent={accent} dark />
      <CircuitPedestal y={-0.96} size={1.7} accent={secondary} dark={false} />
      <CircuitPedestal y={-0.75} size={1.4} accent={secondary} dark />

      <SoftHalo color={secondary} size={2.7} position={[0, 0.42, -0.2]} opacity={0.4} />

      <group ref={cubeRef} position={[0, 0.42, 0]}>
        <RoundedSlab args={[1.18, 1.18, 1.18]} radius={0.14}>
          <meshPhysicalMaterial
            color="#57cbff"
            transparent
            opacity={0.28}
            metalness={0.22}
            roughness={0.05}
            clearcoat={1}
            clearcoatRoughness={0.04}
            reflectivity={1}
          />
        </RoundedSlab>
        <RoundedSlab args={[1.22, 1.22, 1.22]} radius={0.14}>
          <meshBasicMaterial color="#d8f6ff" wireframe transparent opacity={0.34} />
        </RoundedSlab>
        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.5, 0]} />
          <meshPhysicalMaterial
            color="#ffffff"
            emissive={accent}
            emissiveIntensity={1.45}
            metalness={0.85}
            roughness={0.08}
            clearcoat={1}
          />
        </mesh>
        <FresnelGlow radius={0.62} color={secondary} intensity={1.3} power={2.2} />
      </group>

      <OrbitTrack radius={1.46} tube={0.018} color={secondary} rotation={[1.26, 0.34, 0]} speed={0.42} boostRef={boostRef} />
      <OrbitTrack radius={1.78} tube={0.013} color="#5eead4" ringColor="#8fd3ff" rotation={[1.08, -0.48, 0.22]} speed={-0.3} boostRef={boostRef} opacity={0.78} />

      <EnergyPulseArc start={[-1.0, -0.68, 0.65]} end={[-0.35, 0.2, 0.2]} midOffset={0.38} color={secondary} speed={0.45} boostRef={boostRef} />
      <EnergyPulseArc start={[1.0, -0.68, -0.55]} end={[0.35, 0.2, -0.15]} midOffset={0.42} color="#5eead4" speed={0.52} phase={0.5} boostRef={boostRef} />

      <group ref={satsRef}>
        <group position={[-1.72, 0.56, 0.52]} rotation={[0.08, 0.52, -0.06]}>
          <RoundedSlab args={[0.96, 0.68, 0.06]} radius={0.055}>
            <meshPhysicalMaterial color="#071e3e" metalness={0.78} roughness={0.18} clearcoat={1} />
          </RoundedSlab>
          <mesh position={[0, 0, 0.032]}>
            <planeGeometry args={[0.88, 0.6]} />
            <meshBasicMaterial map={codeTex} />
          </mesh>
        </group>

        <group position={[1.7, 0.72, -0.2]} rotation={[-0.06, -0.48, 0.05]}>
          <RoundedSlab args={[0.98, 0.64, 0.06]} radius={0.055}>
            <meshPhysicalMaterial color="#dceeff" metalness={0.35} roughness={0.14} clearcoat={1} />
          </RoundedSlab>
          <mesh position={[0, 0, 0.032]}>
            <planeGeometry args={[0.9, 0.56]} />
            <meshBasicMaterial map={uiTex} />
          </mesh>
        </group>
      </group>

      <MicroParticles color={secondary} radius={2.25} count={48} />
    </group>
  );
}

/* ---------------- 2. GLOBE (About global reach) ---------------- */
function GlobeSculpture({ accent, secondary, boostRef }: SceneProps) {
  const earthRef = useRef<THREE.Group>(null);
  const satsRef = useRef<THREE.Group>(null);
  const earthTex = useEarthTexture();

  const hq: [number, number, number] = [0.64, 0.42, 0.99];
  const targets: [number, number, number][] = [
    [-0.9, 0.62, 0.56],
    [1.08, 0.14, 0.5],
    [-0.18, 0.96, -0.74],
    [0.44, -0.72, 0.88],
    [-0.75, -0.35, -0.9],
  ];

  const norm = (v: [number, number, number]): [number, number, number] => {
    const l = Math.hypot(v[0], v[1], v[2]) || 1;
    return [(v[0] / l) * 1.28, (v[1] / l) * 1.28, (v[2] / l) * 1.28];
  };
  const hqPos = norm(hq);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const mult = 1 + boostRef.current * 2.4;
    if (earthRef.current) earthRef.current.rotation.y += dt * 0.2 * mult;
    if (satsRef.current) satsRef.current.rotation.y -= dt * 0.3 * mult;
  });

  return (
    <group>
      <SoftHalo color={secondary} size={3.4} opacity={0.34} />

      <group ref={earthRef}>
        <mesh>
          <sphereGeometry args={[1.26, 64, 64]} />
          <meshPhysicalMaterial
            map={earthTex}
            metalness={0.35}
            roughness={0.22}
            clearcoat={0.95}
            clearcoatRoughness={0.1}
          />
        </mesh>

        <FresnelGlow radius={1.36} color="#5eead4" intensity={1.1} power={2.8} />
        <FresnelGlow radius={1.42} color={secondary} intensity={0.9} power={3.4} />

        <mesh position={hqPos}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial color="#ffffff" emissive="#5eead4" emissiveIntensity={2.2} />
        </mesh>

        {targets.map((t, i) => {
          const endPos = norm(t);
          return (
            <group key={i}>
              <EnergyPulseArc
                start={hqPos}
                end={endPos}
                midOffset={0.48}
                color={i % 2 ? "#5eead4" : secondary}
                speed={0.38 + i * 0.06}
                phase={i * 0.2}
                boostRef={boostRef}
              />
              <mesh position={endPos}>
                <sphereGeometry args={[0.046, 12, 12]} />
                <meshStandardMaterial color="#ffffff" emissive={secondary} emissiveIntensity={1.6} />
              </mesh>
            </group>
          );
        })}
      </group>

      <OrbitTrack radius={1.76} tube={0.017} color={secondary} rotation={[1.26, -0.34, 0]} speed={0.32} boostRef={boostRef} />
      <OrbitTrack radius={1.98} tube={0.012} color="#5eead4" ringColor="#b9e6ff" rotation={[1.42, 0.25, 0]} speed={-0.22} boostRef={boostRef} opacity={0.7} />

      <group ref={satsRef}>
        {[0, 1, 2].map(i => {
          const angle = (i * Math.PI * 2) / 3;
          return (
            <group
              key={i}
              position={[Math.cos(angle) * 1.82, Math.sin(angle * 2) * 0.42, Math.sin(angle) * 1.82]}
              rotation={[0.3, angle, 0.25]}
            >
              <RoundedSlab args={[0.26, 0.26, 0.26]} radius={0.06}>
                <meshPhysicalMaterial color="#eaf6ff" metalness={0.55} roughness={0.14} clearcoat={1} />
              </RoundedSlab>
              <mesh position={[0, 0, 0.14]}>
                <sphereGeometry args={[0.042, 10, 10]} />
                <meshStandardMaterial color="#ffffff" emissive="#5eead4" emissiveIntensity={1.8} />
              </mesh>
            </group>
          );
        })}
      </group>

      <MicroParticles color={accent} radius={2.3} count={44} />
    </group>
  );
}

/* ---------------- 3. SYSTEMS (Services index) ---------------- */
function SystemsSculpture({ accent, secondary, boostRef, category = "All" }: SceneProps) {
  const heroRef = useRef<THREE.Group>(null);
  const subRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const mult = 1 + boostRef.current * 2.3;
    if (heroRef.current) {
      heroRef.current.rotation.y += dt * 0.36 * mult;
      heroRef.current.position.y = 0.44 + Math.sin(state.clock.elapsedTime * 1.45) * 0.08;
    }
    if (subRef.current) {
      subRef.current.rotation.x += dt * 0.48 * mult;
      subRef.current.rotation.z -= dt * 0.34 * mult;
    }
  });

  return (
    <group position={[0, -0.18, 0]}>
      <CircuitPedestal y={-1.14} size={1.92} accent={accent} dark />
      <CircuitPedestal y={-0.91} size={1.5} accent={secondary} dark={false} />
      <SoftHalo color={secondary} size={2.6} position={[0, 0.44, -0.2]} opacity={0.4} />

      <group ref={heroRef} position={[0, 0.44, 0]}>
        {category === "AI & Data" ? (
          <>
            <mesh>
              <icosahedronGeometry args={[0.92, 1]} />
              <meshPhysicalMaterial color={secondary} transparent opacity={0.28} metalness={0.2} roughness={0.05} clearcoat={1} />
            </mesh>
            <mesh>
              <icosahedronGeometry args={[0.96, 1]} />
              <meshBasicMaterial color="#e0f7ff" wireframe transparent opacity={0.55} />
            </mesh>
            <mesh ref={subRef}>
              <dodecahedronGeometry args={[0.46, 0]} />
              <meshPhysicalMaterial color="#ffffff" emissive={accent} emissiveIntensity={1.5} metalness={0.85} roughness={0.08} />
            </mesh>
            <FresnelGlow radius={1.08} color={secondary} intensity={1.1} power={2.6} />
          </>
        ) : category === "Cloud & Security" ? (
          <>
            <mesh>
              <octahedronGeometry args={[1.05, 0]} />
              <meshPhysicalMaterial color="#07224d" metalness={0.82} roughness={0.14} clearcoat={1} />
            </mesh>
            <mesh>
              <octahedronGeometry args={[1.12, 0]} />
              <meshBasicMaterial color="#7dd3fc" wireframe transparent opacity={0.55} />
            </mesh>
            <mesh ref={subRef}>
              <sphereGeometry args={[0.38, 28, 28]} />
              <meshStandardMaterial color="#5eead4" emissive="#2dd4bf" emissiveIntensity={1.6} />
            </mesh>
            <FresnelGlow radius={1.18} color="#5eead4" intensity={1.0} power={2.8} />
          </>
        ) : category === "Design & Growth" ? (
          <>
            <mesh ref={subRef}>
              <torusKnotGeometry args={[0.62, 0.2, 128, 24]} />
              <meshPhysicalMaterial color={accent} metalness={0.65} roughness={0.1} clearcoat={1} clearcoatRoughness={0.05} />
            </mesh>
            <FresnelGlow radius={1.05} color={secondary} intensity={0.9} power={3.0} />
          </>
        ) : (
          <>
            <mesh ref={subRef}>
              <torusGeometry args={[0.78, 0.16, 28, 72]} />
              <meshPhysicalMaterial color="#0b3a73" metalness={0.85} roughness={0.14} clearcoat={1} />
            </mesh>
            <group rotation={[0.5, 0.7, 0]}>
              <RoundedSlab args={[0.76, 0.76, 0.76]} radius={0.1}>
                <meshPhysicalMaterial color={secondary} transparent opacity={0.48} metalness={0.25} roughness={0.06} clearcoat={1} />
              </RoundedSlab>
              <mesh>
                <octahedronGeometry args={[0.3, 0]} />
                <meshStandardMaterial color="#ffffff" emissive={accent} emissiveIntensity={1.6} />
              </mesh>
            </group>
            <FresnelGlow radius={1.08} color={secondary} intensity={0.95} power={2.8} />
          </>
        )}
      </group>

      <OrbitTrack radius={1.52} tube={0.017} color={secondary} rotation={[1.28, 0.3, 0]} speed={0.45} boostRef={boostRef} />
      <OrbitTrack radius={1.8} tube={0.012} color="#5eead4" rotation={[1.15, -0.45, 0.2]} speed={-0.32} boostRef={boostRef} opacity={0.72} />
      <MicroParticles color={secondary} radius={2.2} count={44} />
    </group>
  );
}

/* ---------------- 4. TEAM (About studio collaboration) ---------------- */
function TeamSculpture({ accent, secondary, boostRef }: SceneProps) {
  const orbitRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const mult = 1 + boostRef.current * 2.2;
    if (orbitRef.current) orbitRef.current.rotation.y += dt * 0.25 * mult;
    if (coreRef.current) {
      coreRef.current.rotation.x += dt * 0.4 * mult;
      coreRef.current.rotation.y -= dt * 0.55 * mult;
    }
  });

  const nodes = [
    { pos: [-1.18, -0.05, 0.55] as [number, number, number], color: "#0b4ea2", scale: [0.68, 0.96, 0.68] as [number, number, number] },
    { pos: [1.18, 0.14, 0.4] as [number, number, number], color: "#0d9488", scale: [0.64, 0.86, 0.64] as [number, number, number] },
    { pos: [0, 0.22, -1.08] as [number, number, number], color: "#071f47", scale: [0.72, 1.12, 0.72] as [number, number, number] },
  ];

  return (
    <group position={[0, -0.1, 0]}>
      <CircuitPedestal y={-1.08} size={2.05} accent={accent} dark />
      <SoftHalo color={secondary} size={2.4} position={[0, 0.32, -0.1]} opacity={0.38} />

      <mesh ref={coreRef} position={[0, 0.34, 0]}>
        <icosahedronGeometry args={[0.46, 0]} />
        <meshPhysicalMaterial color="#ffffff" emissive={secondary} emissiveIntensity={1.45} metalness={0.8} roughness={0.08} />
      </mesh>
      <FresnelGlow radius={0.62} color={secondary} intensity={1.2} power={2.4} />

      <group ref={orbitRef}>
        {nodes.map((node, i) => (
          <group key={i} position={node.pos}>
            <RoundedSlab args={node.scale} radius={0.12} position={[0, node.scale[1] * 0.5 - 0.55, 0]}>
              <meshPhysicalMaterial
                color={node.color}
                metalness={0.62}
                roughness={0.16}
                clearcoat={1}
                clearcoatRoughness={0.06}
              />
            </RoundedSlab>
            <mesh position={[0, node.scale[1] + 0.22 - 0.55, 0]}>
              <sphereGeometry args={[0.23, 28, 28]} />
              <meshPhysicalMaterial color="#f2fbff" metalness={0.35} roughness={0.1} clearcoat={1} />
            </mesh>
          </group>
        ))}
        <EnergyPulseArc start={[-1.18, 0.3, 0.55]} end={[1.18, 0.42, 0.4]} midOffset={0.5} color={secondary} speed={0.42} boostRef={boostRef} />
        <EnergyPulseArc start={[1.18, 0.42, 0.4]} end={[0, 0.6, -1.08]} midOffset={0.45} color="#5eead4" speed={0.48} phase={0.33} boostRef={boostRef} />
        <EnergyPulseArc start={[0, 0.6, -1.08]} end={[-1.18, 0.3, 0.55]} midOffset={0.45} color="#7dd3fc" speed={0.4} phase={0.66} boostRef={boostRef} />
      </group>

      <OrbitTrack radius={1.66} tube={0.017} color={secondary} rotation={[1.36, 0.22, 0]} speed={0.42} boostRef={boostRef} />
      <OrbitTrack radius={1.92} tube={0.012} color="#5eead4" rotation={[1.18, -0.4, 0.15]} speed={-0.3} boostRef={boostRef} opacity={0.72} />
      <MicroParticles color={secondary} radius={2.25} count={44} />
    </group>
  );
}

/* ---------------- 5. PORTFOLIO (Projects) ---------------- */
function PortfolioSculpture({ accent, secondary, boostRef }: SceneProps) {
  const stackRef = useRef<THREE.Group>(null);
  const orbRef = useRef<THREE.Mesh>(null);
  const uiTex = useBrowserUITexture(accent);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (stackRef.current) {
      stackRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.62) * 0.2 + boostRef.current * 0.85;
    }
    if (orbRef.current) {
      orbRef.current.rotation.y += dt * (0.7 + boostRef.current * 2);
      orbRef.current.position.y = 0.88 + Math.sin(state.clock.elapsedTime * 1.8) * 0.09;
    }
  });

  return (
    <group>
      <SoftHalo color={secondary} size={2.9} position={[0, 0.1, -0.4]} opacity={0.35} />
      <group ref={stackRef}>
        <RoundedSlab args={[2.16, 1.42, 0.08]} radius={0.1} position={[-0.42, 0.14, -0.58]} rotation={[0.04, 0.26, -0.06]}>
          <meshPhysicalMaterial color={secondary} transparent opacity={0.34} metalness={0.2} roughness={0.08} clearcoat={1} />
        </RoundedSlab>

        <group position={[0.06, -0.04, 0]} rotation={[0.03, -0.14, 0.02]}>
          <RoundedSlab args={[2.32, 1.5, 0.13]} radius={0.09}>
            <meshPhysicalMaterial color="#061e42" metalness={0.78} roughness={0.18} clearcoat={1} />
          </RoundedSlab>
          <mesh position={[0, 0, 0.068]}>
            <planeGeometry args={[2.16, 1.35]} />
            <meshBasicMaterial map={uiTex} />
          </mesh>
          {[0.36, 0.58, 0.48, 0.78, 0.66].map((h, i) => (
            <RoundedSlab key={i} args={[0.17, h, 0.16]} radius={0.035} position={[-0.42 + i * 0.26, -0.48 + h * 0.5, 0.22]}>
              <meshPhysicalMaterial
                color={i === 3 ? "#5eead4" : i % 2 ? accent : secondary}
                emissive={i === 3 ? "#2dd4bf" : accent}
                emissiveIntensity={0.32}
                metalness={0.48}
                roughness={0.12}
                clearcoat={1}
              />
            </RoundedSlab>
          ))}
        </group>

        <RoundedSlab args={[1.08, 0.34, 0.09]} radius={0.12} position={[-0.78, -0.82, 0.68]} rotation={[-0.08, 0.2, 0.04]}>
          <meshPhysicalMaterial color="#eef9ff" metalness={0.35} roughness={0.12} clearcoat={1} />
        </RoundedSlab>

        <mesh ref={orbRef} position={[1.22, 0.88, 0.54]}>
          <octahedronGeometry args={[0.3, 0]} />
          <meshPhysicalMaterial color="#ffffff" emissive={accent} emissiveIntensity={1.4} metalness={0.85} roughness={0.08} />
        </mesh>
      </group>

      <OrbitTrack radius={1.82} tube={0.016} color={secondary} rotation={[1.3, -0.28, 0.08]} speed={0.32} boostRef={boostRef} />
      <MicroParticles color={accent} radius={2.25} count={40} />
    </group>
  );
}

/* ---------------- 6. JOURNAL (Blog) ---------------- */
function JournalSculpture({ accent, secondary, boostRef }: SceneProps) {
  const fanRef = useRef<THREE.Group>(null);
  const prismRef = useRef<THREE.Mesh>(null);
  const docTex = useDocumentTexture("INSIGHTS", accent);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (fanRef.current) fanRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.22;
    if (prismRef.current) {
      prismRef.current.rotation.y += dt * (0.68 + boostRef.current * 2.2);
      prismRef.current.rotation.x += dt * 0.28;
    }
  });

  return (
    <group>
      <SoftHalo color={secondary} size={2.6} position={[0, 0.4, -0.2]} opacity={0.38} />
      <group ref={fanRef} position={[0, -0.18, 0]}>
        {[-0.36, -0.18, 0, 0.18, 0.36].map((angle, i) => (
          <group
            key={i}
            position={[Math.sin(angle) * 0.58, (2 - Math.abs(i - 2)) * 0.08, -Math.abs(i - 2) * 0.15]}
            rotation={[0.06, angle * 1.12, -angle * 0.22]}
          >
            <RoundedSlab args={[1.08, 1.46, 0.075]} radius={0.055}>
              <meshPhysicalMaterial
                color={i === 2 ? "#07224d" : i % 2 ? "#eef8ff" : secondary}
                transparent={i !== 2 && i % 2 === 0}
                opacity={i !== 2 && i % 2 === 0 ? 0.5 : 1}
                metalness={i === 2 ? 0.72 : 0.25}
                roughness={0.14}
                clearcoat={1}
              />
            </RoundedSlab>
            {i === 2 && (
              <mesh position={[0, 0, 0.04]}>
                <planeGeometry args={[0.96, 1.32]} />
                <meshBasicMaterial map={docTex} />
              </mesh>
            )}
          </group>
        ))}

        <mesh ref={prismRef} position={[0, 1.2, 0.28]}>
          <octahedronGeometry args={[0.34, 0]} />
          <meshPhysicalMaterial color="#ffffff" emissive={secondary} emissiveIntensity={1.5} metalness={0.8} roughness={0.08} />
        </mesh>
      </group>

      <OrbitTrack radius={1.68} tube={0.016} color={accent} rotation={[1.38, 0.25, 0]} speed={0.38} boostRef={boostRef} />
      <MicroParticles color={secondary} radius={2.25} count={42} />
    </group>
  );
}

/* ---------------- 7. PRIVACY (3D Extruded Titanium Shield & Vault) ---------------- */
function PrivacySculpture({ accent, secondary, boostRef }: SceneProps) {
  const shieldRef = useRef<THREE.Group>(null);

  const shieldGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 1.28);
    shape.bezierCurveTo(0.45, 0.94, 0.94, 0.86, 1.08, 0.8);
    shape.lineTo(1.08, -0.05);
    shape.bezierCurveTo(1.02, -0.84, 0.42, -1.18, 0, -1.38);
    shape.bezierCurveTo(-0.42, -1.18, -1.02, -0.84, -1.08, -0.05);
    shape.lineTo(-1.08, 0.8);
    shape.bezierCurveTo(-0.94, 0.86, -0.45, 0.94, 0, 1.28);
    const g = new THREE.ExtrudeGeometry(shape, {
      depth: 0.26,
      bevelEnabled: true,
      bevelThickness: 0.09,
      bevelSize: 0.07,
      bevelSegments: 6,
    });
    g.center();
    return g;
  }, []);

  useEffect(() => () => shieldGeo.dispose(), [shieldGeo]);

  useFrame((state) => {
    if (shieldRef.current) {
      shieldRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.68) * 0.24 + boostRef.current * 1.1;
      shieldRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.07;
    }
  });

  return (
    <group>
      <SoftHalo color="#5eead4" size={2.8} opacity={0.36} />
      <group ref={shieldRef}>
        <mesh geometry={shieldGeo}>
          <meshPhysicalMaterial color="#07224d" metalness={0.82} roughness={0.16} clearcoat={1} clearcoatRoughness={0.06} />
        </mesh>
        <mesh geometry={shieldGeo} scale={0.82} position={[0, 0, 0.08]}>
          <meshPhysicalMaterial color={secondary} transparent opacity={0.38} metalness={0.35} roughness={0.08} clearcoat={1} />
        </mesh>

        <RoundedSlab args={[0.8, 0.66, 0.24]} radius={0.11} position={[0, -0.14, 0.34]}>
          <meshPhysicalMaterial color="#57cbff" metalness={0.42} roughness={0.1} clearcoat={1} transparent opacity={0.9} />
        </RoundedSlab>
        <mesh position={[0, 0.24, 0.34]}>
          <torusGeometry args={[0.24, 0.068, 20, 48, Math.PI]} />
          <meshPhysicalMaterial color="#f0faff" metalness={0.95} roughness={0.12} clearcoat={1} />
        </mesh>
        <mesh position={[0, -0.14, 0.49]}>
          <sphereGeometry args={[0.095, 18, 18]} />
          <meshStandardMaterial color="#ffffff" emissive="#5eead4" emissiveIntensity={2.0} />
        </mesh>
      </group>

      <OrbitTrack radius={1.7} tube={0.017} color={secondary} rotation={[1.28, 0.35, 0]} speed={0.45} boostRef={boostRef} />
      <OrbitTrack radius={1.96} tube={0.012} color="#5eead4" rotation={[1.15, -0.45, 0.15]} speed={-0.32} boostRef={boostRef} opacity={0.72} />
      <MicroParticles color={accent} radius={2.25} count={40} />
    </group>
  );
}

/* ---------------- 8. TERMS (3D Agreement Tablet & Verified Seal) ---------------- */
function TermsSculpture({ accent, secondary, boostRef }: SceneProps) {
  const slabRef = useRef<THREE.Group>(null);
  const sealRef = useRef<THREE.Mesh>(null);
  const docTex = useDocumentTexture("TERMS", accent);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (slabRef.current) slabRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.65) * 0.2 - 0.16;
    if (sealRef.current) sealRef.current.rotation.z += dt * (0.58 + boostRef.current * 2.1);
  });

  return (
    <group>
      <SoftHalo color={secondary} size={2.7} opacity={0.34} />
      <group ref={slabRef}>
        <RoundedSlab args={[1.66, 2.1, 0.09]} radius={0.08} position={[-0.22, -0.06, -0.26]} rotation={[0.05, 0.16, -0.06]}>
          <meshPhysicalMaterial color={secondary} transparent opacity={0.34} metalness={0.2} roughness={0.08} clearcoat={1} />
        </RoundedSlab>
        <group position={[0.06, 0, 0]} rotation={[0.03, -0.08, 0.02]}>
          <RoundedSlab args={[1.68, 2.12, 0.13]} radius={0.08}>
            <meshPhysicalMaterial color="#07224d" metalness={0.78} roughness={0.18} clearcoat={1} />
          </RoundedSlab>
          <mesh position={[0, 0, 0.068]}>
            <planeGeometry args={[1.5, 1.94]} />
            <meshBasicMaterial map={docTex} />
          </mesh>
        </group>

        <mesh ref={sealRef} position={[0.7, -0.68, 0.24]}>
          <torusGeometry args={[0.33, 0.065, 20, 8]} />
          <meshPhysicalMaterial color="#5eead4" emissive={accent} emissiveIntensity={0.85} metalness={0.8} roughness={0.12} clearcoat={1} />
        </mesh>
        <mesh position={[0.7, -0.68, 0.24]}>
          <sphereGeometry args={[0.17, 24, 24]} />
          <meshStandardMaterial color="#ffffff" emissive={secondary} emissiveIntensity={1.5} />
        </mesh>
      </group>

      <OrbitTrack radius={1.76} tube={0.015} color={secondary} rotation={[1.3, 0.28, 0]} speed={0.35} boostRef={boostRef} />
      <MicroParticles color={secondary} radius={2.25} count={38} />
    </group>
  );
}

/* ---------------- 9. NOT FOUND (3D Lost Orbital Radar Station) ---------------- */
function NotFoundSculpture({ accent, secondary, boostRef }: SceneProps) {
  const coreRef = useRef<THREE.Group>(null);
  const debrisRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const mult = 1 + boostRef.current * 2.5;
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.34 * mult;
      coreRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.8) * 0.16 + 0.2;
    }
    if (debrisRef.current) {
      debrisRef.current.rotation.y -= dt * 0.42 * mult;
      debrisRef.current.rotation.x += dt * 0.12 * mult;
    }
  });

  return (
    <group>
      <SoftHalo color="#fb7185" size={2.2} opacity={0.3} />
      <SoftHalo color={secondary} size={3.1} opacity={0.28} />

      <group ref={coreRef}>
        <mesh>
          <icosahedronGeometry args={[0.8, 0]} />
          <meshPhysicalMaterial color="#07224d" metalness={0.84} roughness={0.14} clearcoat={1} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.87, 0]} />
          <meshBasicMaterial color={secondary} wireframe transparent opacity={0.55} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.32, 24, 24]} />
          <meshStandardMaterial color="#ffffff" emissive="#f43f5e" emissiveIntensity={2.0} />
        </mesh>
        <FresnelGlow radius={0.96} color="#fb7185" intensity={0.9} power={2.8} />
      </group>

      <OrbitTrack radius={1.4} tube={0.02} color={secondary} rotation={[1.25, 0.4, 0.2]} speed={0.55} boostRef={boostRef} />
      <OrbitTrack radius={1.74} tube={0.015} color="#fb7185" ringColor="#fda4af" rotation={[1.0, -0.5, -0.15]} speed={-0.38} boostRef={boostRef} opacity={0.82} />
      <OrbitTrack radius={2.02} tube={0.011} color={accent} ringColor="#93c5fd" rotation={[1.45, 0.2, 0]} speed={0.22} boostRef={boostRef} opacity={0.62} />

      <group ref={debrisRef}>
        {[
          [1.68, 0.55, 0.3],
          [-1.58, -0.35, 0.65],
          [0.4, -1.25, 0.9],
          [-0.65, 1.15, -0.8],
        ].map((pos, i) => (
          <RoundedSlab key={i} args={[0.26, 0.26, 0.26]} radius={0.06} position={pos as [number, number, number]} rotation={[i * 0.7, i * 0.5, 0.3]}>
            <meshPhysicalMaterial
              color={i === 2 ? "#fb7185" : i % 2 ? "#eaf6ff" : accent}
              metalness={0.55}
              roughness={0.14}
              clearcoat={1}
            />
          </RoundedSlab>
        ))}
      </group>

      <MicroParticles color={secondary} radius={2.3} count={48} />
    </group>
  );
}

export default function SceneRouter({ name, ...props }: SceneProps & { name: SceneName }) {
  switch (name) {
    case "techcore":
      return <TechCoreSculpture {...props} />;
    case "globe":
      return <GlobeSculpture {...props} />;
    case "team":
      return <TeamSculpture {...props} />;
    case "systems":
      return <SystemsSculpture {...props} />;
    case "portfolio":
      return <PortfolioSculpture {...props} />;
    case "journal":
      return <JournalSculpture {...props} />;
    case "privacy":
      return <PrivacySculpture {...props} />;
    case "terms":
      return <TermsSculpture {...props} />;
    case "notfound":
      return <NotFoundSculpture {...props} />;
  }
}
