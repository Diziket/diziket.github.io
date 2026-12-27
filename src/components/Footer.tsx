"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { servicePages, tools } from "@/lib/catalog";
import { contact, footerLinks, legalLinks, otherFirm, site, socials } from "@/lib/content";
import { Wordmark } from "./Logo";

const WORDS = ["LET’S", "TALK"];
// The footer stays pinned under the page only while it fits the window, so it lists the main services, not all of them.
/** Shorter names for the narrow two-column footer on phones. */
const SHORT: Record<string, string> = {
  "website-design-development": "Websites",
  "shopify-website-development": "Shopify stores",
  "search-engine-optimization": "SEO & AI SEO",
  "social-media-marketing": "Social media ads",
  "ai-services": "AI & automation",
};
const FOOTER_SERVICES = [
  "website-design-development",
  "shopify-website-development",
  "search-engine-optimization",
  "social-media-marketing",
  "ai-services",
];

const LABEL = "font-mono text-[11px] sm:text-[12px] tracking-[0.16em] text-subtle";
const BIG_LINK = "w-fit font-display text-[18px] sm:text-[26px] leading-[1.3] sm:leading-[1.2] font-semibold tracking-[-0.03em] text-ink transition-colors hover:text-brand";

const CLOCKS = [
  { city: "India", zone: "Asia/Kolkata" },
  { city: "UK", zone: "Europe/London" },
];

/** Local times where we work; rendered after mount (no server/client mismatch), updated every 20s. */
function Clocks() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 20_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);
  return (
    <ul className="m-0 flex list-none flex-col gap-1 p-0 text-[13px] text-muted sm:gap-1.5 sm:text-sm">
      {CLOCKS.map((c) => (
        <li key={c.zone} className="flex items-center gap-2">
          <span aria-hidden="true" className="size-2 rounded-full bg-[#22c55e]" />
          <span className="w-[3.2em] font-medium text-ink tabular-nums">
            {now
              ? new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: c.zone }).format(now)
              : "--:--"}
          </span>
          <span>
            {c.city}
            <span className="max-sm:hidden"> local time</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Footer: a full-width "LET'S TALK" with stickers on it, then a ruled grid of
 * contact, pages, services, social and where we are. It waits under the page
 * (sticky at the bottom) when it fits the window, and the big letters rise in
 * turn as it is revealed.
 */
export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ft = ref.current;
    const mark = markRef.current;
    const row = rowRef.current;
    const head = headRef.current;
    if (!ft || !mark || !row || !head) return;

    // Size the big words so they span the full width.
    const fit = () => {
      mark.style.fontSize = "100px";
      const w = mark.scrollWidth;
      if (w) mark.style.fontSize = `${(100 * row.clientWidth) / w}px`;
    };
    const pin = () => {
      // Sticky at the bottom so the page lifts off it. A footer taller than the
      // window (phones) sticks with a negative offset: its top shows first,
      // then the rest scrolls in as usual.
      ft.style.bottom = `${Math.min(0, window.innerHeight - ft.offsetHeight)}px`;
      ft.classList.add("is-pinned");
    };
    // Reveal progress, 0 to 1, as the big words scroll into view (not the whole
    // footer, which can be taller than the screen on phones).
    let last = "";
    const reveal = () => {
      const r = head.getBoundingClientRect();
      const rev = Math.max(0, Math.min(1, (window.innerHeight - r.top) / (r.height * 0.95))).toFixed(3);
      if (rev !== last) {
        last = rev;
        mark.style.setProperty("--rev", rev);
      }
    };
    const layout = () => {
      fit();
      pin();
      reveal();
    };

    document.fonts?.ready.then(layout);
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(row);
    ro.observe(document.body);
    window.addEventListener("resize", layout);
    window.addEventListener("scroll", reveal, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", layout);
      window.removeEventListener("scroll", reveal);
    };
  }, []);

  let n = 0;

  return (
    <footer
      id="about"
      ref={ref}
      className="curtain relative z-0 overflow-hidden bg-[#f4f5f8] pb-[env(safe-area-inset-bottom)] text-ink"
    >
      {/* Big words with stickers */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div ref={headRef} className="relative pt-8 pb-4 sm:pt-20 sm:pb-8">
          <div ref={rowRef} className="overflow-hidden">
            <div
              ref={markRef}
              aria-label="Let’s talk"
              role="img"
              className="curtain-mark flex w-max gap-[0.2em] font-display leading-[0.9] font-extrabold tracking-[-0.05em] whitespace-nowrap uppercase"
            >
              {WORDS.map((w) => (
                <span key={w} className="flex">
                  {[...w].map((ch) => {
                    const i = n++;
                    return (
                      <span key={i} className="L" style={{ ["--i" as string]: i }}>
                        {ch}
                      </span>
                    );
                  })}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Ruled grid */}
      <div className="border-t border-line">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 lg:grid-cols-[1.5fr_0.85fr_1fr_0.9fr_1.05fr] [&>*]:border-line [&>*]:px-4 [&>*]:py-5 sm:[&>*]:px-6 sm:[&>*]:py-9 max-lg:[&>*]:border-b max-lg:[&>*:nth-child(even)]:border-r lg:[&>*:not(:last-child)]:border-r">
          <div className="col-span-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 lg:col-span-1 lg:flex-col lg:flex-nowrap lg:items-start lg:justify-start lg:gap-5">
            <span className={`${LABEL} w-full`}>START A PROJECT</span>
            <a
              href={`mailto:${site.email}`}
              className="w-fit font-display text-[clamp(19px,2.4vw,36px)] leading-tight font-medium tracking-[-0.02em] break-all text-ink transition-colors hover:text-brand"
            >
              {site.email}
            </a>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent("Book a call")}`}
              className="group inline-flex w-fit items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[14px] sm:px-5 sm:py-3 sm:text-[15px] font-medium text-white transition-colors hover:bg-brand"
            >
              Book a free call
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          </div>

          <nav aria-label="Pages" className="flex flex-col gap-3 sm:gap-4">
            <span className={LABEL}>PAGES</span>
            <div className="flex flex-col">
              <Link href="/" className={BIG_LINK}>
                Home
              </Link>
              {footerLinks.map((l) => (
                <Link key={l.href} href={l.href} className={BIG_LINK}>
                  {l.label}
                </Link>
              ))}
            </div>
          </nav>

          <nav aria-label="Services" className="flex flex-col gap-3 sm:gap-4">
            <span className={LABEL}>SERVICES</span>
            <div className="flex flex-col gap-1 text-[14px] sm:gap-1.5 sm:text-[15px]">
              {FOOTER_SERVICES.map((slug) => servicePages.find((s) => s.slug === slug)!).map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="w-fit text-ink/85 transition-colors hover:text-brand">
                  <span className="sm:hidden">{SHORT[s.slug] ?? s.title}</span>
                  <span className="max-sm:hidden">{s.title}</span>
                </Link>
              ))}
              <Link href="/services" className="mt-1 w-fit font-medium text-brand transition-colors hover:text-ink">
                All services →
              </Link>
            </div>
          </nav>

          <div className="flex flex-col gap-5 sm:gap-8">
          <nav aria-label="Social" className="flex flex-col gap-3 sm:gap-4">
              <span className={LABEL}>SOCIAL</span>
              <div className="flex flex-col">
                {socials.map((s) => (
                  <a key={s.href} href={s.href} target="_blank" rel="noopener" className={BIG_LINK}>
                    {s.label}
                  </a>
                ))}
              </div>
            </nav>
            <nav aria-label="Free tools" className="flex flex-col gap-3 sm:gap-4">
              <span className={LABEL}>FREE TOOLS</span>
              <div className="flex flex-col gap-1 text-[14px] sm:gap-1.5 sm:text-[15px]">
                {tools.map((x) => (
                  <Link key={x.slug} href={`/tools/${x.slug}`} className="w-fit text-ink/85 transition-colors hover:text-brand">
                    {x.title}
                  </Link>
                ))}
              </div>
            </nav>
          </div>

          <address className="flex flex-col gap-2.5 not-italic sm:gap-4">
            <span className={LABEL}>HOW WE WORK</span>
            <span className="font-display text-[20px] leading-[1.15] font-semibold tracking-[-0.03em] sm:text-[26px]">{contact.address}</span>
            <span className="text-[13px] text-muted sm:text-[15px]">{contact.hours}</span>
            <Clocks />
            <div className="mt-1 flex flex-col gap-1 text-[14px] sm:gap-1.5 sm:text-[15px]">
              {contact.phones.map((p) => (
                <a key={p.href} href={p.href} className="w-fit text-ink transition-colors hover:text-brand">
                  {p.label}
                </a>
              ))}
              {contact.emails
                .filter((e) => e !== site.email)
                .map((e) => (
                  <a key={e} href={`mailto:${e}`} className="w-fit break-all text-ink transition-colors hover:text-brand">
                    {e}
                  </a>
                ))}
            </div>
          </address>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-4 text-[13px] text-muted sm:gap-y-3 sm:px-6 sm:py-6 sm:text-sm">
          <Wordmark size={22} footer />
          <span>
            © {site.copyrightYear} {site.name}
          </span>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <Link key={l.href} href={l.href} className="text-muted transition-colors hover:text-ink">
                {l.label}
              </Link>
            ))}
            <a href={otherFirm.href} target="_blank" rel="noopener" className="text-muted transition-colors hover:text-ink">
              {otherFirm.label}
            </a>
          </nav>
          <a href="#top" className="text-muted transition-colors hover:text-ink">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
