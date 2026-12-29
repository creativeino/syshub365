"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Trace, Waveform } from "./Details";
import { RoundedSlab } from "./studioKit";

const shell = <meshPhysicalMaterial color="#232b35" roughness={.36} metalness={.68} clearcoat={.32}/>;
const metal = <meshStandardMaterial color="#babfc4" metalness={.7} roughness={.24}/>;
const aqua = <meshBasicMaterial color="#5affed" toneMapped={false}/>;

export function Headset() {
  const band = (radius:number, width:number, z:number, material:React.ReactNode) => (
    <mesh position={[0,.03,z]}>
      <torusGeometry args={[radius,width,12,52,Math.PI]}/>{material}
    </mesh>
  );
  return (
    <group rotation={[-.08,-.42,.05]} position={[0,.04,0]}>
      {band(1,.13,0,shell)}
      {band(1,.024,.125,aqua)}
      {band(.845,.055,0,metal)}
      {[-1,1].map(side=>(
        <group key={side} position={[side,-.3,0]} rotation={[0,0,-side*.17]}>
          <RoundedSlab args={[.18,.53,.3]} radius={.06} position={[0,.37,0]}>{metal}</RoundedSlab>
          <group rotation={[0,0,-side*Math.PI/2]} scale={[1.16,1,1]}>
            {[-.18,0,.15,.22].map((y,i)=>(
              <mesh key={y} position={[0,y,0]}>
                <cylinderGeometry args={[[.39,.38,.34,.27][i],[.39,.41,.37,.31][i],[.19,.24,.07,.1][i],40]}/>
                {[<meshStandardMaterial key="pad" color="#171719" roughness={.92}/>,shell,metal,shell][i]}
              </mesh>
            ))}
            <mesh position={[0,-.255,0]} rotation={[Math.PI/2,0,0]}>
              <torusGeometry args={[.297,.108,18,56]}/>
              <meshStandardMaterial color="#151619" roughness={.79}/>
            </mesh>
            <mesh position={[0,-.31,0]} rotation={[Math.PI/2,0,0]}>
              <torusGeometry args={[.374,.007,6,56]}/>
              <meshStandardMaterial color="#505254" roughness={.82}/>
            </mesh>
            <mesh position={[0,.274,0]} rotation={[Math.PI/2,0,0]}>
              <torusGeometry args={[.18,.008,8,40]}/>{aqua}
            </mesh>
          </group>
        </group>
      ))}
      <Trace points={[[1.16,-.5,.18],[1,-.78,.63],[.66,-.9,.92],[.2,-.89,1]]} width={.043} color="#193665"/>
      <RoundedSlab args={[.44,.21,.22]} radius={.09} position={[.14,-.89,1]}>{shell}</RoundedSlab>
      <mesh position={[.03,-.89,1.11]}><sphereGeometry args={[.033,12,10]}/>{aqua}</mesh>
      <group position={[0,-.08,.16]}><Waveform color="#168cd7" width={1.05} height={.48}/></group>
    </group>
  );
}

function SoundRing({phase}:{phase:number}) {
  const ref=useRef<THREE.Mesh<THREE.TorusGeometry,THREE.MeshBasicMaterial>>(null);
  useFrame(({clock})=>{
    if(!ref.current) return;
    const t=(clock.elapsedTime*.68+phase)%1;
    ref.current.position.x=.79+t*.71;
    ref.current.scale.setScalar(.82+t*.48);
    ref.current.material.opacity=.85*(1-t);
  });
  return <mesh ref={ref} rotation={[0,Math.PI/2,0]}>
    <torusGeometry args={[.69,.023,8,52]}/>
    <meshBasicMaterial color="#15adf0" transparent depthWrite={false}/>
  </mesh>;
}

export function Broadcast() {
  return (
    <group rotation={[0,-.5,.24]} position={[-.22,.1,0]}>
      <RoundedSlab args={[.29,.92,.34]} radius={.09} position={[-.46,-.56,0]} rotation={[0,0,.17]}>{shell}</RoundedSlab>
      <group rotation={[0,0,-Math.PI/2]}>
        <mesh><cylinderGeometry args={[.79,.26,1.26,48,1,true]}/><meshPhysicalMaterial color="#dfedff" side={THREE.DoubleSide} roughness={.23} clearcoat={1}/></mesh>
        <mesh position={[0,-.77,0]}><cylinderGeometry args={[.34,.31,.48,36]}/>{shell}</mesh>
        <mesh position={[0,-.59,0]}><cylinderGeometry args={[.35,.35,.05,36]}/>{aqua}</mesh>
        <mesh position={[0,.63,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.8,.074,12,48]}/>{shell}</mesh>
        <mesh position={[0,.16,0]}><cylinderGeometry args={[.14,.23,.76,36]}/>{shell}</mesh>
        <mesh position={[0,.545,0]}><cylinderGeometry args={[.1,.1,.02,36]}/>{aqua}</mesh>
      </group>
      {[0,1/3,2/3].map(phase=><SoundRing key={phase} phase={phase}/>)}
    </group>
  );
}

export function Column({height,index,color}:{height:number;index:number;color:string}) {
  const ref=useRef<THREE.Group>(null);
  useFrame(({clock})=>{
    if(ref.current) ref.current.scale.y=.93+.09*Math.sin(clock.elapsedTime*1.65-index*1.14);
  });
  return <group ref={ref} position={[(index-2)*.44,-.7,0]}>
    <RoundedSlab args={[.32,height,.42]} radius={.052} position={[0,height/2,0]}>
      <meshPhysicalMaterial color={color} metalness={.42} clearcoat={1} roughness={.18}/>
    </RoundedSlab>
    <RoundedSlab args={[.33,.042,.43]} radius={.015} position={[0,height-.11,0]}>{aqua}</RoundedSlab>
    <mesh position={[0,height+.14,0]}><sphereGeometry args={[.062,16,12]}/>{shell}</mesh>
  </group>;
}

export function Conversion({phase}:{phase:number}) {
  const ref=useRef<THREE.Mesh>(null);
  useFrame(({clock})=>{
    if(!ref.current) return;
    const t=(clock.elapsedTime*.31+phase)%1;
    const r=Math.min(1.14,1.85*(1-t));
    ref.current.position.set(r*Math.sin(4*t),1.36-t*1.95,r*Math.cos(4*t));
    ref.current.scale.setScalar(Math.min(1,t*12,(1-t)*9));
  });
  return <mesh ref={ref}><sphereGeometry args={[.127,20,16]}/>{phase<.5?shell:aqua}</mesh>;
}

export function Fingerprint() {
  const beam=useRef<THREE.Group>(null);
  useFrame(({clock})=>{
    if(beam.current) beam.current.position.y=.57*Math.sin(clock.elapsedTime*1.55);
  });
  return <group position={[0,.05,.27]}>
    {Array.from({length:6},(_,i)=>{
      const r=.09+i*.08;
      return <group key={i}>
        <mesh rotation={[0,0,-.12]}>
          <torusGeometry args={[r,.021,8,38,Math.PI+.24]}/>{i%2?aqua:metal}
        </mesh>
        {[-1,1].map(side=><Trace key={side} width={.022} color={i%2?"#50fcea":"#b9eaff"}
          points={[[side*r,-.10*r,0],[side*r-.01,-.19,0],[side*r-.08,-.37+(side*i)*.016,0],[side*r-.15,-.49+(side*i)*.034,0]]}/>)}
      </group>;
    })}
    <group ref={beam}>
      <mesh position={[0,0,.06]}><boxGeometry args={[1.48,.024,.018]}/><meshBasicMaterial color="#ffffff"/></mesh>
      <mesh position={[0,0,.045]}><planeGeometry args={[1.48,.11]}/><meshBasicMaterial color="#27f7ef" transparent opacity={.28}/></mesh>
    </group>
  </group>;
}

export function PenTool() {
  const nib=useRef<THREE.Group>(null);
  const path= new THREE.Shape();
  path.moveTo(0,0);
  path.lineTo(-.46,.79);
  path.lineTo(-.29,1.13);
  path.lineTo(.29,1.13);
  path.lineTo(.46,.79);
  path.closePath();
  useFrame(({clock})=>{
    if(nib.current) nib.current.rotation.z=-.5+.115*Math.sin(clock.elapsedTime*1.24);
  });
  return <group rotation={[.08,-.24,0]}>
    {["#162f70","#097ad6","#17c7c4","#ff956e"].map((color,i)=>(
      <group key={color} position={[-.64,-.62,-.34+i*.095]} rotation={[0,0,.62-i*.31]}>
        <RoundedSlab args={[.46,1.65,.09]} position={[0,.66,0]} radius={.04}>{metal}</RoundedSlab>
        {[0,1,2].map(j=><mesh key={j} position={[0,1.18-.39*j,.053]}>
          <boxGeometry args={[.38,.35,.014]}/>
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={.13+j*.32}/>
        </mesh>)}
        <mesh position={[0,0,.05]}><sphereGeometry args={[.061,12,8]}/>{shell}</mesh>
      </group>
    ))}
    <group ref={nib} position={[.17,-.56,.38]}>
      <mesh><extrudeGeometry args={[path,{depth:.14,bevelSegments:3,bevelThickness:.045,bevelSize:.032}]}/>{shell}</mesh>
      <mesh position={[0,.64,.19]}><circleGeometry args={[.103,28]}/>{aqua}</mesh>
      <Trace points={[[0,.03,.19],[0,.64,.19]]} color="#8af6ff" width={.027}/>
      <RoundedSlab args={[.88,.18,.38]} position={[0,1.18,.07]} radius={.06}>{metal}</RoundedSlab>
      <RoundedSlab args={[.7,.42,.32]} position={[0,1.46,.07]} radius={.12}>
        <meshPhysicalMaterial color="#008adb" clearcoat={1}/>
      </RoundedSlab>
    </group>
    <Trace points={[[-1.22,-1,.4],[-.66,-1.13,.4],[.17,-.56,.4],[1.27,-.34,.4]]} width={.033} color="#165abc"/>
    <Trace points={[[.17,-.56,.4],[.94,-.07,.4]]} width={.012} color="#196bb9"/>
    {[[.17,-.56],[.94,-.07],[-1.22,-1],[1.27,-.34]].map(([x,y])=>(
      <RoundedSlab key={x} args={[.126,.126,.08]} position={[x,y,.41]} radius={.02}>{shell}</RoundedSlab>
    ))}
  </group>;
}
