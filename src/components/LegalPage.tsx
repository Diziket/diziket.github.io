import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero, PageShell } from "./PageShell";
import { legalPages } from "@/lib/catalog";
import { isPlaceholder, Prose, readContent } from "@/lib/markdown";

// Legal pages read their text from src/content/legal/<slug>.md.

export function legalMetadata(slug: string): Metadata {
  const page = legalPages.find((p) => p.slug === slug);
  const raw = readContent("legal", slug) ?? "";
  return {
    title: page?.title,
    alternates: { canonical: `/${slug}` },
    // Keep the placeholder out of Google until the real text is in.
    ...(isPlaceholder(raw) ? { robots: { index: false } } : {}),
  };
}

export function LegalPage({ slug }: { slug: string }) {
  const page = legalPages.find((p) => p.slug === slug);
  const raw = readContent("legal", slug);
  if (!page || raw === null) notFound();
  return (
    <PageShell cta={false}>
      <PageHero eyebrow="Legal" title={page.title} />
      <section className="bg-white">
        <div className="mx-auto max-w-[1240px] px-6 pb-[clamp(80px,10vw,140px)]">
          {isPlaceholder(raw) ? (
            <p className="m-0 max-w-[640px] rounded-3xl bg-[#f4f5f8] p-7 text-[17px] text-muted">
              This page is being updated. For questions, email <a href="mailto:hello@diziket.com" className="text-brand underline">hello@diziket.com</a>.
            </p>
          ) : (
            <Prose source={raw} />
          )}
        </div>
      </section>
    </PageShell>
  );
}
