import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, PageShell } from "@/components/PageShell";
import { formatDate, getPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "News & blogs: SEO, marketing, websites and AI",
  description: "Practical guides from Diziket on SEO, social media, websites and AI for growing businesses.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getPosts();
  return (
    <PageShell>
      <PageHero eyebrow="News & blogs" title="Ideas to help you grow" lead="Practical guides on SEO, marketing, websites and AI, written by our team." />
      <section className="bg-white">
        <div className="mx-auto max-w-[1240px] px-6 pb-[clamp(80px,10vw,140px)]">
          {posts.length === 0 ? (
            <p className="m-0 max-w-[640px] rounded-3xl bg-[#f4f5f8] p-7 text-[17px] text-muted">New posts are on their way. Check back soon.</p>
          ) : (
            <ul className="m-0 grid list-none gap-3 p-0 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => (
                <li key={p.slug} data-reveal="rise">
                  <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col gap-3 rounded-3xl bg-[#f4f5f8] p-7 text-ink hover:bg-ink hover:text-white">
                    <span className="font-mono text-xs tracking-[0.1em] text-subtle uppercase group-hover:text-white/60">{formatDate(p.date)}</span>
                    <span className="font-display text-[24px] leading-tight font-semibold tracking-[-0.02em]">{p.title}</span>
                    <span className="text-muted group-hover:text-white/70">{p.excerpt}</span>
                    <span className="mt-auto pt-2 font-medium">Read →</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </PageShell>
  );
}
