import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Motion } from "@/components/motion/Motion";
import { PageHero, PageLoading, PageShell } from "@/components/PageShell";
import { tools } from "@/lib/catalog";

// Placeholder for each tool until it's built.

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  // invoice-creator has its own page (../invoice-creator).
  return tools.filter((t) => t.slug !== "invoice-creator").map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = tools.find((x) => x.slug === slug);
  return t ? { title: t.title, description: t.short, alternates: { canonical: `/tools/${t.slug}` }, robots: { index: false } } : {};
}

async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const t = tools.find((x) => x.slug === slug);
  if (!t) notFound();
  return (
    <>
      <PageHero eyebrow={<Link href="/tools" className="text-brand hover:text-ink">Free tools</Link>} title={t.title} lead={t.short}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-[#f4f5f8] px-5 py-3 font-medium text-ink">Coming soon</span>
          <Link href="/check" className="rounded-full bg-ink px-6 py-3.5 font-semibold text-white hover:bg-brand hover:text-white">
            Try the free visibility check
          </Link>
        </div>
      </PageHero>
      <Motion />
    </>
  );
}

// The page frame renders straight away; the part that depends on the URL loads inside Suspense.
export default function Page({ params }: Props) {
  return (
    <PageShell motion={false}>
      <Suspense fallback={<PageLoading />}>
        <ToolPage params={params} />
      </Suspense>
    </PageShell>
  );
}
