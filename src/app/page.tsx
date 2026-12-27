import { CursorTrail } from "@/components/CursorTrail";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Motion } from "@/components/motion/Motion";
// Hidden for now with <Process /> below; uncomment both to bring it back.
// import { Process } from "@/components/Process";
import { ContactCta, Services, Stats, TechMarquee } from "@/components/Sections";
import { Work } from "@/components/Work";
import { SearchCheck } from "@/components/SearchCheck";
import { enabledPlatformLabels } from "@/lib/check/config";
import { GroundFade } from "@/components/motion/GroundFade";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { StartSteps } from "@/components/StartSteps";
import { Reviews } from "@/components/Reviews";

export default function Home() {
  return (
    // overflow-x: clip (not hidden) so the sticky header and footer keep working
    <div className="relative min-h-dvh overflow-x-clip bg-white text-ink">
      <a
        href="#main"
        className="fixed top-3 left-3 z-50 -translate-y-24 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white focus-visible:translate-y-0 hover:text-white"
      >
        Skip to content
      </a>
      <CursorTrail />
      <Header />
      {/* Sits above the curtain footer; each section paints over the one before. */}
      <main id="main" tabIndex={-1} className="relative z-10 outline-none">
        <Hero />
        <Services />
        <TechMarquee />
        <Stats />
        <Work />
        {/* How it works: hidden for now. Uncomment to bring it back. */}
        {/* <Process /> */}
        <SearchCheck platforms={enabledPlatformLabels()} />
        <ServicesShowcase />
        <StartSteps />
        <Reviews />
        <ContactCta />
      </main>
      <Footer />
      <Motion />
      <GroundFade />
    </div>
  );
}
