import type { ReactNode } from "react";
import { reviews, site } from "@/lib/content";

type Review = (typeof reviews)[number];

const STAR = "M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z";

/** Google "G" mark, in Google's four colours. */
function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="size-6 flex-none sm:size-7">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

const PILL =
  "inline-flex min-w-0 items-center gap-2.5 rounded-full border border-line bg-white py-2.5 pr-4 pl-3 shadow-[0_6px_20px_-12px_rgba(10,13,26,0.25)] sm:gap-3 sm:py-2.5 sm:pr-4 sm:pl-3";

/** Review-platform pill: icon, small label, a line below; a link with an arrow when href is set. */
function ProofPill({ href, label, icon, children }: { href: string; label: string; icon: ReactNode; children: ReactNode }) {
  const inner = (
    <>
      {icon}
      <span className="flex min-w-0 flex-1 flex-col gap-1 leading-none">{children}</span>
    </>
  );
  if (!href) {
    return (
      <span role="img" aria-label={label} className={PILL}>
        {inner}
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      aria-label={`${label} (opens in a new tab)`}
      className={`group ${PILL} transition-colors hover:border-ink`}
    >
      {inner}
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="hidden size-4 flex-none text-ink transition-transform group-hover:translate-x-0.5 sm:block">
        <path d="M1.5 8h13M9 2.5 14.5 8 9 13.5" />
      </svg>
    </a>
  );
}

/** Trustpilot-style green star tile. */
function TrustpilotMark() {
  return (
    <span aria-hidden="true" className="grid size-6 flex-none place-items-center rounded-md bg-[#00B67A] sm:size-7">
      <svg viewBox="0 0 20 20" className="size-5 text-white">
        <path fill="currentColor" d={STAR} />
      </svg>
    </span>
  );
}

function ReviewProof() {
  return (
    // Side by side on every screen; on phones each pill takes half the row.
    <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:gap-3">
      <ProofPill href={site.googleReviewsUrl} label="5 stars on Google Reviews" icon={<GoogleG />}>
        <small className="text-xs font-medium whitespace-nowrap text-muted">Google Reviews</small>
        <span className="flex gap-0.5 text-[#F5A623]">
          {Array.from({ length: 5 }, (_, i) => (
            <svg key={i} viewBox="0 0 20 20" aria-hidden="true" className="size-3 sm:size-3.5">
              <path fill="currentColor" d={STAR} />
            </svg>
          ))}
        </span>
      </ProofPill>
      <ProofPill href={site.trustpilotUrl} label="Read our reviews on Trustpilot" icon={<TrustpilotMark />}>
        <small className="text-xs font-medium text-muted">Trustpilot</small>
        <span className="truncate text-[13px] font-semibold text-ink">Read reviews</span>
      </ProofPill>
    </div>
  );
}

function Card({ r }: { r: Review }) {
  return (
    <figure className="m-0 mr-4 flex w-[min(380px,82vw)] flex-none flex-col gap-5 rounded-3xl border border-line bg-white p-7 shadow-[0_10px_30px_-18px_rgba(10,13,26,0.18)]">
      <span aria-label="5 out of 5 stars" role="img" className="text-lg tracking-[2px] text-[#F5A623]">
        ★★★★★
      </span>
      <blockquote className="m-0 text-[17px] leading-[1.6] text-pretty">{r.quote}</blockquote>
      <figcaption className="mt-auto flex flex-col gap-0.5">
        <strong className="text-base font-semibold">{r.name}</strong>
        <span className="text-sm text-muted">{r.company}</span>
      </figcaption>
    </figure>
  );
}

/** One row of cards, doubled so the loop is seamless. */
function Row({ items, reverse, seconds }: { items: Review[]; reverse?: boolean; seconds: number }) {
  return (
    <div className="mask-fade-x overflow-hidden">
      <div
        className={`rv-track flex w-max items-stretch ${reverse ? "is-reverse" : ""}`}
        style={{ animationDuration: `${seconds}s` }}
      >
        {items.map((r) => (
          <Card key={r.name} r={r} />
        ))}
        {/* Second copy for the loop; hidden from screen readers so each review is read once. */}
        <div aria-hidden="true" className="flex items-stretch">
          {items.map((r) => (
            <Card key={r.name} r={r} />
          ))}
        </div>
      </div>
    </div>
  );
}

/** "What clients say": two rows of reviews scrolling in opposite directions. */
export function Reviews() {
  const half = Math.ceil(reviews.length / 2);
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-dots overflow-x-clip">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-10 px-6 pt-16 pb-8 sm:pt-[120px] sm:pb-10">
        <div data-reveal="rise" className="flex flex-wrap items-end justify-between gap-4">
          <h2
            id="reviews-title"
            className="m-0 font-display text-[clamp(36px,5vw,64px)] leading-none font-semibold tracking-[-0.035em]"
          >
            What clients say
          </h2>
          <ReviewProof />
        </div>
      </div>
      {/* Phones: every review in one sliding row. Wider screens: two rows, opposite directions. */}
      <div data-reveal="fade" className="rv-rows pb-16 sm:hidden">
        <Row items={reviews} seconds={110} />
      </div>
      <div data-reveal="fade" className="rv-rows hidden flex-col gap-4 pb-[clamp(64px,9.4vw,120px)] sm:flex">
        <Row items={reviews.slice(0, half)} seconds={70} />
        <Row items={reviews.slice(half)} seconds={64} reverse />
      </div>
    </section>
  );
}
