import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BackLink from "@/components/BackLink";
import PageHeading from "@/components/PageHeading";
import posts from "@/data/blogPosts.json";
import articles from "@/data/blogArticles.json";

type Props = { params: Promise<{ slug: string }> };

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
          <header className="mb-8">
            <p className="service-kicker mb-4">{post.category} · {post.read}</p>
            <PageHeading intro={intro} emphasis={emphasis} />
            <p className="text-slate-600">By SysHub365 · {post.date}</p>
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
