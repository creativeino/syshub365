import ButtonLabel from "@/components/ButtonLabel";
import Link from "next/link";

export default function BackLink({ href = "/", label = "Back to Home" }: { href?: string; label?: string }) {
  return (
    <Link
      href={href}
      className="hero-button hero-button-small inline-flex mb-6"
    >
      <ButtonLabel><span aria-hidden="true">←</span> {label}</ButtonLabel>
    </Link>
  );
}
