import Link from "next/link";
import { Wordmark } from "./Logo";
import { RollText } from "./motion/Buttons";
import { MainNav } from "./MainNav";
import { NavBlur } from "./NavBlur";

/**
 * Transparent nav with no bar. Everything in it is white and the header
 * blends with "difference", so each pixel of text is the inverse of what is
 * under it: black over light sections, white over dark ones. A separate
 * blur layer (NavBlur) softens what scrolls underneath.
 */
export function Header({ base = "" }: { base?: string }) {
  return (
    <>
      <NavBlur />
      <header className="site-header fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] text-white mix-blend-difference">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-6 py-4 pr-[max(24px,env(safe-area-inset-right))] pl-[max(24px,env(safe-area-inset-left))]">
          <Link href={base || "/"} aria-label="Diziket home" className="text-white hover:text-white">
            <Wordmark size={30} mono />
          </Link>
          <MainNav />
          <Link
            href="/contact"
            className="pill hv-roll rounded-full bg-white px-[22px] py-[13px] text-[15px] font-semibold text-black hover:text-black max-[960px]:ml-auto max-[480px]:hidden"
          >
            <RollText>Book a call</RollText>
          </Link>
        </div>
      </header>
    </>
  );
}
