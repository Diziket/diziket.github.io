"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { navLinks, navServiceGroups, navTools } from "@/lib/content";
import { cn } from "@/lib/cn";

type Menu = "services" | "tools";

const PANEL_W: Record<Menu, number> = { services: 680, tools: 360 };

const noop = () => () => {};

/**
 * The header's links. The header itself blends with "difference", so the
 * dropdown panels and the phone menu are portalled to <body>, where they keep
 * their real colours.
 */
export function MainNav() {
  const [open, setOpen] = useState<Menu | null>(null);
  const [mobile, setMobile] = useState(false);
  // Portals need document.body, so render them only on the client.
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const closeTimer = useRef<number | undefined>(undefined);
  // The dropdown is portalled, so it is placed under the Services link by hand (as in the design).
  const [left, setLeft] = useState(0);
  const pathname = usePathname();

  // Close everything on navigation.
  const [path, setPath] = useState(pathname);
  if (path !== pathname) {
    setPath(pathname);
    setOpen(null);
    setMobile(false);
  }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const show = (m: Menu, anchor?: HTMLElement) => {
    window.clearTimeout(closeTimer.current);
    if (anchor) {
      const r = anchor.getBoundingClientRect();
      setLeft(Math.max(16, Math.min(r.left - 28, window.innerWidth - PANEL_W[m] - 16)));
    }
    setOpen(m);
  };
  const hide = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), 160);
  };

  return (
    <>
      <nav aria-label="Main" className="hidden items-center gap-7 text-base font-medium min-[961px]:flex">
        {navLinks.map((l) =>
          "menu" in l && l.menu ? (
            <div key={l.href} onMouseEnter={(e) => show(l.menu, e.currentTarget)} onMouseLeave={hide} className="flex items-center gap-1">
              <Link href={l.href} className="text-white transition-opacity duration-300 hover:text-white hover:opacity-60">
                {l.label}
              </Link>
              <button
                type="button"
                aria-expanded={open === l.menu}
                aria-controls={`menu-${l.menu}`}
                aria-label={`${l.label} menu`}
                onClick={(e) => (open === l.menu ? setOpen(null) : show(l.menu, e.currentTarget.parentElement ?? undefined))}
                className="grid size-6 place-items-center text-white"
              >
                <svg viewBox="0 0 12 12" aria-hidden="true" className={cn("size-3 transition-transform", open === l.menu && "rotate-180")}>
                  <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          ) : (
            <Link key={l.href} href={l.href} className="text-white transition-opacity duration-300 hover:text-white hover:opacity-60">
              {l.label}
            </Link>
          ),
        )}
      </nav>

      <button
        type="button"
        aria-expanded={mobile}
        aria-controls="mobile-menu"
        onClick={() => setMobile((v) => !v)}
        className="order-last -ml-3 flex items-center gap-2 rounded-full max-[480px]:ml-auto border border-white/60 px-4 py-2.5 text-[15px] font-medium text-white min-[961px]:hidden"
      >
        {mobile ? "Close" : "Menu"}
      </button>

      {mounted &&
        createPortal(
          <>
            {/* Desktop dropdown */}
            <div
              id={open ? `menu-${open}` : undefined}
              onMouseEnter={() => open && show(open)}
              onMouseLeave={hide}
              style={{ left }}
              className={cn(
                "fixed top-[70px] z-50 hidden pt-1 transition-[opacity,translate] duration-200 min-[961px]:block",
                open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1.5 opacity-0",
              )}
            >
              <div
                style={{ width: open ? PANEL_W[open] : PANEL_W.services }}
                className="rounded-2xl border border-[#e9ecf3] bg-white px-7 py-6 text-ink shadow-[0_24px_48px_rgba(10,13,26,0.08)]"
              >
                {open === "services" && <ServicesPanel />}
                {open === "tools" && <ToolsPanel />}
              </div>
            </div>

            {/* Phone menu */}
            <div
              id="mobile-menu"
              hidden={!mobile}
              className="fixed inset-0 z-30 overflow-y-auto bg-white px-6 pt-[92px] pb-10 text-ink min-[961px]:hidden"
            >
              <MobileMenu />
            </div>
          </>,
          document.body,
        )}
    </>
  );
}

const groupHead = (i: number, title: string) => `${String(i + 1).padStart(2, "0")}\u00a0\u00a0${title}`;

function ServicesPanel() {
  return (
    <div className="grid grid-cols-3 gap-x-7 gap-y-[22px]">
      {navServiceGroups.map((g, i) => (
        <div key={g.title} className="flex flex-col gap-0.5">
          <span className="mb-1.5 font-mono text-[10.5px] tracking-[0.1em] whitespace-nowrap text-[#9aa0b4] uppercase">{groupHead(i, g.title)}</span>
          {g.links.map((l) => (
            <Link key={l.href} href={l.href} className="py-1 text-[14.5px] font-medium text-ink transition-colors duration-150 hover:text-brand">
              {l.label}
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}

const SOON = "rounded-full bg-[#f1f3f8] px-2 py-0.5 text-[11px] font-medium text-muted";

function ToolsPanel() {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="mb-1.5 font-mono text-[10.5px] tracking-[0.1em] whitespace-nowrap text-[#9aa0b4] uppercase">Free tools</span>
      {navTools.map((t) => (
        <Link key={t.href} href={t.href} className="group flex flex-col py-1.5 text-ink hover:text-ink">
          <span className="flex items-center gap-2 text-[14.5px] font-medium transition-colors duration-150 group-hover:text-brand">
            {t.label}
            {t.soon && <span className={SOON}>Soon</span>}
          </span>
          <span className="text-[13px] leading-snug text-muted">{t.text}</span>
        </Link>
      ))}
    </div>
  );
}

function MobileMenu() {
  const big = "block py-2.5 font-display text-[30px] leading-tight font-semibold tracking-[-0.03em] text-ink hover:text-brand";
  const fold = (label: string, children: ReactNode) => (
    <details key={label} className="group">
      <summary className={cn(big, "flex cursor-pointer list-none items-center justify-between")}>
        {label} <span aria-hidden="true" className="text-xl transition-transform group-open:rotate-45">+</span>
      </summary>
      {children}
    </details>
  );
  // Same order as the desktop links; Services and Tools fold open.
  return (
    <nav aria-label="Main" className="flex flex-col">
      {navLinks.map((l) =>
        "menu" in l && l.menu === "services" ? (
          fold(
            l.label,
            // Each group is a card: numbered, bold group name; its services indented on a guide line.
            <div className="flex flex-col gap-2.5 pt-1 pb-4">
              <Link href="/services" className="flex items-center gap-1.5 py-1 text-[15px] font-semibold text-brand">
                All services <span aria-hidden="true">→</span>
              </Link>
              {navServiceGroups.map((g, i) => (
                <div key={g.title} className="rounded-2xl border border-line-soft bg-surface px-4 pt-3.5 pb-2.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="grid size-6 flex-none place-items-center rounded-full bg-brand font-mono text-[11px] font-semibold text-white"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[16px] font-semibold tracking-[-0.01em] text-ink">{g.title}</span>
                  </div>
                  <ul className="m-0 mt-2 ml-3 flex list-none flex-col border-l border-line pl-4">
                    {g.links.map((x) => (
                      <li key={x.href}>
                        <Link href={x.href} className="flex items-center justify-between gap-3 py-1.5 text-[15px] text-muted hover:text-brand">
                          {x.label}
                          <span aria-hidden="true" className="text-subtle">›</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>,
          )
        ) : "menu" in l && l.menu === "tools" ? (
          fold(
            l.label,
            <div className="flex flex-col gap-1 pt-2 pb-4">
              {navTools.map((t) => (
                <Link key={t.href} href={t.href} className="flex items-center gap-2 py-1 text-[17px] text-ink hover:text-brand">
                  {t.label}
                  {t.soon && <span className={SOON}>Soon</span>}
                </Link>
              ))}
            </div>,
          )
        ) : (
          <Link key={l.href} href={l.href} className={big}>
            {l.label}
          </Link>
        ),
      )}
    </nav>
  );
}
