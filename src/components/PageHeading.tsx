type PageHeadingProps = {
  intro: string;
  emphasis: string;
  className?: string;
};

export default function PageHeading({ intro, emphasis, className = "" }: PageHeadingProps) {
  return (
    <h1 className={`page-heading mb-5 max-w-3xl text-balance text-4xl leading-[1.1] font-medium tracking-tight text-[#020c21] sm:text-5xl lg:text-6xl [overflow-wrap:anywhere] ${className}`}>
      {intro}{" "}
      {emphasis && <strong className="block font-extrabold">{emphasis}</strong>}
    </h1>
  );
}
