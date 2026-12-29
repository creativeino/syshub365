import { useEffect, useMemo } from "react";
import * as THREE from "three";

/** Directional machining marks and fine, irregular grain in the lacquer. */
export function Alloy({ color = "#b6bdc6", dark = false }: { color?: string; dark?: boolean }) {
  const grain = useMemo(() => {
    const bytes = new Uint8Array(256 * 256 * 4);
    let seed = 513;
    function noise() {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    for (let y = 0; y < 256; y++) {
      const row = noise() * 60;
      for (let x = 0; x < 256; x++) {
        const i = (y * 256 + x) * 4;
        bytes[i] = bytes[i+1] = bytes[i+2] = 150 + row + noise() * 43;
        bytes[i+3] = 255;
      }
    }
    const map = new THREE.DataTexture(bytes, 256, 256);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.generateMipmaps = true;
    map.minFilter = THREE.LinearMipMapLinearFilter;
    map.magFilter = THREE.LinearFilter;
    map.needsUpdate = true;
    return map;
  }, []);
  useEffect(() => () => grain.dispose(), [grain]);
  return <meshStandardMaterial color={color} metalness={dark ? .63 : .84} roughness={dark ? .53 : .39}
    roughnessMap={grain} bumpMap={grain} bumpScale={.0014} />;
}

export function Lens({ width, height, depth }: { width: number; height: number; depth: number }) {
  return <mesh position={[0,0,depth]}>
    <planeGeometry args={[width,height]}/>
    <meshPhysicalMaterial color="#102238" roughness={.075} transparent opacity={.045}
      clearcoat={1} clearcoatRoughness={.09} depthWrite={false} />
  </mesh>;
}
