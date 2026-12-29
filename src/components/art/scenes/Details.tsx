import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoundedSlab } from "./studioKit";

type Point = [number, number, number];

export function Trace({ points, color = "#53edff", width = .018, loop = false }: {
  points: Point[]; color?: string; width?: number; loop?: boolean;
}) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3(
    points.map(point => new THREE.Vector3(...point)), loop, "catmullrom", .22
  ), [points, loop]);
  return (
    <mesh>
      <tubeGeometry args={[curve, Math.max(20, points.length * 5), width, 6, loop]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={.38} metalness={.32} roughness={.25} />
    </mesh>
  );
}

/** Small machined details that sit flush on a local XY surface. */
export function Inlay({ at, size, color = "#b5e9ff" }: { at: Point; size: [number, number]; color?: string }) {
  return (
    <RoundedSlab args={[...size, .025]} position={at} radius={.012} smoothness={1}>
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={.18} metalness={.34} roughness={.26}/>
    </RoundedSlab>
  );
}

export function Dial({ radius, color = "#8afaff", speed = .35 }: {radius: number; color?: string; speed?: number}) {
  const ref = useRef<THREE.Group>(null);
  const ticks = useMemo(() => {
    const pts: number[] = [];
    for (let i = 0; i < 72; i++) {
      const a = i * Math.PI / 36;
      for (const r of [radius * (i % 6 ? .96 : .87), radius]) pts.push(r*Math.cos(a), r*Math.sin(a), 0);
    }
    return new Float32Array(pts);
  }, [radius]);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += Math.min(dt, .05)*speed;
  });
  return <group ref={ref}>
    <lineSegments>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[ticks,3]}/></bufferGeometry>
      <lineBasicMaterial color={color} toneMapped={false}/>
    </lineSegments>
    {[0, Math.PI].map(angle => <mesh key={angle} rotation={[0,0,angle]}>
      <torusGeometry args={[radius*1.05,.012,6,36,1.8]}/>
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={.58}/>
    </mesh>)}
  </group>;
}

export function Waveform({ color = "#53f5d5", count = 11, width = .9, height = .42 }: {
  color?: string; count?: number; width?: number; height?: number;
}) {
  const bars = useRef<THREE.Group>(null);
  useFrame(({clock}) => {
    bars.current?.children.forEach((bar,i) => {
      const envelope = Math.sin(Math.PI*(i+1)/(count+1));
      bar.scale.y = .15 + envelope * (.54 + .29*Math.sin(clock.elapsedTime*3.6+i*1.47));
    });
  });
  return <group ref={bars}>
    {Array.from({length:count},(_,i)=><mesh key={i} position={[(i-(count-1)/2)*width/count,0,0]}>
      <boxGeometry args={[width/count*.54,height,.024]}/>
      <meshBasicMaterial color={color} toneMapped={false}/>
    </mesh>)}
  </group>;
}

/** Preserve the composition of project artwork when the display aspect ratio changes. */
export function Print({ src, size, at, placeholder, align = "center" }: {
  src?: string; size: [number,number]; at: Point; placeholder: THREE.Texture; align?: "left" | "center";
}) {
  const material = useRef<THREE.MeshBasicMaterial>(null);
  const [w,h] = size;
  const invalidate = useThree(state => state.invalidate);
  useEffect(() => {
    const surface = material.current;
    if (!src || !surface) return;
    let active = true;
    const map = new THREE.TextureLoader().load(src, texture => {
      if (!active) return;
      const aspect = texture.image.width / texture.image.height;
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 4;
      texture.repeat.set(Math.min(1, w/h/aspect), Math.min(1, aspect*h/w));
      texture.offset.set(align === "left" ? 0 : (1-texture.repeat.x)/2, 1-texture.repeat.y);
      surface.map = texture;
      surface.needsUpdate = true;
      invalidate();
    });
    return () => {
      active = false;
      surface.map = placeholder;
      map.dispose();
    };
  }, [src,placeholder,w,h,invalidate,align]);
  return <mesh position={at}>
    <planeGeometry args={size}/>
    <meshBasicMaterial ref={material} map={placeholder} toneMapped={false}/>
  </mesh>;
}
