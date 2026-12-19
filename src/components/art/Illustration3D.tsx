"use client";

import dynamic from "next/dynamic";
import type { SceneName } from "./scenes/CoreScenes";

function IllustrationFallback({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative flex aspect-[6/5] w-full max-w-[520px] items-center justify-center justify-self-center ${className}`}
    >
      <div className="h-32 w-32 animate-pulse rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.38)_0%,rgba(21,149,211,0.12)_55%,transparent_75%)]" />
    </div>
  );
}

const LazyIllustration3D = dynamic(() => import("./Illustration3DInner"), {
  ssr: false,
  loading: () => <IllustrationFallback />,
});

/**
 * Interactive WebGL 3D illustration loader (client-only, zero SSR hydration mismatch).
 */
export default function Illustration3D({
  scene,
  category,
  serviceSlug,
  className,
  label,
}: {
  scene: SceneName;
  category?: string;
  serviceSlug?: string;
  className?: string;
  label?: string;
}) {
  return (
    <LazyIllustration3D
      scene={scene}
      category={category}
      serviceSlug={serviceSlug}
      className={className}
      label={label}
    />
  );
}
