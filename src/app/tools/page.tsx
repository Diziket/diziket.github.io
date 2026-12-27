import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, PageShell } from "@/components/PageShell";
import { tools } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Free tools: SEO audit, invoice creator and GMB audit",
  description: "Free tools from Diziket for small businesses: check your SEO, make an invoice and audit your Google Business Profile.",
  alternates: { canonical: "/tools" },
};

export default function ToolsPage() {
  return (
    <PageShell>
      <PageHero eyebrow="Free tools" title="Free tools for your business" lead="Quick checks and helpers we use ourselves. No sign-up needed." />
      <section className="bg-white">
        <ul className="m-0 mx-auto grid max-w-[1240px] list-none gap-3 px-6 pb-[clamp(80px,10vw,140px)] md:grid-cols-2">
          {[...tools.map((t) => ({ href: `/tools/${t.slug}`, title: t.title, short: t.short })), { href: "/check", title: "Free Visibility Check", short: "See if Google, Maps and AI tools recommend you to new customers." }].map((t) => (
            <li key={t.href} data-reveal="rise">
              <Link href={t.href} className="group flex h-full flex-col gap-3 rounded-3xl bg-[#f4f5f8] p-8 text-ink hover:bg-ink hover:text-white">
                <span className="flex justify-between font-display text-[28px] font-semibold tracking-[-0.02em]">
                  {t.title}
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </span>
                <span className="text-muted group-hover:text-white/70">{t.short}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
