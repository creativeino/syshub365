import ButtonLabel from "@/components/ButtonLabel";
import Link from "next/link";
import BackLink from "@/components/BackLink";
import PageHeading from "@/components/PageHeading";
import ServiceArt from "../services/ServiceArt";
import posts from "@/data/blogPosts.json";
import Articles from "./Articles";

export const metadata = { title: "Engineering Blog" };

export default function Blog() {
  return (
    <div className="min-h-screen bg-[#f4f8fc] text-[#020c21]">
      <main className="mx-auto max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:px-10">
        <BackLink />
        <section className="service-intro">
          <div>
            <p className="service-kicker">SysHub365 Blog</p>
            <PageHeading intro="Engineering" emphasis="Insights." />
            <p>Explore how our teams design interfaces, build reliable software and bring new products to market.</p>
            <Link href={posts[0].href} className="hero-button inline-flex"><ButtonLabel arrow>Read featured article</ButtonLabel></Link>
          </div>
          <ServiceArt scene="journal" cover={posts[0].image} icon="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14M5 9l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1" />
        </section>
        <Articles />
      </main>
    </div>
  );
}
