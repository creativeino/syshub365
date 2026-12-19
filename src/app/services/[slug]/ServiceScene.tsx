import Illustration3D from "@/components/art/Illustration3D";

export default function ServiceScene({ slug }: { slug: string }) {
  return <Illustration3D scene="systems" serviceSlug={slug} className="service-art" />;
}
