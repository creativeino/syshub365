"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Alloy, Lens } from "./Materials";
import { Dial, Inlay, Trace, Waveform } from "./Details";
import { Headset, Column, Conversion, Broadcast, Fingerprint, PenTool } from "./Mechanisms";
import type { SceneRigProps } from "../Scene3D";
import {
  CircuitPedestal,
  EnergyPulseArc,
  FresnelGlow,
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
      <SoftHalo color={secondary} size={2.9} position={[0, 0.08, -0.35]} opacity={.07} />
      <group ref={ref}>
        <RoundedSlab args={[2.16, 1.42, 0.08]} radius={0.1} position={[-0.36, 0.16, -0.45]} rotation={[0.04, 0.22, -0.05]}>
          <meshPhysicalMaterial color={secondary} transparent opacity={0.34} metalness={0.22} roughness={0.08} clearcoat={1} />
        </RoundedSlab>
        <group position={[0.05, 0, 0]}>
          <RoundedSlab args={[2.28, 1.48, 0.12]} radius={0.09}>
            <meshPhysicalMaterial color="#071f42" metalness={0.8} roughness={0.18} clearcoat={1} />
          </RoundedSlab>
          <Lens width={2.14} height={1.33} depth={.07}/>
          <mesh position={[0, 0, 0.064]}>
            <planeGeometry args={[2.12, 1.32]} />
            <meshBasicMaterial toneMapped={false} map={uiTex} />
          </mesh>
        </group>
        <group position={[-.99,.7,.26]} rotation={[0,.25,.12]}>
          <RoundedSlab args={[.85,.62,.14]} radius={.069}>
            <meshPhysicalMaterial color="#0077d4" clearcoat={1} roughness={.24}/>
          </RoundedSlab>
          {[-1,1].map(s=><Trace key={s} color="#ecfbff" width={.031} points={[[s*.17,.11,.09],[s*.29,0,.09],[s*.17,-.11,.09]]}/>)}
          <Trace points={[[.055,.16,.09],[-.055,-.16,.09]]} width={.028}/>
        </group>
        {/* Floating code pane lifting off front-right */}
        <group position={[0.96, -0.44, 0.42]} rotation={[-0.06, -0.28, 0.05]}>
          <RoundedSlab args={[1.08, 0.74, 0.06]} radius={0.055}>
            <meshPhysicalMaterial color="#071e3e" metalness={0.78} roughness={0.18} clearcoat={1} />
          </RoundedSlab>
          <mesh position={[0, 0, 0.032]}>
            <planeGeometry args={[0.98, 0.65]} />
            <meshBasicMaterial toneMapped={false} map={codeTex} />
          </mesh>
        </group>
      </group>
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
      <SoftHalo color={secondary} size={2.8} position={[0, 0.05, -0.3]} opacity={.07} />
      <group ref={ref}>
        {/* Milled titanium chassis */}
        <RoundedSlab args={[1.24, 2.34, 0.16]} radius={0.2}>
          <Alloy color="#777e87"/>
        </RoundedSlab>
        {[.39,.09].map(y=><RoundedSlab key={y} args={[.04,.22,.072]} radius={.016} position={[-.622,y,0]}>
          <meshStandardMaterial color="#aec6e7" metalness={.8}/>
        </RoundedSlab>)}
        <Lens width={1.09} height={2.15} depth={.086}/>
        <RoundedSlab args={[.31,.074,.04]} radius={.019} position={[0,.99,.099]}>
          <meshStandardMaterial color="#090b0e"/>
        </RoundedSlab>
        <mesh position={[.1,.99,.12]}><circleGeometry args={[.023,18]}/><meshStandardMaterial color="#22374a" metalness={.85}/></mesh>
        <mesh position={[0, 0, 0.083]}>
          <planeGeometry args={[1.08, 2.14]} />
          <meshBasicMaterial toneMapped={false} map={mobileTex} />
        </mesh>
        {/* Floating glass notification card lifting off top-right */}
        <RoundedSlab args={[1.0, 0.42, 0.07]} radius={0.09} position={[0.58, 0.52, 0.34]} rotation={[0.04, -0.18, 0.04]}>
          <Alloy dark color="#24344a"/>
        </RoundedSlab>
        <mesh position={[0.3, 0.52, 0.39]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial color="#5eead4" emissive="#2dd4bf" emissiveIntensity={.32} />
        </mesh>
        <group position={[.58,.52,.34]} rotation={[.04,-.18,.04]}>
          <Inlay at={[.1,.055,.04]} size={[.5,.046]}/>
          <Inlay at={[.026,-.057,.04]} size={[.352,.04]} color={secondary}/>
        </group>
        <group position={[-.56,-.58,.425]} rotation={[-.04,.18,-.04]}>
          <Waveform color="#e8ffff" width={.72} height={.235}/>
        </group>
        {/* Floating metric pill bottom-left */}
        <RoundedSlab args={[0.88, 0.32, 0.06]} radius={0.1} position={[-0.56, -0.58, 0.38]} rotation={[-0.04, 0.18, -0.04]}>
          <meshPhysicalMaterial color={accent} emissive={accent} emissiveIntensity={0.38} metalness={0.42} roughness={0.12} clearcoat={1} />
        </RoundedSlab>
      </group>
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
      <SoftHalo color={secondary} size={3.1} opacity={.07} />
      <group ref={ref}>
        <mesh>
          <icosahedronGeometry args={[0.58, 1]} />
          <meshPhysicalMaterial color="#ffffff" emissive={accent} emissiveIntensity={.32} metalness={0.82} roughness={0.08} clearcoat={1} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.7, 1]} />
          <meshBasicMaterial color={secondary} wireframe transparent opacity={0.5} />
        </mesh>
        <FresnelGlow radius={0.82} color={secondary} intensity={1.25} power={2.2} />
        <Trace points={[pts[0],pts[2],pts[1],pts[5],pts[3],pts[4]]} loop color="#247ac4" width={.014}/>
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
    </group>
  );
}

/* 4. Cloud Solutions — Glossy sculpted cloud hovering over machined server blades */
function CloudScene({ secondary, boostRef }: SceneRigProps) {
  const cloudRef = useRef<THREE.Group>(null);
  useFrame(state => {
    if (cloudRef.current) {
      cloudRef.current.position.y = 0.68 + Math.sin(state.clock.elapsedTime * 1.4) * 0.09;
      cloudRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.14 + boostRef.current * 0.9;
    }
  });

  return (
    <group>
      <SoftHalo color={secondary} size={2.9} position={[0, 0.6, -0.25]} opacity={.07} />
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
        <group key={i} position={[0, y, 0]} rotation={[0,-.31,0]}>
          <RoundedSlab args={[1.76, 0.26, 1.16]} radius={0.055}>
            <Alloy dark color="#24344a"/>
          </RoundedSlab>
          <RoundedSlab args={[0.42, 0.045, 0.03]} radius={0.015} position={[-0.5, 0, 0.59]}>
            <meshStandardMaterial color={secondary} emissive={secondary} emissiveIntensity={.32} />
          </RoundedSlab>
          {[-.14,-.04,.06,.16,.26].map(x=><Inlay key={x} at={[x,0,.58]} size={[.044,.124]} color="#547ca7"/>)}
          {[-.79,.79].map(x=><group key={x} position={[x,0,.584]}>
            <mesh rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.038,.038,.013,24]}/><meshStandardMaterial color="#99a4af" metalness={.8}/></mesh>
            <mesh position={[0,0,.009]} rotation={[0,0,.45]}><boxGeometry args={[.046,.008,.003]}/><meshBasicMaterial color="#191a1c"/></mesh>
          </group>)}
          <mesh position={[0.56, 0, 0.59]}>
            <sphereGeometry args={[0.048, 12, 12]} />
            <meshStandardMaterial color="#ffffff" emissive="#5eead4" emissiveIntensity={2.0} />
          </mesh>
        </group>
      ))}
      <EnergyPulseArc start={[-0.58, -0.26, 0.25]} end={[-0.25, 0.42, 0.1]} midOffset={0.25} color={secondary} speed={0.55} boostRef={boostRef} />
      <EnergyPulseArc start={[0.58, -0.26, -0.15]} end={[0.25, 0.42, -0.05]} midOffset={0.25} color="#5eead4" speed={0.62} phase={0.5} boostRef={boostRef} />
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
    <group position={[0, .08, 0]} rotation={[.29,0,0]}>
      <group position={[0,-.79,0]} rotation={[-Math.PI/2,0,0]}><Dial radius={1.04}/></group>
      <CircuitPedestal y={-1.08} size={2.15} accent={accent} dark />
      <SoftHalo color={secondary} size={2.4} position={[0, 0.35, 0]} opacity={.07} />
      <group ref={ref}>
        <mesh position={[0, 0.38, 0]}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshPhysicalMaterial color="#ffffff" emissive={secondary} emissiveIntensity={.32} metalness={0.8} roughness={0.08} />
        </mesh>
        <FresnelGlow radius={0.55} color={secondary} intensity={1.1} power={2.4} />
        {quads.map(([x, y, z, color], i) => (
          <group key={i}>
            <RoundedSlab args={[0.68, 0.68 + (i % 2) * 0.22, 0.68]} radius={0.11} position={[x, y, z]}>
              <meshPhysicalMaterial color={color} metalness={0.62} roughness={0.16} clearcoat={1} />
            </RoundedSlab>
            <RoundedSlab args={[.69,.055,.69]} radius={.026} position={[x,y-.1,z]}>
              <meshBasicMaterial color="#7cffff"/>
            </RoundedSlab>
            <EnergyPulseArc start={[x, y + 0.15, z]} end={[0, 0.38, 0]} midOffset={0.28} color="#5eead4" speed={0.45} phase={i * 0.25} boostRef={boostRef} />
          </group>
        ))}
      </group>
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
      <SoftHalo color={secondary} size={2.7} opacity={.07} />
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
          <meshStandardMaterial color="#ffffff" emissive="#2dd4bf" emissiveIntensity={.32} />
        </mesh>
        {[0,.25,.5,.75].map(phase=><Conversion key={phase} phase={phase}/>)}
        <group position={[0,-1.17,0]} rotation={[-Math.PI/2,0,0]}><Dial radius={.62} color={accent}/></group>
      </group>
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
      <SoftHalo color={secondary} size={2.7} opacity={.07} />
      <group ref={ref} position={[0, -0.14, 0]}>
        <RoundedSlab args={[1.44, 1.58, 0.74]} radius={0.14}>
          <Alloy dark color="#24344a"/>
        </RoundedSlab>
        <mesh position={[0, 0.79, 0]}>
          <torusGeometry args={[0.42, 0.08, 20, 48, Math.PI]} />
          <meshPhysicalMaterial color={secondary} metalness={0.85} roughness={0.12} clearcoat={1} />
        </mesh>
        <RoundedSlab args={[0.98, 0.6, 0.07]} radius={0.08} position={[0.7, -0.16, 0.56]} rotation={[0.06, -0.22, 0.08]}>
          <meshPhysicalMaterial color={accent} emissive={accent} emissiveIntensity={0.28} metalness={0.48} roughness={0.12} clearcoat={1} />
        </RoundedSlab>
        <Trace points={[[-.42,.08,.405],[-.21,-.14,.405],[.2,.32,.405]]} width={.062} color="#72ffee"/>
        <group position={[.7,-.16,.56]} rotation={[.06,-.22,.08]}>
          <Inlay at={[-.27,.084,.043]} size={[.17,.125]} color="#ffd083"/>
          {[-.3,-.1,.1,.3].map(x=><Inlay key={x} at={[x,-.13,.043]} size={[.135,.03]}/>)}
          {[.25,.334].map((x,i)=><mesh key={x} position={[x,.116,.044+i*.004]}>
            <circleGeometry args={[.062,18]}/><meshBasicMaterial color={i?"#75ffee":"#164179"}/>
          </mesh>)}
        </group>
        <mesh position={[-0.56, 0.54, 0.54]} rotation={[0.1, 0.2, -0.1]}>
          <octahedronGeometry args={[0.24, 0]} />
          <meshPhysicalMaterial color="#ffffff" emissive="#2dd4bf" emissiveIntensity={.32} metalness={0.7} roughness={0.08} />
        </mesh>
      </group>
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
      <SoftHalo color={secondary} size={2.9} position={[0, 0.35, -0.3]} opacity={.07} />
      <group ref={ref}>
        <RoundedSlab args={[2.42, 0.16, 1.3]} radius={0.06} position={[0, -0.78, 0]}>
          <Alloy dark color="#24344a"/>
        </RoundedSlab>
        {heights.map((h,i)=><Column key={i} height={h} index={i} color={i===4?"#17cdaf":i%2?secondary:accent}/>)}
        <Inlay at={[0,-.775,.655]} size={[2.08,.032]} color="#59ffff"/>
      </group>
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
      <SoftHalo color="#5eead4" size={2.2} position={[0.92, 1.05, -0.2]} opacity={.07} />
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
      {[-.95,-.33,.29].map((x,i)=><EnergyPulseArc key={x} start={[x,-.535+i*.51,.23-i*.1]} end={[x+.62,-.025+i*.51,.13-i*.1]} midOffset={.52} color="#1374cc" speed={.44} phase={i/3} boostRef={boostRef}/>)}
      <mesh ref={starRef} position={[0.92, 1.42, -0.15]}>
        <octahedronGeometry args={[0.38, 0]} />
        <meshPhysicalMaterial color="#ffffff" emissive="#5eead4" emissiveIntensity={.32} metalness={0.85} roughness={0.08} />
      </mesh>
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
      <SoftHalo color={secondary} size={2.8} opacity={.07} />
      <RoundedSlab args={[1.98, 1.4, 0.09]} radius={0.1} position={[-0.36, -0.05, -0.45]} rotation={[0.04, 0.24, -0.05]}>
        <meshPhysicalMaterial color={secondary} transparent opacity={0.38} clearcoat={1} roughness={0.08} metalness={0.22} />
      </RoundedSlab>
      <group position={[-1.03,.26,.18]} rotation={[0,.27,.07]}>
        <RoundedSlab args={[.7,1.28,.12]} radius={.06}>
          <meshPhysicalMaterial color="#0d2751" clearcoat={1}/>
        </RoundedSlab>
        {[.35,.15,-.05,-.25].map((y,i)=><group key={i} position={[0,y,.07]}>
          <Inlay at={[0,0,0]} color="#518fbd" size={[.46,.031]}/>
          <mesh position={[.162*Math.sin(i*2),0,.03]}><sphereGeometry args={[.064,12,12]}/><meshBasicMaterial color={i%2?"#5efae2":"#fff"}/></mesh>
        </group>)}
        <Inlay at={[0,-.45,.07]} size={[.46,.08]} color={accent}/>
      </group>
      <mesh ref={knotRef} position={[.32,.13,.28]}>
        <torusKnotGeometry args={[0.52, 0.17, 128, 24]} />
        <meshPhysicalMaterial color={accent} metalness={0.78} roughness={0.1} clearcoat={1} clearcoatRoughness={0.04} />
      </mesh>
      {["#07224d", accent, secondary, "#5eead4"].map((color, i) => (
        <mesh key={i} position={[-0.6 + i * 0.4, -0.95, 0.55]}>
          <sphereGeometry args={[0.16, 24, 24]} />
          <meshPhysicalMaterial color={color} metalness={0.4} clearcoat={1} roughness={0.1} />
        </mesh>
      ))}
    </group>
  );
}

/* 11. Digital Marketing - broadcast horn and sound waves */
function MarketingScene({ secondary }: SceneRigProps) {
  return (
    <group>
      <SoftHalo color={secondary} size={2.85} opacity={.07}/>
      <Broadcast/>
    </group>
  );
}

/* 12. Graphic Design - vector pen and folding swatch deck */
function GraphicsScene({ secondary }: SceneRigProps) {
  return (
    <group>
      <SoftHalo color={secondary} size={2.85} opacity={.07}/>
      <PenTool/>
    </group>
  );
}

/* 13. Cybersecurity — Extruded titanium shield & biometric scan */
function SecurityScene({ boostRef }: SceneRigProps) {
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
      <SoftHalo color="#5eead4" size={2.8} opacity={.07} />
      <group ref={ref}>
        <mesh geometry={shieldGeo}>
          <Alloy dark color="#24344a"/>
        </mesh>
        <mesh geometry={shieldGeo} scale={[.94,.94,1]} position={[0,0,.013]}>
          <meshPhysicalMaterial color="#104783" metalness={.48} roughness={.29} clearcoat={1}/>
        </mesh>
        <Fingerprint/>
      </group>
    </group>
  );
}

/* 14. Software Licensing — Machined hexagonal token badge & raised key */
function LicenseScene({ secondary, boostRef }: SceneRigProps) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = -.21 + Math.sin(clock.elapsedTime * .77) * .32 + boostRef.current * .8;
  });
  return (
    <group>
      <SoftHalo color={secondary} size={2.7} opacity={.07} />
      <group ref={ref}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.08, 1.08, 0.24, 6]} />
          <Alloy dark color="#24344a"/>
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.14]}>
          <cylinderGeometry args={[0.74, 0.74, 0.09, 6]} />
          <meshPhysicalMaterial color={secondary} metalness={0.55} roughness={0.12} clearcoat={1} />
        </mesh>
        <group position={[0,0,.235]} rotation={[0,0,.74]}>
          <Dial radius={.81}/>
          <mesh position={[.25,0,0]}>
            <torusGeometry args={[.21,.07,12,36]}/>
            <meshPhysicalMaterial color="#ffffff" metalness={.47} roughness={.22}/>
          </mesh>
          <Trace width={.063} color="#efffff" points={[[.06,0,0],[-.49,0,0]]}/>
          {[-.27,-.44].map(x=><Trace key={x} width={.055} color="#efffff" points={[[x,0,0],[x,-.16,0]]}/>)}
        </group>
      </group>
    </group>
  );
}

/* 15. Managed services - headset with a live waveform */
function SupportScene({ secondary }: SceneRigProps) {
  return (
    <group>
      <SoftHalo color={secondary} size={2.85} opacity={.07}/>
      <Headset/>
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
