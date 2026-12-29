"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/**
 * Generates and attaches a procedural HDR-like studio environment map using Three.js's
 * built-in RoomEnvironment + PMREMGenerator (zero network fetches, instant reflections).
 * Returns a cleanup function that disposes all allocated GPU resources.
 */
export function attachStudioEnvironment(gl: THREE.WebGLRenderer, scene: THREE.Scene) {
  const pmrem = new THREE.PMREMGenerator(gl);
  const room = new RoomEnvironment();
  for (const x of [-3,3]) {
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(.75,4),new THREE.MeshBasicMaterial({color:new THREE.Color(5,5,5)}));
    panel.position.set(x,1.4,x > 0 ? -2 : 2);
    panel.lookAt(0,0,0);
    room.add(panel);
  }
  const envRT = pmrem.fromScene(room,.025);
  scene.environment = envRT.texture;
  scene.environmentIntensity = .71;

  return () => {
    scene.environment = null;
    envRT.dispose();
    room.traverse(obj => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry?.dispose();
        const mat = obj.material;
        if (Array.isArray(mat)) mat.forEach(m => m.dispose());
        else mat?.dispose();
      }
    });
    pmrem.dispose();
  };
}

/** Smooth beveled box primitive — eliminates harsh razor-sharp box silhouettes. */
export function RoundedSlab({
  args,
  radius = 0.06,
  smoothness = 3,
  position,
  rotation,
  children,
}: {
  args: [number, number, number];
  radius?: number;
  smoothness?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  children: React.ReactNode;
}) {
  const [w, h, d] = args;
  const geometry = useMemo(() => {
    const maxR = Math.min(w, h, d) * 0.45;
    return new RoundedBoxGeometry(w, h, d, smoothness, Math.min(radius, maxR));
  }, [w, h, d, smoothness, radius]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry} position={position} rotation={rotation}>
      {children}
    </mesh>
  );
}

/** GLSL Fresnel rim-glow shell for atmospheric halos, energy cores, and shields. */
export function FresnelGlow({
  radius = 1.0,
  color = "#38bdf8",
  intensity = 1.15,
  power = 2.6,
  scale = 1,
}: {
  radius?: number;
  color?: string;
  intensity?: number;
  power?: number;
  scale?: number;
}) {
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(color) },
        uIntensity: { value: intensity },
        uPower: { value: power },
      },
      vertexShader: /* glsl */ `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewPos = -mvPos.xyz;
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        uniform float uIntensity;
        uniform float uPower;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vec3 viewDir = normalize(vViewPos);
          float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), uPower);
          gl_FragColor = vec4(uColor * uIntensity, fresnel * 0.72);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }, [color, intensity, power]);

  useEffect(() => () => material.dispose(), [material]);

  return (
    <mesh scale={scale}>
      <sphereGeometry args={[radius, 36, 36]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

/** Cinema-grade zero-cost radial additive glow halo behind luminous cores. */
export function SoftHalo({
  color = "#38bdf8",
  size = 2.6,
  position = [0, 0, 0],
  opacity = 0.42,
}: {
  color?: string;
  size?: number;
  position?: [number, number, number];
  opacity?: number;
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.28, color);
      grad.addColorStop(0.62, `${color}44`);
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 128, 128);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [color]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <sprite position={position} scale={[size, size, 1]}>
      <spriteMaterial
        map={texture}
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </sprite>
  );
}

/** Curved 3D Bezier tube with a glowing comet pulse traveling continuously along it. */
export function EnergyPulseArc({
  start,
  end,
  midOffset = 0.55,
  color = "#7dd3fc",
  speed = 0.48,
  phase = 0,
  boostRef,
}: {
  start: [number, number, number];
  end: [number, number, number];
  midOffset?: number;
  color?: string;
  speed?: number;
  phase?: number;
  boostRef?: React.MutableRefObject<number>;
}) {
  const pulseRef = useRef<THREE.Mesh>(null);
  const progressRef = useRef(phase);

  const { curve, tubeGeo } = useMemo(() => {
    const s = new THREE.Vector3(...start);
    const e = new THREE.Vector3(...end);
    const m = s.clone().add(e).multiplyScalar(0.5);
    if (m.lengthSq() > 0.001) {
      m.setLength(Math.max(s.length(), e.length()) + midOffset);
    } else {
      m.y += midOffset;
    }
    const c = new THREE.QuadraticBezierCurve3(s, m, e);
    return { curve: c, tubeGeo: new THREE.TubeGeometry(c, 32, 0.014, 8, false) };
  }, [start, end, midOffset]);

  useEffect(() => () => tubeGeo.dispose(), [tubeGeo]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const mult = 1 + (boostRef?.current ?? 0) * 1.8;
    progressRef.current = (progressRef.current + dt * speed * mult) % 1;
    if (pulseRef.current) {
      curve.getPointAt(progressRef.current, pulseRef.current.position);
      const scale = 0.75 + Math.sin(progressRef.current * Math.PI) * 0.55;
      pulseRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group>
      <mesh geometry={tubeGeo}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.65}
          transparent
          opacity={0.48}
        />
      </mesh>
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.048, 12, 12]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive={color}
          emissiveIntensity={2.0}
        />
      </mesh>
    </group>
  );
}

/** Machined metallic orbital ring with an orbiting glowing pearl bead. */
export function OrbitTrack({
  radius,
  tube = 0.016,
  color = "#38bdf8",
  ringColor = "#9ad8ff",
  rotation = [1.28, 0.3, 0],
  speed = 0.36,
  boostRef,
  opacity = 0.85,
  withPearl = true,
  pearlSize = 0.055,
}: {
  radius: number;
  tube?: number;
  color?: string;
  ringColor?: string;
  rotation?: [number, number, number];
  speed?: number;
  boostRef: React.MutableRefObject<number>;
  opacity?: number;
  withPearl?: boolean;
  pearlSize?: number;
}) {
  const grpRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!grpRef.current) return;
    grpRef.current.rotation.z += Math.min(delta, 0.05) * (speed + boostRef.current * 1.5);
  });

  return (
    <group rotation={rotation}>
      <group ref={grpRef}>
        <mesh>
          <torusGeometry args={[radius, tube * .64, 8, 112]} />
          <meshPhysicalMaterial
            color={ringColor}
            emissive={color}
            emissiveIntensity={0.35}
            metalness={0.85}
            roughness={0.14}
            clearcoat={1}
            transparent
            opacity={opacity * .68}
            depthWrite={false}
          />
        </mesh>
        <mesh rotation={[0,0, speed < 0 ? 0 : -.48]}>
          <torusGeometry args={[radius, tube * 1.25, 6, 24, .48]}/>
          <meshBasicMaterial color={color} transparent opacity={.85} depthWrite={false}/>
        </mesh>
        {withPearl && (
          <group position={[radius, 0, 0]}>
            <SoftHalo size={pearlSize * 6} color={color} opacity={.62}/>
            <mesh>
              <sphereGeometry args={[pearlSize, 16, 16]} />
              <meshStandardMaterial color="#ffffff" emissive={color} emissiveIntensity={2.1} />
            </mesh>
          </group>
        )}
      </group>
    </group>
  );
}

/** Deterministic golden-angle floating dust cloud. */
export function MicroParticles({ color = "#38bdf8", count = 52, radius = 2.25 }: { color?: string; count?: number; radius?: number }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const phi = Math.acos(1 - 2 * t);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = radius * (.78 + (i % 5) * .048);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.71;
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count, radius]);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += Math.min(delta, 0.05) * 0.07;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.026} color={color} transparent opacity={0.52} depthWrite={false} sizeAttenuation />
    </points>
  );
}

/* ---------- Procedural High-DPI Canvas Textures ---------- */

function createCircuitTexture(accent: string, dark: boolean) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = dark ? "#061b3a" : "#e3f2ff";
    ctx.fillRect(0, 0, 512, 512);

    // Subtle brushed grid
    ctx.strokeStyle = dark ? "rgba(125,211,252,0.12)" : "rgba(21,149,211,0.14)";
    ctx.lineWidth = 1.5;
    for (let i = 0; i <= 512; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }

    // Circuit traces
    ctx.strokeStyle = dark ? `${accent}aa` : "rgba(14,116,192,0.45)";
    ctx.lineWidth = 3;
    const traces = [
      [
        [48, 96],
        [144, 96],
        [176, 128],
        [256, 128],
      ],
      [
        [464, 144],
        [368, 144],
        [336, 176],
        [280, 176],
      ],
      [
        [64, 384],
        [160, 384],
        [192, 352],
        [256, 352],
      ],
      [
        [448, 400],
        [340, 400],
        [308, 368],
        [256, 368],
      ],
      [
        [128, 256],
        [208, 256],
      ],
      [
        [304, 256],
        [384, 256],
      ],
    ];
    for (const path of traces) {
      ctx.beginPath();
      path.forEach(([x, y], idx) => (idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.stroke();
      const [ex, ey] = path[path.length - 1];
      ctx.fillStyle = dark ? "#a5f3fc" : accent;
      ctx.beginPath();
      ctx.arc(ex, ey, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Center metallic pad
    const rad = ctx.createRadialGradient(256, 256, 12, 256, 256, 118);
    rad.addColorStop(0, dark ? `${accent}66` : "rgba(56,189,248,0.35)");
    rad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, 512, 512);

    // Outer inset rim
    ctx.strokeStyle = dark ? "rgba(186,230,253,0.45)" : "rgba(255,255,255,0.9)";
    ctx.lineWidth = 6;
    ctx.strokeRect(14, 14, 484, 484);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Layered machined titanium & glowing PCB circuit base pedestal. */
export function CircuitPedestal({
  y = -1.08,
  size = 1.9,
  accent = "#1595d3",
  dark = true,
}: {
  y?: number;
  size?: number;
  accent?: string;
  dark?: boolean;
}) {
  const tex = useMemo(() => createCircuitTexture(accent, dark), [accent, dark]);
  useEffect(() => () => tex.dispose(), [tex]);

  return (
    <group position={[0, y, 0]} rotation={[0, Math.PI / 4, 0]}>
      <RoundedSlab args={[size, 0.14, size]} radius={0.055}>
        <meshPhysicalMaterial
          color={dark ? "#071c3c" : "#dceeff"}
          metalness={dark ? 0.78 : 0.28}
          roughness={dark ? 0.22 : 0.16}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </RoundedSlab>
      <mesh position={[0, 0.072, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[size * 0.92, size * 0.92]} />
        <meshStandardMaterial
          map={tex}
          emissive={dark ? accent : "#7dd3fc"}
          emissiveMap={tex}
          emissiveIntensity={dark ? 0.35 : 0.12}
          metalness={0.35}
          roughness={0.28}
        />
      </mesh>
      {/* Corner LED beacons */}
      {[
        [1, 1],
        [-1, 1],
        [1, -1],
        [-1, -1],
      ].map(([sx, sz], i) => (
        <mesh key={i} position={[sx * size * 0.43, 0.08, sz * size * 0.43]}>
          <sphereGeometry args={[0.026, 10, 10]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive={i % 2 ? "#5eead4" : accent}
            emissiveIntensity={1.6}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Stylized high-DPI world map canvas texture for the 3D Globe. */
export function useEarthTexture() {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 512;
    const ctx = c.getContext("2d");
    if (ctx) {
      const bg = ctx.createLinearGradient(0, 0, 0, 512);
      bg.addColorStop(0, "#0b4f8c");
      bg.addColorStop(0.5, "#052d63");
      bg.addColorStop(1, "#041c42");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1024, 512);

      // Subtle latitude / longitude grid
      ctx.strokeStyle = "rgba(125,211,252,0.16)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= 1024; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 512);
        ctx.stroke();
      }
      for (let y = 0; y <= 512; y += 64) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(1024, y);
        ctx.stroke();
      }

      // Stylized continent polygons
      ctx.fillStyle = "rgba(56, 189, 248, 0.62)";
      ctx.strokeStyle = "rgba(186, 230, 253, 0.85)";
      ctx.lineWidth = 2;
      const shapes: [number, number][][] = [
        // North America
        [
          [110, 96], [240, 74], [305, 118], [268, 178], [245, 224], [210, 232], [176, 198], [138, 170],
        ],
        // South America
        [
          [242, 252], [312, 266], [336, 332], [296, 412], [262, 434], [250, 358], [234, 294],
        ],
        // Europe
        [
          [460, 104], [552, 88], [588, 138], [540, 174], [468, 166],
        ],
        // Africa
        [
          [466, 188], [568, 186], [620, 246], [592, 344], [548, 404], [504, 342], [472, 262],
        ],
        // Asia + Middle East
        [
          [570, 92], [790, 82], [872, 134], [834, 214], [768, 258], [712, 244], [662, 272], [624, 218], [578, 182],
        ],
        // Australia
        [
          [780, 316], [876, 314], [902, 368], [848, 398], [776, 368],
        ],
      ];
      for (const poly of shapes) {
        ctx.beginPath();
        poly.forEach(([x, y], idx) => (idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Glowing city dot clusters
      const cities: [number, number][] = [
        [205, 160], [270, 152], [295, 318], [505, 132], [538, 142],
        [585, 224], [668, 226], [712, 218], [762, 200], [826, 176], [858, 356],
      ];
      for (const [cx, cy] of cities) {
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 14);
        g.addColorStop(0, "rgba(255,255,255,1)");
        g.addColorStop(0.35, "rgba(94,234,212,0.85)");
        g.addColorStop(1, "rgba(94,234,212,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, []);
  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
}

/** Crisp SaaS dashboard / browser UI texture. */
export function useBrowserUITexture(accent = "#1595d3") {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 768;
    c.height = 480;
    const ctx = c.getContext("2d");
    if (ctx) {
      const bg = ctx.createLinearGradient(0, 0, 768, 480);
      bg.addColorStop(0, "#071a38");
      bg.addColorStop(1, "#0d2b57");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 768, 480);

      // Top browser chrome
      ctx.fillStyle = "rgba(255,255,255,0.06)";
      ctx.fillRect(0, 0, 768, 46);
      ["#fb7185", "#fbbf24", "#34d399"].forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(28 + i * 20, 23, 6, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      ctx.beginPath();
      ctx.roundRect(120, 12, 320, 22, 11);
      ctx.fill();

      // Sidebar
      ctx.fillStyle = "rgba(255,255,255,0.04)";
      ctx.fillRect(0, 46, 152, 434);
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i === 1 ? accent : "rgba(255,255,255,0.16)";
        ctx.beginPath();
        ctx.roundRect(22, 82 + i * 44, 108, 22, 8);
        ctx.fill();
      }

      // Main KPI Cards
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = "rgba(255,255,255,0.08)";
        ctx.strokeStyle = "rgba(125,211,252,0.28)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(184 + i * 188, 78, 170, 96, 14);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "rgba(186,230,253,0.65)";
        ctx.fillRect(204 + i * 188, 98, 72, 10);
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 28px sans-serif";
        ctx.fillText(["99.8%", "+42%", "1.4ms"][i], 204 + i * 188, 146);
      }

      // Live analytics chart panel
      ctx.fillStyle = "rgba(255,255,255,0.06)";
      ctx.strokeStyle = "rgba(125,211,252,0.26)";
      ctx.beginPath();
      ctx.roundRect(184, 198, 546, 244, 16);
      ctx.fill();
      ctx.stroke();

      // Grid lines
      ctx.strokeStyle = "rgba(125,211,252,0.1)";
      for (let y = 246; y <= 406; y += 40) {
        ctx.beginPath();
        ctx.moveTo(214, y);
        ctx.lineTo(700, y);
        ctx.stroke();
      }

      // Area gradient sparkline
      const pts: [number, number][] = [
        [214, 392], [290, 356], [360, 370], [438, 304], [520, 320], [600, 260], [696, 232],
      ];
      const grad = ctx.createLinearGradient(0, 230, 0, 412);
      grad.addColorStop(0, "rgba(56,189,248,0.52)");
      grad.addColorStop(1, "rgba(56,189,248,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.lineTo(696, 412);
      ctx.lineTo(214, 412);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#7dd3fc";
      ctx.lineWidth = 4;
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.stroke();

      for (const [x, y] of pts) {
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(x, y, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, [accent]);
  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
}

/** Crisp syntax-highlighted code screen texture. */
export function useCodeTexture() {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 360;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#061830";
      ctx.fillRect(0, 0, 512, 360);
      ["#fb7185", "#fbbf24", "#34d399"].forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(32 + i * 20, 28, 6.5, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.fillRect(0, 52, 512, 2);

      const rows: { segments: [number, string][] }[] = [
        { segments: [[64, "#38bdf8"], [90, "#ffffff"], [120, "#5eead4"]] },
        { segments: [[82, "#c084fc"], [140, "#7dd3fc"]] },
        { segments: [[48, "#5eead4"], [124, "#fde68a"], [90, "#93c5fd"]] },
        { segments: [[110, "#38bdf8"], [150, "#e2e8f0"]] },
        { segments: [[72, "#fb7185"], [92, "#7dd3fc"], [68, "#5eead4"]] },
        { segments: [[128, "#a78bfa"], [84, "#ffffff"]] },
        { segments: [[94, "#34d399"], [142, "#38bdf8"]] },
      ];
      rows.forEach((row, idx) => {
        let x = 32 + (idx === 2 || idx === 3 || idx === 5 ? 28 : 0);
        const y = 84 + idx * 36;
        for (const [w, col] of row.segments) {
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.roundRect(x, y, w, 13, 6);
          ctx.fill();
          x += w + 14;
        }
      });
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, []);
  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
}

/** Crisp mobile app UI screen texture. */
export function useMobileUITexture(accent = "#1595d3") {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 360;
    c.height = 720;
    const ctx = c.getContext("2d");
    if (ctx) {
      const bg = ctx.createLinearGradient(0, 0, 0, 720);
      bg.addColorStop(0, "#eff8ff");
      bg.addColorStop(1, "#cfe8fc");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 360, 720);

      // Dynamic island
      ctx.fillStyle = "#041226";
      ctx.beginPath();
      ctx.roundRect(120, 20, 120, 30, 15);
      ctx.fill();

      // Hero dark glass card
      const card = ctx.createLinearGradient(28, 86, 332, 240);
      card.addColorStop(0, "#051b3b");
      card.addColorStop(1, accent);
      ctx.fillStyle = card;
      ctx.beginPath();
      ctx.roundRect(28, 86, 304, 164, 24);
      ctx.fill();

      ctx.fillStyle = "rgba(255,255,255,0.72)";
      ctx.fillRect(54, 118, 96, 10);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 40px sans-serif";
      ctx.fillText("$84.2k", 54, 178);
      ctx.fillStyle = "#5eead4";
      ctx.font = "bold 18px sans-serif";
      ctx.fillText("+24.8% this month", 54, 214);

      // Action pills
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = "rgba(255,255,255,0.88)";
        ctx.beginPath();
        ctx.roundRect(28 + i * 105, 276, 94, 72, 18);
        ctx.fill();
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(75 + i * 105, 304, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#4d5b77";
        ctx.fillRect(51 + i * 105, 326, 48, 8);
      }

      // Activity rows
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = "rgba(255,255,255,0.82)";
        ctx.beginPath();
        ctx.roundRect(28, 376 + i * 74, 304, 58, 16);
        ctx.fill();
        ctx.fillStyle = i % 2 ? "#0b4ea2" : "#34d399";
        ctx.beginPath();
        ctx.arc(60, 405 + i * 74, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#07224d";
        ctx.fillRect(92, 392 + i * 74, 118, 11);
        ctx.fillStyle = "#94a3b8";
        ctx.fillRect(92, 412 + i * 74, 76, 8);
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, [accent]);
  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
}

/** Clean minimal contract/document texture for Terms & Journal. */
export function useDocumentTexture(title = "AGREEMENT", accent = "#1595d3") {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 480;
    c.height = 640;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#f7fbff";
      ctx.fillRect(0, 0, 480, 640);
      ctx.fillStyle = accent;
      ctx.fillRect(42, 48, 84, 10);
      ctx.fillStyle = "#07224d";
      ctx.font = "bold 30px sans-serif";
      ctx.fillText(title, 42, 104);

      for (let i = 0; i < 8; i++) {
        const w = i % 3 === 2 ? 260 : 388;
        ctx.fillStyle = i % 4 === 0 ? "#0a3975" : "#b8d4ee";
        ctx.beginPath();
        ctx.roundRect(42, 152 + i * 44, w, i % 4 === 0 ? 14 : 10, 5);
        ctx.fill();
      }
      // Signature flourish
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(46, 548);
      ctx.bezierCurveTo(96, 502, 134, 578, 188, 536);
      ctx.bezierCurveTo(214, 514, 240, 552, 276, 540);
      ctx.stroke();

      ctx.strokeStyle = "#94b8d8";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(42, 568);
      ctx.lineTo(310, 568);
      ctx.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, [title, accent]);
  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
}
