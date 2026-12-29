"use client";

import StagePlaceholder from "./StagePlaceholder";
import { Canvas, useFrame } from "@react-three/fiber";
import { Component, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type MutableRefObject, type ReactNode } from "react";
import * as THREE from "three";
import { attachStudioEnvironment } from "./scenes/studioKit";

const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getReducedMotionServer = () => false;

export interface SceneRigProps {
  accent: string;
  secondary: string;
  boostRef: MutableRefObject<number>;
  reducedMotion: boolean;
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

/** Smooth spring-damped interactive 3D stage with subtle pointer tracking and drag-orbit momentum. */
function InteractiveRig({
  pointerRef,
  dragSpinRef,
  boostRef,
  reducedMotion,
  children,
}: {
  pointerRef: MutableRefObject<{ x: number; y: number }>;
  dragSpinRef: MutableRefObject<{ rx: number; ry: number }>;
  boostRef: MutableRefObject<number>;
  reducedMotion: boolean;
  children: ReactNode;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const keyLight = useRef<THREE.DirectionalLight>(null);

  useLayoutEffect(() => {
    groupRef.current?.traverse(object => {
      if (!(object instanceof THREE.Mesh)) return;
      const material = object.material;
      if (material instanceof THREE.MeshStandardMaterial && !material.transparent) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });
  }, [children]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const group = groupRef.current;
    if (!group) return;
    if (reducedMotion) {
      group.rotation.set(0,0,0);
      group.position.y = 0;
      group.scale.setScalar(1);
      return;
    }

    boostRef.current = THREE.MathUtils.lerp(boostRef.current, 0, dt * 2.8);
    dragSpinRef.current.rx = THREE.MathUtils.lerp(dragSpinRef.current.rx, 0, dt * 2.2);
    dragSpinRef.current.ry = THREE.MathUtils.lerp(dragSpinRef.current.ry, 0, dt * 2.2);

    const targetX = pointerRef.current.y * 0.23 + dragSpinRef.current.rx;
    const targetY = pointerRef.current.x * 0.4 + dragSpinRef.current.ry;
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetX, dt * 5);
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetY, dt * 5);

    group.position.y = Math.sin(state.clock.elapsedTime * 1.15) * 0.055;
    group.scale.setScalar(THREE.MathUtils.damp(group.scale.x, 1 + boostRef.current * .065, 8, dt));
    if (keyLight.current) {
      const light = keyLight.current;
      light.position.x = THREE.MathUtils.damp(light.position.x, -3 + pointerRef.current.x * 4, 5, dt);
      light.position.y = THREE.MathUtils.damp(light.position.y, 5 - pointerRef.current.y * 2, 5, dt);
      light.intensity = 3.1 + boostRef.current * .55;
    }
  });

  return (
    <>
      <directionalLight ref={keyLight} position={[-3,5,4]} intensity={3.1} color="#fff6e8"
        castShadow shadow-mapSize={[1024,1024]} shadow-radius={3}
        shadow-camera-left={-2.4} shadow-camera-right={2.4} shadow-camera-top={2.4}
        shadow-camera-bottom={-2.4} shadow-camera-near={.2} shadow-camera-far={13}
        shadow-bias={-.00018} shadow-normalBias={.009} />
      <group ref={groupRef}>{children}</group>
    </>
  );
}

export default function Scene3D({
  accent = "#1595d3",
  secondary = "#38bdf8",
  className = "",
  label,
  fallback,
  children,
}: {
  accent?: string;
  secondary?: string;
  className?: string;
  label?: string;
  fallback?: ReactNode;
  children: (props: SceneRigProps) => ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({ active: false, x: 0, y: 0 });
  const dragSpinRef = useRef({ rx: 0, ry: 0 });
  const boostRef = useRef(0);
  const envCleanupRef = useRef<(() => void) | null>(null);

  const [inView, setInView] = useState(false);
  const [mounted, setMounted] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getReducedMotionServer
  );
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setMounted(true);
        setInView(entry.isIntersecting);
      },
      { rootMargin: "100px" }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      envCleanupRef.current?.();
      envCleanupRef.current = null;
    };
  }, []);

  const defaultFallback = fallback ?? <StagePlaceholder />;

  return (
    <div
      ref={containerRef}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      onPointerDown={event => {
        if (!reducedMotion && event.isPrimary && event.button === 0) {
          event.currentTarget.setPointerCapture(event.pointerId);
          dragRef.current = { active: true, x: event.clientX, y: event.clientY };
        }
      }}
      onPointerMove={event => {
        if (reducedMotion || (!dragRef.current.active && event.pointerType !== "mouse")) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        pointerRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        pointerRef.current.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;

        pointerRef.current.x = THREE.MathUtils.clamp(pointerRef.current.x,-1,1);
        pointerRef.current.y = THREE.MathUtils.clamp(pointerRef.current.y,-1,1);
        if (dragRef.current.active) {
          const dx = event.clientX - dragRef.current.x;
          const dy = event.clientY - dragRef.current.y;
          dragRef.current.x = event.clientX;
          dragRef.current.y = event.clientY;
          dragSpinRef.current.ry = THREE.MathUtils.clamp(dragSpinRef.current.ry + dx * .013, -1.15, 1.15);
          dragSpinRef.current.rx = THREE.MathUtils.clamp(dragSpinRef.current.rx + dy * .008, -.38, .38);
        }
      }}
      onPointerUp={event => {
        if (event.pointerType !== "mouse") pointerRef.current = {x:0,y:0};
        dragRef.current.active = false;
      }}
      onPointerLeave={() => {
        dragRef.current.active = false;
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
      }}
      onPointerCancel={() => {
        dragRef.current.active = false;
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
      }}
      onClick={() => {
        if (!reducedMotion) boostRef.current = 1;
      }}
      style={{touchAction: "pan-y pinch-zoom"}}
      className={`relative aspect-[6/5] w-full max-w-[540px] cursor-grab justify-self-center select-none active:cursor-grabbing ${className}`}
    >
      {/* Crisp studio radial aura (zero GPU blur cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[4%] rounded-full"
        style={{
          background: "radial-gradient(ellipse, #fff 0%, #ffffff44 47%, transparent 72%)",
        }}
      />

      {/* Grounded contact pedestal shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[4%] left-1/2 h-[10%] w-[60%] -translate-x-1/2 rounded-[100%]"
        style={{
          background: "radial-gradient(ellipse at center, rgba(4, 24, 58, 0.28) 0%, transparent 72%)",
        }}
      />

      {!mounted ? <StagePlaceholder loading /> : contextLost ? (
        defaultFallback
      ) : (
        <WebGLErrorBoundary fallback={defaultFallback}>
          <Canvas
            fallback={defaultFallback}
            camera={{ position: [0, 0.8, 6.1], fov: 34 }}
            shadows="percentage"
            dpr={[1, 1.8]}
            frameloop={inView && !reducedMotion ? "always" : "demand"}
            gl={{
              alpha: true,
              antialias: true,
              stencil: false,
              powerPreference: "high-performance",
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.04,
            }}
            onCreated={({ gl, scene }) => {
              envCleanupRef.current?.();
              const release = attachStudioEnvironment(gl, scene);
              const canvas = gl.domElement;
              const onLost = (e: Event) => {
                e.preventDefault();
                setContextLost(true);
              };

              canvas.addEventListener("webglcontextlost", onLost, false);
              envCleanupRef.current = () => {
                canvas.removeEventListener("webglcontextlost", onLost);
                release();
              };
            }}
          >
            {/* Crisp cinema 3-point + rim studio lighting */}
            <hemisphereLight args={["#f3f7ff", "#505969", .43]} />
            <directionalLight position={[4, 2, -4]} intensity={2.3} color="#d8efff" />

            <InteractiveRig
              pointerRef={pointerRef}
              dragSpinRef={dragSpinRef}
              boostRef={boostRef}
              reducedMotion={reducedMotion}
            >
              {children({ accent, secondary, boostRef, reducedMotion })}
            </InteractiveRig>
          </Canvas>
        </WebGLErrorBoundary>
      )}
    </div>
  );
}
