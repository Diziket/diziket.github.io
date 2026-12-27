import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Motion } from "@/components/motion/Motion";
import { EYEBROW, H2, PageHero, PageLoading, PageShell } from "@/components/PageShell";
import { servicePage } from "@/lib/catalog";
import { caseStudies, projects } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => {
  const p = projects.find((x) => x.slug === slug);
  const study = caseStudies[slug];
  return p && study ? { ...p, study } : undefined;
};

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = find((await params).slug);
  if (!p) return {};
  return { title: `${p.name} case study`, description: `How Diziket worked with ${p.name}: ${p.meta}.`, alternates: { canonical: `/portfolio/${p.slug}` } };
}

async function CaseStudy({ params }: Props) {
  const p = find((await params).slug);
  if (!p) notFound();
  const { study } = p;
  const services = study.services.map(servicePage).filter((s) => s !== undefined);
  const others = projects.filter((x) => x.slug !== p.slug && x.slug in caseStudies);

  return (
    <>
      <PageHero
        eyebrow={
          <>
            <Link href="/portfolio" className="text-brand hover:text-ink">
              Portfolio
            </Link>{" "}
            / Case study
          </>
        }
        title={p.name}
        lead={p.meta}
      >
        <div data-reveal="fade" className="flex flex-wrap items-center gap-3">
          <a href={p.url} target="_blank" rel="noopener" className="rounded-full bg-ink px-6 py-3.5 font-semibold text-white transition-colors hover:bg-brand hover:text-white">
            Visit the website ↗
          </a>
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="rounded-full border border-line px-4 py-2 text-sm text-muted hover:border-ink hover:text-ink">
              {s.title}
            </Link>
          ))}
        </div>
      </PageHero>

      <section className="bg-white">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-6 pb-[clamp(80px,10vw,130px)] lg:grid-cols-[1.25fr_1fr]">
          {/* The full homepage, scrollable inside a browser frame */}
          <div data-reveal="rise" className="overflow-hidden rounded-[28px] border border-line bg-[#f4f5f8] lg:sticky lg:top-28 lg:self-start">
            <div className="flex items-center gap-1.5 border-b border-line px-4 py-3" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-line" />
              <span className="size-2.5 rounded-full bg-line" />
              <span className="size-2.5 rounded-full bg-line" />
              <span className="ml-3 truncate font-mono text-xs text-subtle">{p.url.replace(/^https?:\/\//, "")}</span>
            </div>
            <div tabIndex={0} aria-label={`${p.name} homepage, scroll to see it all`} className="max-h-[70vh] overflow-y-auto overscroll-contain">
              <Image src={p.image} alt={`${p.name} homepage, full length`} width={1000} height={p.imageHeight} sizes="(min-width: 1024px) 680px, 100vw" className="block w-full" />
            </div>
          </div>

          <div className="flex flex-col gap-12">
            {study.challenge && (
              <div className="flex flex-col gap-4">
                <p className={EYEBROW}>The challenge</p>
                <p className="m-0 text-[19px] text-ink">{study.challenge}</p>
              </div>
            )}
            {study.work && study.work.length > 0 && (
              <div className="flex flex-col gap-4">
                <p className={EYEBROW}>What we did</p>
                <ul className="m-0 flex list-none flex-col p-0">
                  {study.work.map((w) => (
                    <li key={w} className="border-t border-line py-4 text-[17px] last:border-b">
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {study.results && study.results.length > 0 && (
              <dl className="m-0 grid grid-cols-2 gap-6">
                {study.results.map((r) => (
                  <div key={r.label} className="flex flex-col-reverse gap-1">
                    <dt className="text-muted">{r.label}</dt>
                    <dd className="m-0 font-display text-[48px] leading-none font-semibold tracking-[-0.04em] text-brand">{r.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="flex flex-col gap-4 rounded-3xl bg-[#f4f5f8] p-7">
              <h2 className={`${H2} !text-[32px]`}>Want something like this?</h2>
              <p className="m-0 text-muted">Tell us about your business and we’ll send a plan and a fixed quote.</p>
              <Link href="/contact" className="w-fit rounded-full bg-ink px-6 py-3.5 font-semibold text-white hover:bg-brand hover:text-white">
                Start a project
              </Link>
            </div>
            {others.length > 0 && (
              <div className="flex flex-col gap-3">
                <p className={EYEBROW}>More case studies</p>
                {others.map((o) => (
                  <Link key={o.slug} href={`/portfolio/${o.slug}`} className="group flex items-center justify-between border-t border-line py-4 text-ink last:border-b hover:text-brand">
                    <span>
                      <span className="font-semibold">{o.name}</span> <span className="text-muted">· {o.meta}</span>
                    </span>
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
      <Motion />
    </>
  );
}

// The page frame renders straight away; the part that depends on the URL loads inside Suspense.
export default function Page({ params }: Props) {
  return (
    <PageShell motion={false}>
      <Suspense fallback={<PageLoading />}>
        <CaseStudy params={params} />
      </Suspense>
    </PageShell>
  );
}
