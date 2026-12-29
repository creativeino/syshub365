import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BackLink from "@/components/BackLink";
import PageHeading from "@/components/PageHeading";
import ServiceArt from "../../services/ServiceArt";
import posts from "@/data/blogPosts.json";
import articles from "@/data/blogArticles.json";

type Props = { params: Promise<{ slug: string }> };

const topicIcons: Record<string, string> = {
  "Web Systems": "M3 4h18v16H3ZM3 9h18M10 12l-3 3 3 3m4-6 3 3-3 3",
  "AI Integration": "M12 2Q13 11 22 12Q13 13 12 22Q11 13 2 12Q11 11 12 2ZM19 2v5m-2-2h4",
  "UI/UX Design": "M3 3h18v18H3ZM3 9h18M10 9v12",
  "Cloud & DevOps": "M6 18a5 5 0 0 1 0-10 7 7 0 0 1 13 2 4 4 0 0 1-1 8ZM9 13l3-3 3 3m-3-3v11",
  Cybersecurity: "M12 2 3 6v5q0 7 9 11 9-4 9-11V6ZM8 12l3 3 5-6",
  "MVP Development": "M4 13 13 2v8h7l-9 12v-9Z",
};

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = posts.find(item => item.slug === slug);
  if (!post) notFound();
  return { title: post.title + " | SysHub365", description: post.excerpt };
}

export default async function Article({ params }: Props) {
  const { slug } = await params;
  const index = posts.findIndex(item => item.slug === slug);
  if (index < 0) notFound();
  const post = posts[index];
  const next = posts[(index + 1) % posts.length];
  const [intro, emphasis] = post.title.split(": ");
  return (
    <div className="min-h-screen bg-[#f4f8fc] text-[#020c21]">
      <main className="mx-auto max-w-5xl px-5 pt-32 pb-20">
        <BackLink href="/blog#articles" label="All Articles" />
        <article>
          <header className="mb-8 grid items-center gap-4 md:grid-cols-[1fr_32%]">
            <div>
            <p className="service-kicker mb-4">{post.category} · {post.read}</p>
            <PageHeading intro={intro} emphasis={emphasis} />
            <p className="text-slate-600">By SysHub365 · {post.date}</p>
            </div>
            <div className="mx-auto w-full max-w-72">
              <ServiceArt scene="journal" cover={post.image} icon={topicIcons[post.category] ?? topicIcons["Web Systems"]} />
            </div>
          </header>
          <div className="relative aspect-[2/1] overflow-hidden rounded-3xl shadow-lg">
            <Image src={post.image} alt="" fill sizes="(max-width: 1024px) 100vw, 984px" className="object-cover" />
          </div>
          <div className="mx-auto my-12 max-w-[68ch] space-y-7 text-lg leading-8 text-slate-700">
            <p className="border-l-2 border-sky-500 pl-5 text-xl font-medium text-slate-950">{post.excerpt}</p>
            {articles[slug as keyof typeof articles].map(paragraph => <p key={paragraph.slice(0,40)}>{paragraph}</p>)}
          </div>
        </article>
        <Link href={next.href} className="glass-surface block rounded-3xl p-8 hover:text-sky-700">
          <span className="service-kicker">Next article ↗</span>
          <strong className="mt-2 block text-2xl tracking-tight">{next.title}</strong>
        </Link>
      </main>
    </div>
  );
}
