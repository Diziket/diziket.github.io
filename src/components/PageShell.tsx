import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Motion } from "./motion/Motion";
import { ContactCta } from "./Sections";
import { cn } from "@/lib/cn";

/** Header, main, the "start a project" block and footer, shared by the inner pages. */
/** motion={false}: the page renders <Motion /> itself, after its streamed content (see the [slug] pages). */
export function PageShell({ children, cta = true, motion = true }: { children: ReactNode; cta?: boolean; motion?: boolean }) {
  return (
    <div className="relative min-h-dvh overflow-x-clip bg-white text-ink">
      <Header base="/" />
      <main id="main" tabIndex={-1} className="relative z-10 outline-none">
        {children}
        {cta && <ContactCta />}
      </main>
      <Footer />
      {motion && <Motion />}
    </div>
  );
}

/** Light page intro: eyebrow, big title, lead paragraph and optional extras below. */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  className,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("bg-dots-soft relative bg-white", className)}>
      <div className="mx-auto flex max-w-[1240px] flex-col gap-7 px-6 pt-[clamp(112px,15vw,190px)] pb-[clamp(56px,7vw,96px)]">
        <p className="m-0 font-mono text-[13px] tracking-[0.14em] text-brand uppercase">{eyebrow}</p>
        <h1
          data-reveal="focus"
          className="m-0 max-w-[18ch] font-display text-[clamp(44px,7vw,104px)] leading-[0.95] font-semibold tracking-[-0.045em] text-balance"
        >
          {title}
        </h1>
        {lead && (
          <p data-reveal="rise" className="m-0 max-w-[640px] text-[clamp(18px,1.6vw,22px)] text-muted text-pretty">
            {lead}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

/** Placeholder while a page's content streams in. */
export function PageLoading() {
  return (
    <section aria-busy="true" className="bg-white">
      <div className="mx-auto flex max-w-[1240px] animate-pulse flex-col gap-7 px-6 pt-[clamp(112px,15vw,190px)] pb-24">
        <div className="h-4 w-40 rounded-full bg-[#eef0f5]" />
        <div className="h-[clamp(44px,7vw,104px)] w-3/4 rounded-2xl bg-[#eef0f5]" />
        <div className="h-5 w-1/2 rounded-full bg-[#eef0f5]" />
      </div>
    </section>
  );
}

export const H2 = "m-0 font-display text-[clamp(32px,4.4vw,60px)] leading-[1] font-semibold tracking-[-0.04em] text-balance";
export const EYEBROW = "m-0 font-mono text-[13px] tracking-[0.14em] text-subtle uppercase";
