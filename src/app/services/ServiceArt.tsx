import Illustration3D from "@/components/art/Illustration3D";
import type { Category } from "@/components/art/Systems";

type Props =
  | { scene?: "systems"; icon: string; category?: Category }
  | { scene: "portfolio" | "journal"; icon: string; cover: string }
  | { scene: "privacy" | "terms" };

export default function ServiceArt(props: Props) {
  if (!props.scene || props.scene === "systems") {
    return (
      <Illustration3D
        scene="systems"
        category={props.category ?? "All"}
        className="service-art"
      />
    );
  }
  return <Illustration3D cover={"cover" in props ? props.cover : undefined} scene={props.scene} className="service-art" />;
}
