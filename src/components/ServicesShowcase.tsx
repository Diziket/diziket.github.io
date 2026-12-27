import type { ComponentType } from "react";
import { cn } from "@/lib/cn";
import { services, site, type Service } from "@/lib/content";
import { SITE_URL } from "@/lib/site-url";
import { PassArrow } from "./motion/Buttons";
import { AppSoftwareAnimation } from "./service-animations/AppSoftwareAnimation";
import { DesignAnimation } from "./service-animations/DesignAnimation";
import { ManagementAnimation } from "./service-animations/ManagementAnimation";
import { MarketingAnimation } from "./service-animations/MarketingAnimation";
import { OptimizationAnimation } from "./service-animations/OptimizationAnimation";
import { ServiceAnimationWrapper } from "./service-animations/ServiceAnimationWrapper";
import type { ServiceAnimationProps } from "./service-animations/shared";
import { WebsiteDevelopmentAnimation } from "./service-animations/WebsiteDevelopmentAnimation";

// Animation and screen-reader description for each service, by slug.
const SCENES: Record<string, { animation: ComponentType<ServiceAnimationProps>; label: string }> = {
  "website-development": {
    animation: WebsiteDevelopmentAnimation,
    label: "A website being built: wireframe, finished design, then desktop, tablet and mobile versions.",
  },
  "app-software": {
    animation: AppSoftwareAnimation,
    label: "A mobile app going from splash screen to login to dashboard, with a tablet app connected through an API.",
  },
  optimization: {
    animation: OptimizationAnimation,
    label: "A search for a local business: results, a map listing and an AI answer recommending the business.",
  },
  marketing: {
    animation: MarketingAnimation,
    label: "A campaign dashboard: an ad goes live, engagement comes in, a funnel and chart grow and a new lead arrives.",
  },
  design: {
    animation: DesignAnimation,
    label: "A brand identity taking shape: logo, typography, colour palette, moodboard and a branded app screen.",
  },
  "management-consultancy": {
    animation: ManagementAnimation,
    label: "A content calendar, task board, strategy plan and analytics joining into one connected system.",
  },
};

const pad = (n: number) => String(n).padStart(2, "0");

// Structured data: Diziket as a professional service with its six services.
function jsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: SITE_URL,
    areaServed: ["United Arab Emirates", "United Kingdom", "India", "Canada", "United States"].map((name) => ({
      "@type": "Country",
      name,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.description,
          url: `${SITE_URL}/#${s.slug}`,
          serviceType: s.tags.join(", "),
        },
      })),
    },
  };
  // Escape "<" so the JSON can't close the script tag.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function ServiceRow({ service, index }: { service: Service; index: number }) {
  const scene = SCENES[service.slug];
  const flip = index % 2 === 1;
  return (
    <article
      id={service.slug}
      aria-labelledby={`${service.slug}-title`}
      className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-20"
    >
      <div className={cn("flex flex-col items-start gap-5", flip && "lg:order-2")}>
        <span data-reveal="fade" className="font-mono text-[13px] tracking-[0.14em] text-brand">
          {pad(index + 1)} / {pad(services.length)}
        </span>
        <h3
          id={`${service.slug}-title`}
          data-reveal="focus"
          className="m-0 font-display text-[clamp(32px,3.6vw,48px)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance"
        >
          {service.title}
        </h3>
        <p data-reveal="rise" className="m-0 text-xl font-medium text-ink">
          {service.tagline}
        </p>
        <p data-reveal="rise" className="m-0 max-w-[480px] text-[17px] leading-[1.65] text-pretty text-muted">
          {service.description}
        </p>
        <ul data-reveal="fade" className="m-0 flex list-none flex-wrap gap-2 p-0">
          {service.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-line-soft bg-white px-3.5 py-1.5 text-[13px] font-semibold shadow-[0_2px_8px_rgba(10,13,26,0.07)]"
            >
              {tag}
            </li>
          ))}
        </ul>
        <a
          data-reveal="fade"
          href="#contact"
          className="hv-pass mt-2 flex items-center gap-3 rounded-full py-1 text-base font-semibold text-ink hover:text-brand"
        >
          Talk to us about {service.title.toLowerCase()}
          <PassArrow className="flex size-9 items-center justify-center rounded-full bg-brand text-white" />
        </a>
      </div>

      <div data-reveal="rise" className={cn("min-w-0", flip && "lg:order-1")}>
        <ServiceAnimationWrapper animation={scene.animation} label={scene.label} />
      </div>
    </article>
  );
}

/** Every service up close: text and a live product scene, alternating sides. */
export function ServicesShowcase() {
  return (
    <section id="services-detail" data-ground="#f9fafc" aria-labelledby="services-detail-title" className="bg-dots-soft">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd() }} />
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[clamp(56px,10vw,128px)] px-6 py-[clamp(64px,9.4vw,120px)]">
        <div className="flex max-w-[720px] flex-col gap-3.5">
          <span data-reveal="fade" className="font-mono text-[13px] tracking-[0.14em] text-brand">
            OUR SERVICES IN DETAIL
          </span>
          <h2
            id="services-detail-title"
            data-reveal="focus"
            className="m-0 font-display text-[clamp(36px,4.6vw,60px)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance"
          >
            See how each service works for your business.
          </h2>
        </div>
        {services.map((s, i) => (
          <ServiceRow key={s.slug} service={s} index={i} />
        ))}
      </div>
    </section>
  );
}
