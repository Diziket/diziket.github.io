"use client";

import { useState, type FormEvent } from "react";
import { cn } from "@/lib/cn";
import { RollText } from "./motion/Buttons";
import { scrollToY } from "./motion/scroll";

// Example searches for the wall, the kind of things our clients' customers type.
const COLUMNS: string[][] = [
  [
    "dentist open now",
    "interior designer dubai",
    "bulk t-shirts delhi",
    "web design agency london",
    "orthopedic doctor vizag",
    "ac repair same day",
    "play school near me",
    "silver jewellery online",
    "car rental dubai airport",
    "accountant for startups",
    "physiotherapist near me",
    "wedding planner jaipur",
  ],
  [
    "best caterer toronto",
    "home cleaning service",
    "kids birthday party venue",
    "gym membership near me",
    "solar panel installer",
    "dental implants cost",
    "custom app developer",
    "office interiors abu dhabi",
    "pet groomer nearby",
    "spirits delivery uk",
    "driving school near me",
    "seo agency for small business",
  ],
  [
    "skin clinic hyderabad",
    "plumber near me",
    "corporate gifting ideas",
    "yoga classes new york",
    "real estate agent dubai",
    "best biryani near me",
    "printing shop open late",
    "ca firm in bangalore",
    "laptop repair same day",
    "hair salon near me",
    "moving company toronto",
    "ecommerce website cost",
  ],
];

// Which pills are lit (white), by column, so a few stand out on the wall.
const HOT: number[][] = [
  [1, 7],
  [4, 10],
  [2, 8],
];

// Shown before any platform is set up (the check then happens on a call).
const PLATFORMS = ["Google", "Google Maps", "ChatGPT", "Perplexity", "Gemini"];

// Icons for every platform the check can cover (same files as the service pages).
const PLATFORM_ICON: Record<string, string> = {
  Google: "/design/dd5042457f3e.svg",
  "Google Maps": "/design/f7debd0f93e5.svg",
  ChatGPT: "/design/98eaa5abee5b.svg",
  Perplexity: "/design/6c940f6a3e8f.svg",
  Gemini: "/design/eee094a45cfc.svg",
  Claude: "/design/353856a27535.svg",
  Grok: "/design/d0feea6a0701.svg",
};

function SearchGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      aria-hidden="true"
      className="size-[1.05em] flex-none"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function Pill({ text, hot }: { text: string; hot: boolean }) {
  return (
    <div
      className={cn(
        // Margin, not gap, so the two copies are exactly half the column each.
        "mb-4 flex items-center gap-3 rounded-full px-5 py-4 text-lg whitespace-nowrap",
        hot
          ? "bg-brand text-white shadow-[0_0_36px_rgba(31,79,224,0.6)]"
          : "bg-[#0f1630] text-navy-dim shadow-[inset_0_0_0_1px_var(--color-navy-line)]",
      )}
    >
      <SearchGlyph />
      {text}
    </div>
  );
}

/** The drifting, tilted wall of example searches (also behind the About page intro). */
export function SearchWall() {
  return (
    <>
      {/* The wall: three columns drifting up and down, tilted, fading out to the left */}
      <div
        aria-hidden="true"
        className="search-wall pointer-events-none absolute top-1/2 right-[-5%] flex w-[min(50%,780px)] -translate-y-1/2 -rotate-6 gap-4 max-lg:right-[-40%] max-lg:w-[120%] max-lg:opacity-[0.16]"
      >
        {COLUMNS.map((col, c) => (
          <div
            key={c}
            className={cn(
              "search-col flex min-w-0 flex-1 flex-col",
              c === 1 && "is-down",
            )}
            style={{ animationDuration: `${[56, 64, 60][c]}s` }}
          >
            {/* Two copies, so the loop is seamless */}
            {[0, 1].map((copy) =>
              col.map((q, i) => (
                <Pill key={`${copy}-${i}`} text={q} hot={HOT[c].includes(i)} />
              )),
            )}
          </div>
        ))}
      </div>
    </>
  );
}

/**
 * Dark blue "can people find you?" block: a drifting wall of searches and the
 * free visibility check. `platforms` are the ones set up on the server: with
 * some, the form opens the check page; with none, it hands over to the contact block.
 */
export function SearchCheck({ platforms = [] }: { platforms?: string[] }) {
  const [sent, setSent] = useState(false);
  const live = platforms.length > 0;

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // No backend yet: the check is done on the free call, so we hand over to the contact block.
    setSent(true);
    const contact = document.getElementById("contact");
    if (contact)
      scrollToY(contact.getBoundingClientRect().top + window.scrollY - 80);
  };

  return (
    <section
      id="check"
      data-ground="#0a0f24"
      className="dk bg-dots-dark relative overflow-clip text-dk-text"
    >
      <SearchWall />

      <div className="relative mx-auto flex min-h-[min(100dvh,860px)] max-w-[1240px] items-center px-6 py-[clamp(64px,9.4vw,120px)]">
        <div className="flex max-w-[min(640px,100%)] flex-col items-start gap-7 lg:max-w-[52%]">
          <h2
            data-reveal="focus"
            className="m-0 font-display text-white text-[clamp(42px,5.2vw,80px)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance"
          >
            Right now, your next customer is searching for what you offer.{" "}
            <span className="text-navy-dim">Will they find you?</span>
          </h2>
          <p
            data-reveal="rise"
            className="m-0 text-[clamp(18px,1.6vw,22px)] text-dk-muted"
          >
            Get a free visibility check. It takes under a minute.
          </p>

          {/* With the check set up, this opens the check page (/check?business=&city=). */}
          <form
            data-reveal="rise"
            action={live ? "/check" : undefined}
            onSubmit={live ? undefined : onSubmit}
            className="flex w-full flex-wrap gap-2.5"
            aria-describedby="check-note"
          >
            <label className="sr-only" htmlFor="check-business">
              Your business
            </label>
            <input
              id="check-business"
              name="business"
              required
              autoComplete="organization"
              placeholder="Your business"
              className="h-14 min-w-0 flex-[1_1_180px] rounded-2xl border border-navy-line bg-[#0f1630] px-5 text-[17px] text-white placeholder:text-navy-dim focus:border-brand-bright focus:outline-none"
            />
            <label className="sr-only" htmlFor="check-city">
              City
            </label>
            <input
              id="check-city"
              name="city"
              required
              autoComplete="address-level2"
              placeholder="City"
              className="h-14 min-w-0 flex-[1_1_140px] rounded-2xl border border-navy-line bg-[#0f1630] px-5 text-[17px] text-white placeholder:text-navy-dim focus:border-brand-bright focus:outline-none"
            />
            <button
              type="submit"
              className="hv-roll h-14 flex-[1_1_200px] cursor-pointer rounded-2xl bg-brand px-6 text-[17px] font-semibold text-white shadow-[0_12px_28px_rgba(31,79,224,0.35)] transition-colors hover:bg-brand-hover"
            >
              <RollText>Check my business</RollText>
            </button>
          </form>

          <div data-reveal="fade" className="flex flex-col gap-3">
            <p
              id="check-note"
              className="m-0 text-sm text-dk-muted"
              aria-live="polite"
            >
              {sent
                ? "Thanks! We’ll go through your results on a free call. Book a time below."
                : "Free check on"}
            </p>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0 text-sm text-dk-link">
              {(live ? platforms : PLATFORMS).map((p) => (
                <li
                  key={p}
                  className="flex items-center gap-2 rounded-full border border-navy-line bg-[#0f1630] py-1.5 pr-3.5 pl-1.5"
                >
                  {/* White chip so dark logos (ChatGPT, Grok) stay visible on navy. */}
                  <span aria-hidden="true" className="grid size-6 flex-none place-items-center rounded-full bg-white">
                    {PLATFORM_ICON[p] ? (
                      // eslint-disable-next-line @next/next/no-img-element -- small static SVG icons
                      <img src={PLATFORM_ICON[p]} alt="" width={14} height={14} className="size-3.5" />
                    ) : (
                      <span className="size-1.5 rounded-full bg-brand" />
                    )}
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
