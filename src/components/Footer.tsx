"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import Link from "next/link";
import { servicePages, tools } from "@/lib/catalog";
import { contact, footerLinks, legalLinks, otherFirm, site, socials } from "@/lib/content";
import { Wordmark } from "./Logo";

const WORDS = ["LET’S", "TALK"];
// The footer stays pinned under the page only while it fits the window, so it lists the main services, not all of them.
const FOOTER_SERVICES = [
  "website-design-development",
  "shopify-website-development",
  "search-engine-optimization",
  "social-media-marketing",
  "ai-services",
];

const LABEL = "font-mono text-[12px] tracking-[0.16em] text-subtle";
const BIG_LINK = "w-fit font-display text-[26px] leading-[1.2] font-semibold tracking-[-0.03em] text-ink transition-colors hover:text-brand";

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
    <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-sm text-muted">
      {CLOCKS.map((c) => (
        <li key={c.zone} className="flex items-center gap-2">
          <span aria-hidden="true" className="size-2 rounded-full bg-[#22c55e]" />
          <span className="w-[3.2em] font-medium text-ink tabular-nums">
            {now
              ? new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: c.zone }).format(now)
              : "--:--"}
          </span>
          {c.city} local time
        </li>
      ))}
    </ul>
  );
}

/** A sticker that pops on with the footer, straightens on hover and can be dragged. */
function Sticker({ rot, delay, style, children }: { rot: number; delay: number; style: CSSProperties; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; dx: number; dy: number } | null>(null);
  const pos = useRef({ dx: 0, dy: 0 });

  const down = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    el.setPointerCapture(e.pointerId);
    el.classList.add("is-drag");
    drag.current = { x: e.clientX, y: e.clientY, ...pos.current };
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const el = ref.current;
    if (!d || !el) return;
    pos.current = { dx: d.dx + e.clientX - d.x, dy: d.dy + e.clientY - d.y };
    el.style.setProperty("--dx", `${pos.current.dx}px`);
    el.style.setProperty("--dy", `${pos.current.dy}px`);
  };
  const up = () => {
    drag.current = null;
    ref.current?.classList.remove("is-drag");
  };

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="stk"
      style={{ ...style, ["--rot" as string]: `${rot}deg`, ["--d" as string]: `${delay}s` }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
    >
      {children}
    </div>
  );
}

/** Every sticker uses the brand blue. */
const BLUE = "bg-[linear-gradient(135deg,#4d78ff,#1f4fe0)] text-white";
const PILL = "stk-face block rounded-full px-[clamp(14px,1.8vw,26px)] py-[clamp(6px,0.8vw,10px)] text-[clamp(13px,1.4vw,20px)] font-bold";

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
      ft.classList.remove("is-pinned");
      if (window.innerWidth >= 768 && ft.offsetHeight <= window.innerHeight) ft.classList.add("is-pinned");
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

    // Stickers pop on once the big words are mostly in view.
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          head.classList.add("is-shown");
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(head);

    document.fonts?.ready.then(layout);
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(row);
    ro.observe(document.body);
    window.addEventListener("resize", layout);
    window.addEventListener("scroll", reveal, { passive: true });
    return () => {
      io.disconnect();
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
        <div ref={headRef} className="relative pt-20 pb-8">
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

          <Sticker rot={-8} delay={0.05} style={{ left: "2%", top: "11%" }}>
            <span className={`${PILL} ${BLUE}`}>
              Replies within 24h
            </span>
          </Sticker>
          <Sticker rot={10} delay={0.2} style={{ right: "1.5%", top: "5%" }}>
            <span className={`stk-face block rounded-[999px_999px_999px_8px] ${BLUE} px-[clamp(14px,1.6vw,24px)] py-[clamp(6px,0.8vw,12px)] font-display text-[clamp(18px,2.2vw,32px)] font-extrabold italic`}>
              hi!
            </span>
          </Sticker>
          <Sticker rot={-5} delay={0.35} style={{ left: "36%", bottom: "3%" }}>
            <span className={`${PILL} ${BLUE}`}>
              Open for new projects
            </span>
          </Sticker>
          <Sticker rot={14} delay={0.5} style={{ right: "14%", bottom: "6%" }}>
            <svg viewBox="0 0 48 48" className="block w-[clamp(40px,5vw,72px)]">
              <defs>
                <linearGradient id="stkStar" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#4d78ff" />
                  <stop offset="1" stopColor="#1f4fe0" />
                </linearGradient>
              </defs>
              <path
                d="M24 3l6.3 13 14.2 2-10.3 10 2.5 14.2L24 35.4 11.3 42.2l2.5-14.2L3.5 18l14.2-2z"
                fill="url(#stkStar)"
                stroke="#fff"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
            </svg>
          </Sticker>
        </div>
      </div>

      {/* Ruled grid */}
      <div className="border-t border-line">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.85fr_1fr_0.9fr_1.05fr] [&>*]:border-line [&>*]:px-4 [&>*]:py-9 sm:[&>*]:px-6 max-lg:[&>*]:border-b lg:[&>*:not(:last-child)]:border-r">
          <div className="flex flex-col gap-5">
            <span className={LABEL}>START A PROJECT</span>
            <a
              href={`mailto:${site.email}`}
              className="w-fit font-display text-[clamp(26px,2.4vw,36px)] leading-tight font-medium tracking-[-0.02em] break-all text-ink transition-colors hover:text-brand"
            >
              {site.email}
            </a>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent("Book a call")}`}
              className="group inline-flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-3 text-[15px] font-medium text-white transition-colors hover:bg-brand"
            >
              Book a free call
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          </div>

          <nav aria-label="Pages" className="flex flex-col gap-4">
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

          <nav aria-label="Services" className="flex flex-col gap-4">
            <span className={LABEL}>SERVICES</span>
            <div className="flex flex-col gap-1.5 text-[15px]">
              {FOOTER_SERVICES.map((slug) => servicePages.find((s) => s.slug === slug)!).map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="w-fit text-ink/85 transition-colors hover:text-brand">
                  {s.title}
                </Link>
              ))}
              <Link href="/services" className="mt-1 w-fit font-medium text-brand transition-colors hover:text-ink">
                All services →
              </Link>
            </div>
          </nav>

          <div className="flex flex-col gap-8">
          <nav aria-label="Social" className="flex flex-col gap-4">
              <span className={LABEL}>SOCIAL</span>
              <div className="flex flex-col">
                {socials.map((s) => (
                  <a key={s.href} href={s.href} target="_blank" rel="noopener" className={BIG_LINK}>
                    {s.label}
                  </a>
                ))}
              </div>
            </nav>
            <nav aria-label="Free tools" className="flex flex-col gap-4">
              <span className={LABEL}>FREE TOOLS</span>
              <div className="flex flex-col gap-1.5 text-[15px]">
                {tools.map((x) => (
                  <Link key={x.slug} href={`/tools/${x.slug}`} className="w-fit text-ink/85 transition-colors hover:text-brand">
                    {x.title}
                  </Link>
                ))}
              </div>
            </nav>
          </div>

          <address className="flex flex-col gap-4 not-italic">
            <span className={LABEL}>HOW WE WORK</span>
            <span className="font-display text-[26px] leading-[1.15] font-semibold tracking-[-0.03em]">{contact.address}</span>
            <span className="text-[15px] text-muted">{contact.hours}</span>
            <Clocks />
            <div className="mt-1 flex flex-col gap-1.5 text-[15px]">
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
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-6 text-sm text-muted sm:px-6">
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
