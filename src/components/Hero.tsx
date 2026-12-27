import Image from "next/image";
import { clientLogos, heroWords, site } from "@/lib/content";
import { FlagStack } from "./Flags";
import { PassArrow, RollText } from "./motion/Buttons";
import { RotatingWord } from "./RotatingWord";

function LogoTiles({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex gap-4" aria-hidden={hidden || undefined}>
      {clientLogos.map((c, i) => (
        <div
          key={i}
          className="flex h-[68px] w-[208px] flex-none items-center justify-center overflow-hidden bg-white px-2 text-[13px] text-muted"
        >
          {c.src ? (
            <Image
              src={c.src}
              alt={hidden ? "" : c.name}
              width={c.width ?? 1514}
              height={c.height ?? 417}
              sizes="192px"
              className="h-auto object-contain"
              style={{ width: `${(c.scale ?? 1) * 100}%` }}
            />
          ) : (
            c.name
          )}
        </div>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" data-slide className="bg-dots relative">
      <div
        aria-hidden="true"
        className="blob absolute top-[-220px] left-1/2 -ml-[380px] size-[760px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(31,79,224,0.14), rgba(14,165,196,0.06) 45%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto flex max-w-[1240px] flex-col items-center gap-9 px-6 pt-[clamp(150px,16vw,204px)] pb-[clamp(56px,7vw,96px)] text-center">
        <h1
          aria-label={`We bring you more ${heroWords.slice(0, -1).join(", ")} and ${heroWords.at(-1)}`}
          data-reveal="focus"
          // Size capped so line 2 fits on one line even with the longest word
          // (sized for the old, longer "smarter [icon] automations"; "more [icon] Customers" is narrower).
          className="m-0 font-display text-[min(15.5vw,72px)] leading-none font-semibold tracking-[-0.04em] sm:text-[min(clamp(52px,8.8vw,128px),calc((min(100vw,1240px)-48px)/10))]"
        >
          <span aria-hidden="true" className="block">
            We bring you
          </span>
          <span
            aria-hidden="true"
            // Phones: the rotating word always gets its own line, so nothing jumps.
            // Wider screens: one line, never wrapping.
            className="flex min-h-[1.1em] flex-col items-center justify-center gap-x-[0.22em] whitespace-nowrap sm:flex-row"
          >
            more <RotatingWord />
          </span>
        </h1>

        <p data-reveal="rise" className="m-0 max-w-[600px] text-[20px] leading-[1.55] sm:text-[19px] sm:leading-[1.6] text-pretty text-muted">
          Custom software, AI systems and digital growth for ambitious businesses, from first idea
          to production.
        </p>

        <div data-reveal="fade" className="flex flex-wrap justify-center gap-3.5">
          <a
            href="#contact"
            className="pill hv-roll flex items-center gap-3 rounded-full bg-ink px-[30px] py-[18px] text-[19px] font-medium text-white hover:text-white"
          >
            <RollText>Book a call</RollText>
            <span aria-hidden="true" className="roll-icon">
              →
            </span>
          </a>
          <a
            href="#services"
            className="pill hv-pass down flex items-center gap-2.5 rounded-full border border-line-strong bg-white px-[30px] py-[18px] text-[19px] font-medium text-ink hover:text-ink"
          >
            <span className="txt">What can AI do for you?</span>
            <PassArrow className="size-[1.1em]">↓</PassArrow>
          </a>
        </div>

        <div data-reveal="rise" className="mt-10 flex w-full max-w-[1040px] flex-col items-center gap-[22px] rounded-3xl border border-line bg-white py-7">
          <div className="flex flex-wrap items-center justify-center gap-4 px-6">
            <FlagStack />
            <span className="text-base text-muted">
              Trusted by clients across{" "}
              <strong className="font-semibold text-ink">{site.countriesServed} countries</strong>
            </span>
          </div>
          <div role="group" aria-label="Our clients" className="mask-fade-x w-full overflow-hidden">
            <div className="marquee-logos">
              <LogoTiles />
              <LogoTiles hidden />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
