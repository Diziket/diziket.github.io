import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DESIGNED_SERVICES } from "@/components/design/services";
import { Motion } from "@/components/motion/Motion";
import { ContactCta } from "@/components/Sections";
import { EYEBROW, H2, PageHero, PageLoading, PageShell } from "@/components/PageShell";
import { servicePage, servicePages, workSteps } from "@/lib/catalog";
import { site } from "@/lib/content";
import { SITE_URL as siteUrl } from "@/lib/site-url";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = servicePage((await params).slug);
  if (!s) return {};
  return { title: `${s.title} services`, description: s.intro, alternates: { canonical: `/services/${s.slug}` } };
}

async function ServiceDetail({ params }: Props) {
  const s = servicePage((await params).slug);
  if (!s) notFound();
  const Designed = DESIGNED_SERVICES[s.slug];
  const related = servicePages.filter((o) => o.group === s.group && o.slug !== s.slug).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: s.title,
        description: s.intro,
        serviceType: s.title,
        url: `${siteUrl}/services/${s.slug}`,
        provider: { "@type": "Organization", name: site.name, url: siteUrl },
        areaServed: ["India", "United Arab Emirates", "United Kingdom", "Canada", "United States"],
      },
      {
        "@type": "FAQPage",
        mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  const ld = <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />;

  // Services with a finished design render it; the rest keep the simple template below.
  if (Designed)
    return (
      <>
        {ld}
        <Designed />
      </>
    );

  return (
    <>
      {ld}
      <PageHero
        eyebrow={
          <>
            <Link href="/services" className="text-brand hover:text-ink">
              Services
            </Link>{" "}
            / {s.title}
          </>
        }
        title={s.headline}
        lead={s.intro}
      >
        <div data-reveal="fade" className="flex flex-wrap items-center gap-3">
          <Link href="/contact" className="rounded-full bg-ink px-6 py-3.5 font-semibold text-white transition-colors hover:bg-brand hover:text-white">
            Get a free quote
          </Link>
          <Link href="/portfolio" className="rounded-full border border-line px-6 py-3.5 font-semibold text-ink hover:border-ink hover:text-ink">
            See our work
          </Link>
        </div>
      </PageHero>

      {/* What's included */}
      <section className="bg-white">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-10 px-6 pb-[clamp(80px,10vw,130px)]">
          <h2 data-reveal="focus" className={H2}>
            What’s included
          </h2>
          <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {s.includes.map((x, i) => (
              <li key={x.title} data-reveal="rise" className="flex flex-col gap-3 rounded-3xl bg-[#f4f5f8] p-7">
                <span className="font-mono text-sm text-subtle">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-[22px] leading-tight font-semibold tracking-[-0.02em]">{x.title}</span>
                <span className="text-muted">{x.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How we work */}
      <section className="dk bg-dots-dark bg-navy text-dk-text">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-10 px-6 py-[clamp(80px,10vw,130px)]">
          <div className="flex flex-col gap-4">
            <p className="m-0 font-mono text-[13px] tracking-[0.14em] text-dk-link uppercase">How we work</p>
            <h2 data-reveal="focus" className={`${H2} text-white`}>
              Four steps, no surprises
            </h2>
          </div>
          <ol className="m-0 grid list-none gap-px overflow-hidden rounded-3xl bg-navy-line p-0 sm:grid-cols-2 lg:grid-cols-4">
            {workSteps.map((w, i) => (
              <li key={w.title} data-reveal="rise" className="flex flex-col gap-3 bg-navy p-7">
                <span className="font-mono text-sm text-dk-link">0{i + 1}</span>
                <span className="font-display text-[22px] font-semibold tracking-[-0.02em] text-white">{w.title}</span>
                <span className="text-dk-muted">{w.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-6 py-[clamp(80px,10vw,130px)] lg:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col gap-4">
            <p className={EYEBROW}>Questions</p>
            <h2 data-reveal="focus" className={H2}>
              Good to know
            </h2>
          </div>
          <div className="flex flex-col">
            {s.faqs.map((f) => (
              <details key={f.q} className="group border-t border-line py-6 last:border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-[21px] font-semibold tracking-[-0.02em]">
                  {f.q}
                  <span aria-hidden="true" className="text-2xl text-subtle transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="m-0 mt-3 max-w-[640px] text-[17px] text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-white">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-6 pb-[clamp(80px,10vw,130px)]">
            <p className={EYEBROW}>Related services</p>
            <ul className="m-0 grid list-none gap-3 p-0 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/services/${r.slug}`} className="group flex h-full flex-col gap-2 rounded-3xl border border-line p-6 text-ink hover:border-ink hover:text-ink">
                    <span className="flex justify-between font-display text-[20px] font-semibold tracking-[-0.02em]">
                      {r.title}
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                    <span className="text-muted">{r.short}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <ContactCta />
      <Motion />
    </>
  );
}

// The page frame renders straight away; the part that depends on the URL loads inside Suspense.
export default function Page({ params }: Props) {
  return (
    <PageShell motion={false} cta={false}>
      <Suspense fallback={<PageLoading />}>
        <ServiceDetail params={params} />
      </Suspense>
    </PageShell>
  );
}
