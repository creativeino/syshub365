"use client";

import Scene3D from "./Scene3D";
import SceneRouter, { type SceneName } from "./scenes/CoreScenes";
import ServiceSceneRouter from "./scenes/ServiceScenes3D";

const THEME: Record<SceneName, { accent: string; secondary: string }> = {
  techcore: { accent: "#1595d3", secondary: "#38bdf8" },
  globe: { accent: "#0ea5e9", secondary: "#5eead4" },
  team: { accent: "#1595d3", secondary: "#2dd4bf" },
  systems: { accent: "#1595d3", secondary: "#38bdf8" },
  portfolio: { accent: "#0284c7", secondary: "#38bdf8" },
  journal: { accent: "#0ea5e9", secondary: "#67e8f9" },
  privacy: { accent: "#0891b2", secondary: "#5eead4" },
  terms: { accent: "#1595d3", secondary: "#67e8f9" },
  notfound: { accent: "#1595d3", secondary: "#38bdf8" },
};

const CATEGORY_THEME: Record<string, { accent: string; secondary: string }> = {
  "AI & Data": { accent: "#0284c7", secondary: "#22d3ee" },
  "Cloud & Security": { accent: "#0891b2", secondary: "#5eead4" },
  "Design & Growth": { accent: "#0ea5e9", secondary: "#7dd3fc" },
  Engineering: { accent: "#1595d3", secondary: "#38bdf8" },
};

export default function Illustration3DInner({
  scene,
  category,
  cover,
  serviceSlug,
  className,
  label,
}: {
  scene: SceneName;
  category?: string;
  cover?: string;
  serviceSlug?: string;
  className?: string;
  label?: string;
}) {
  const palette =
    (scene === "systems" && category && CATEGORY_THEME[category]) || THEME[scene];

  return (
    <Scene3D
      accent={palette.accent}
      secondary={palette.secondary}
      className={className}
      label={label}
    >
      {rig =>
        serviceSlug ? (
          <ServiceSceneRouter slug={serviceSlug} {...rig} />
        ) : (
          <SceneRouter name={scene} category={category} cover={cover} {...rig} />
        )
      }
    </Scene3D>
  );
}
