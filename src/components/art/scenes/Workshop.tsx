"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoundedSlab, useBrowserUITexture } from "./studioKit";
import { Alloy, Lens } from "./Materials";
import { Print } from "./Details";
import type { SceneRigProps } from "../Scene3D";

function useEditor() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 740;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#151923";
    ctx.fillRect(0,0,1200,740);
    ctx.fillStyle = "#212737";
    ctx.fillRect(0,0,1200,65);
    ctx.fillRect(0,65,263,675);
    ctx.fillStyle = "#0075b4";
    ctx.fillRect(0,706,1200,34);
    ctx.font = "25px Consolas, monospace";
    ctx.fillStyle = "#cee1f3";
    ctx.fillText("Team.tsx     /     SysHub365",430,42);
    ["#ff695e","#fdc556","#4dc36e"].forEach((color,i)=>{
      ctx.fillStyle=color;
      ctx.beginPath();
      ctx.arc(34+i*34,32,10,0,Math.PI*2);
      ctx.fill();
    });
    ["EXPLORER","v SYSHUB365","  > public","  v src","    > app","    v team","      Team.tsx","      Card.tsx","    > assets","  README.md"].forEach((label,i)=>{
      ctx.fillStyle=i===6?"#82cdfb":"#a8b8cc";
      ctx.fillText(label,19,111+43*i);
    });
    const lines = [
      'import { Card } from "./Card";',
      'import { team } from "./data";',
      '',
      'export function Team() {',
      '  return (',
      '    <section className="team">',
      '      <h1>SysHub365</h1>',
      '      {team.map(person => (',
      '        <Card key={person.id}',
      '          profile={person} />',
      '      ))}',
      '    </section>',
      '  );',
      '}',
    ];
    ctx.font = "30px Consolas, monospace";
    lines.forEach((line,i)=>{
      ctx.fillStyle="#647188";
      ctx.fillText(String(i+1),285,115+i*43);
      let x=360;
      for(const token of line.split(/(import|from|export|function|return|Card|Team|team|".*?")/)) {
        ctx.fillStyle=token.startsWith('"')?"#eab479":/^(import|from|export|function|return)$/.test(token)?"#db91ef":/^(Team|Card|team)$/.test(token)?"#49d9c0":"#c8def7";
        ctx.fillText(token,x,115+i*43);
        x+=ctx.measureText(token).width;
      }
    });
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    return map;
  }, []);
  useLayoutEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

function Keyboard() {
  const keys = useRef<THREE.InstancedMesh>(null);
  const keycap = useMemo(() => new RoundedBoxGeometry(.128,.03,.106,1,.008), []);
  useLayoutEffect(() => {
    if (!keys.current) return;
    const matrix = new THREE.Matrix4();
    let count = 0;
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 14; col++) {
        const space = row === 5 && col === 4;
        if (row === 5 && col > 4 && col < 10) continue;
        matrix.makeScale(space ? 6.42 : 1, 1, row ? 1 : .63);
        matrix.setPosition((col - 6.5 + (space ? 2.5 : 0)) * .14, .069, -.47 + row * .119);
        keys.current.setMatrixAt(count++, matrix);
      }
    }
    keys.current.count = count;
    keys.current.instanceMatrix.needsUpdate = true;
    return () => keycap.dispose();
  }, [keycap]);
  return <>
    <RoundedSlab args={[2.02,.014,.734]} position={[0,.055,-.17]} radius={.006}>
      <meshStandardMaterial color="#101317"/>
    </RoundedSlab>
    <instancedMesh ref={keys} args={[undefined,undefined,84]} frustumCulled={false}>
      <primitive object={keycap} attach="geometry"/>
      <meshStandardMaterial color="#25282e" roughness={.54}/>
    </instancedMesh>
    <RoundedSlab args={[.92,.008,.443]} position={[0,.055,.456]} radius={.004}>
      <meshStandardMaterial color="#46484a"/>
    </RoundedSlab>
    <RoundedSlab args={[.903,.009,.426]} position={[0,.056,.456]} radius={.004}>
      <meshStandardMaterial color="#abb2bc" metalness={.73} roughness={.34}/>
    </RoundedSlab>
  </>;
}

function Coffee() {
  return <group position={[1.51,.14,.08]}>
    <mesh>
      <cylinderGeometry args={[.248,.218,.39,48,1,true]}/>
      <meshPhysicalMaterial color="#eeeae4" clearcoat={.8} side={THREE.DoubleSide}/>
    </mesh>
    <mesh position={[0,.195,0]} rotation={[Math.PI/2,0,0]}>
      <torusGeometry args={[.239,.014,10,56]}/><meshStandardMaterial color="#fffdf1"/>
    </mesh>
    <mesh position={[0,.151,0]}>
      <cylinderGeometry args={[.245,.223,.018,48]}/>
      <meshStandardMaterial color="#311611" roughness={.48}/>
    </mesh>
    <mesh position={[0,.162,0]} rotation={[Math.PI/2,0,0]}>
      <torusGeometry args={[.23,.009,8,56]}/><meshStandardMaterial color="#984d22"/>
    </mesh>
    <mesh position={[.225,0,0]} rotation={[0,0,-Math.PI/2]}>
      <torusGeometry args={[.132,.032,12,32,Math.PI]}/><meshPhysicalMaterial color="#eeeae4" clearcoat={.8}/>
    </mesh>
  </group>;
}

export default function Workshop({ accent, boostRef, cover, variant = "desk" }: SceneRigProps & {
  cover?: string; variant?: "desk" | "web" | "portfolio";
}) {
  const code = useEditor();
  const ui = useBrowserUITexture(accent);
  const lid = useRef<THREE.Group>(null);
  const desk = variant === "desk";
  useFrame(({clock}) => {
    if (lid.current) lid.current.rotation.x = -.18 + .035*Math.sin(clock.elapsedTime*.8) + boostRef.current*.38;
  });
  return <group rotation={[.24,desk ? .34 : -.32,0]} position={[desk ? -.25 : .02,-.56,0]} scale={desk ? .94 : 1.2}>
    {desk && <>
      <RoundedSlab args={[4,.15,2.24]} radius={.074} position={[.21,-.135,0]}>
        <meshStandardMaterial color="#d3c9b9" roughness={.65}/>
      </RoundedSlab>
      <Coffee/>
    </>}
    <RoundedSlab args={[2.47,.11,1.55]} radius={.052}>
      <Alloy/>
    </RoundedSlab>
    <Keyboard/>
    {[-1,1].map(side=><group key={side}>
      <mesh position={[side*.84,.064,-.698]} rotation={[0,0,Math.PI/2]}>
        <cylinderGeometry args={[.045,.045,.42,24]}/><Alloy color="#7b838d"/>
      </mesh>
      <mesh position={[side*1.234,0,-.416]}>
        <boxGeometry args={[.009,.032,.164]}/><meshStandardMaterial color="#111317"/>
      </mesh>
    </group>)}
    <group ref={lid} position={[0,.074,-.699]}>
      <group position={[0,.805,0]}>
        <RoundedSlab args={[2.466,1.609,.07]} radius={.034}><Alloy/></RoundedSlab>
        <RoundedSlab args={[2.439,1.584,.019]} radius={.009} position={[0,0,.032]}>
          <meshStandardMaterial color="#080a0e" roughness={.23}/>
        </RoundedSlab>
        <Print src={cover} placeholder={desk ? code : ui} at={[0,.012,.044]} size={[2.33,1.437]} align="left"/>
        <Lens width={2.4} height={1.56} depth={.048}/>
        <mesh position={[0,.755,.045]}><circleGeometry args={[.013,16]}/><meshBasicMaterial color="#314864"/></mesh>
      </group>
    </group>
  </group>;
}
