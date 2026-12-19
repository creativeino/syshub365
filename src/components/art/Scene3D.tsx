"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Component, useEffect, useRef, useState, useSyncExternalStore, type MutableRefObject, type ReactNode } from "react";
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

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const group = groupRef.current;
    if (!group) return;

    boostRef.current = THREE.MathUtils.lerp(boostRef.current, 0, dt * 2.8);
    dragSpinRef.current.rx = THREE.MathUtils.lerp(dragSpinRef.current.rx, 0, dt * 2.2);
    dragSpinRef.current.ry = THREE.MathUtils.lerp(dragSpinRef.current.ry, 0, dt * 2.2);

    const targetX = pointerRef.current.y * 0.34 + dragSpinRef.current.rx;
    const targetY = pointerRef.current.x * 0.56 + dragSpinRef.current.ry;
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetX, dt * 5);
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetY, dt * 5);

    if (!reducedMotion) {
      group.position.y = Math.sin(state.clock.elapsedTime * 1.15) * 0.09;
    }
  });

  return <group ref={groupRef}>{children}</group>;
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

  const [inView, setInView] = useState(true);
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
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      envCleanupRef.current?.();
      envCleanupRef.current = null;
    };
  }, []);

  const defaultFallback = fallback ?? (
    <div className="flex h-full w-full items-center justify-center">
      <div
        className="h-28 w-28 animate-spin rounded-full border-2 border-white/60 border-t-[#1595d3]"
        style={{ animationDuration: "2.4s" }}
      />
    </div>
  );

  return (
    <div
      ref={containerRef}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      onPointerDown={event => {
        if (event.pointerType === "mouse") {
          dragRef.current = { active: true, x: event.clientX, y: event.clientY };
        }
      }}
      onPointerMove={event => {
        if (event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        pointerRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        pointerRef.current.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;

        if (dragRef.current.active) {
          const dx = event.clientX - dragRef.current.x;
          const dy = event.clientY - dragRef.current.y;
          dragRef.current.x = event.clientX;
          dragRef.current.y = event.clientY;
          dragSpinRef.current.ry += dx * 0.014;
          dragSpinRef.current.rx += dy * 0.01;
        }
      }}
      onPointerUp={() => {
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
        boostRef.current = 1;
      }}
      className={`relative aspect-[6/5] w-full max-w-[540px] cursor-grab justify-self-center select-none active:cursor-grabbing ${className}`}
    >
      {/* Crisp studio radial aura (zero GPU blur cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[4%] rounded-full"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${secondary}3a 0%, ${accent}1a 38%, transparent 70%)`,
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

      {contextLost ? (
        defaultFallback
      ) : (
        <WebGLErrorBoundary fallback={defaultFallback}>
          <Canvas
            camera={{ position: [0, 0.28, 6.0], fov: 34 }}
            dpr={[1, 1.75]}
            frameloop={inView && !reducedMotion ? "always" : "demand"}
            gl={{
              alpha: true,
              antialias: true,
              stencil: false,
              powerPreference: "high-performance",
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.18,
            }}
            onCreated={({ gl, scene }) => {
              envCleanupRef.current?.();
              envCleanupRef.current = attachStudioEnvironment(gl, scene);
              const canvas = gl.domElement;
              const onLost = (e: Event) => {
                e.preventDefault();
                setContextLost(true);
              };
              const onRestored = () => setContextLost(false);
              canvas.addEventListener("webglcontextlost", onLost, false);
              canvas.addEventListener("webglcontextrestored", onRestored, false);
            }}
          >
            {/* Crisp cinema 3-point + rim studio lighting */}
            <ambientLight intensity={0.42} color="#e8f6ff" />
            <hemisphereLight args={["#eef9ff", "#071f47", 0.95]} />
            <directionalLight position={[6, 8, 6]} intensity={2.4} color="#ffffff" />
            <directionalLight position={[-6, 4, -4]} intensity={1.5} color={secondary} />
            <pointLight position={[0, -3.2, 3.5]} intensity={1.6} color={accent} distance={10} />
            <pointLight position={[2, 4, -3]} intensity={1.4} color="#a5f3fc" distance={9} />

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
