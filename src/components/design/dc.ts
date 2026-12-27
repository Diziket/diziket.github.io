"use client";

import { useEffect, useReducer, useState, type FormEvent } from "react";

/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * Tiny runtime for the pages generated from the design export.
 * Each page keeps its original behaviour as a small class (state, timers,
 * hover cards); useDC runs that class inside a React component.
 */
export class DCLogic {
  // Starts as {}: the page scripts read this.state.x directly in their click handlers.
  state: any = {};
  _force?: () => void;
  [key: string]: any;

  setState(patch: any) {
    const next = typeof patch === "function" ? patch(this.state) : patch;
    this.state = { ...(this.state || {}), ...next };
    this._force?.();
  }

  componentDidMount?(): void;
  componentWillUnmount?(): void;
  renderVals(): any {
    return {};
  }
}

export function useDC(C: new () => DCLogic) {
  const [, force] = useReducer((x: number) => x + 1, 0);
  // One instance per mounted page; `force` is stable, so the instance can keep it.
  const [inst] = useState(() => Object.assign(new C(), { _force: force }));
  useEffect(() => {
    inst.componentDidMount?.();
    return () => {
      inst.componentWillUnmount?.();
      // Ref-driven widgets remember the element they bound to (hwRoot, gCv…); forget it so a remount binds again.
      for (const k of Object.keys(inst)) if (inst[k] instanceof Element) inst[k] = null;
    };
  }, [inst]);
  // The class's own render step: reads state, returns values and handlers for the markup.
  return inst.renderVals();
}

/** Contact forms on the design pages post to /api/contact (same endpoint as the contact page). */
export async function sendContact(e: FormEvent<HTMLFormElement>, page: DCLogic) {
  e.preventDefault();
  const st = page.state || {};
  if (st.sending) return;
  const form = e.currentTarget;
  const f = new FormData(form);
  const get = (k: string) => String(f.get(k) ?? "").trim();
  const extra = [get("business") && `Business: ${get("business")}`, get("reach") && `Best way to reach: ${get("reach")}`].filter(Boolean);
  let message = get("message");
  if (message.length < 10) message = [message, ...extra, "Please get in touch about this enquiry."].filter(Boolean).join("\n");
  else if (extra.length) message = `${message}\n\n${extra.join("\n")}`;
  page.setState({ sending: true, sendError: undefined });
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: get("name"),
        email: get("email"),
        phone: get("phone"),
        company: get("business") || get("company"),
        service: [get("area"), get("service")].filter(Boolean).join(" › "),
        budget: get("budget"),
        message,
        website: get("website"),
      }),
    });
    if (res.ok) {
      form.reset();
      page.setState({ sending: false, sent: true });
      return;
    }
    const code = res.status === 429 ? "too_many" : res.status === 400 ? "invalid" : "off";
    page.setState({ sending: false, sendError: code });
  } catch {
    page.setState({ sending: false, sendError: "off" });
  }
}

export function contactLabel(st: any) {
  st = st || {};
  if (st.sent) return "Thanks — we’ll reply within one working day";
  if (st.sending) return "Sending…";
  if (st.sendError === "too_many") return "Too many messages. Email support@diziket.com";
  if (st.sendError === "invalid") return "Check your name and email, then try again";
  if (st.sendError) return "Couldn’t send. Email support@diziket.com";
  return "Send message";
}
