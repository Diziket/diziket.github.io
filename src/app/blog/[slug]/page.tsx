import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Motion } from "@/components/motion/Motion";
import { PageHero, PageLoading, PageShell } from "@/components/PageShell";
import { formatDate, getPost, getPosts } from "@/lib/blog";
import { Prose } from "@/lib/markdown";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  const posts = getPosts().map((p) => ({ slug: p.slug }));
  // Next needs at least one path; the placeholder just 404s.
  return posts.length ? posts : [{ slug: "_none" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt, alternates: { canonical: `/blog/${p.slug}` }, openGraph: { type: "article", publishedTime: p.date } };
}

async function PostPage({ params }: Props) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  return (
    <>
      <PageHero
        eyebrow={
          <>
            <Link href="/blog" className="text-brand hover:text-ink">
              Blog
            </Link>
            {p.date && <> · {formatDate(p.date)}</>}
          </>
        }
        title={p.title}
        lead={p.excerpt}
      />
      <article className="bg-white">
        <div className="mx-auto max-w-[1240px] px-6 pb-[clamp(80px,10vw,140px)]">
          <Prose source={p.body} />
        </div>
      </article>
      <Motion />
    </>
  );
}

// The page frame renders straight away; the part that depends on the URL loads inside Suspense.
export default function Page({ params }: Props) {
  return (
    <PageShell motion={false}>
      <Suspense fallback={<PageLoading />}>
        <PostPage params={params} />
      </Suspense>
    </PageShell>
  );
}
