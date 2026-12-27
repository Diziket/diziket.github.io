"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ChangeEvent, type ReactNode } from "react";
import { Bold, Download, ImagePlus, Italic, List, ListOrdered, Plus, RefreshCw, RotateCcw, Trash2, Underline, X } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  CURRENCIES,
  DEFAULT_ACCENT,
  DEFAULT_DARK,
  STORAGE_KEY,
  TEMPLATES,
  computeTotals,
  emptyInvoice,
  formatMoney,
  generateInvoiceNumber,
  newId,
  sanitizeRichText,
  type Invoice,
  type LineItem,
} from "@/lib/invoice";
import { A4_HEIGHT, A4_WIDTH, InvoicePreview } from "./InvoicePreview";

const INPUT =
  "w-full rounded-xl border border-line-strong bg-white px-3.5 py-3 text-[15px] text-ink placeholder:text-subtle transition-[border-color,box-shadow] outline-none focus:border-brand focus:shadow-[0_0_0_3px_rgba(31,79,224,0.15)] aria-[invalid=true]:border-[#d92d20]";
const LABEL = "flex flex-col gap-1.5 text-[14px] font-medium text-ink";
const MAX_IMAGE = 2 * 1024 * 1024;

type Field = keyof Invoice;
type Errors = Partial<Record<"businessName" | "invoiceNumber" | "clientName", string>>;

function Section({ n, title, hint, children }: { n: number; title: string; hint?: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`inv-s${n}`} className="flex flex-col gap-5 rounded-3xl border border-line bg-white p-5 shadow-[0_12px_32px_-20px_rgba(10,13,26,0.18)] sm:p-7">
      <div className="flex items-start gap-3.5">
        <span aria-hidden="true" className="flex size-9 flex-none items-center justify-center rounded-full bg-tint font-display text-[15px] font-semibold text-brand tabular-nums">
          {String(n).padStart(2, "0")}
        </span>
        <div className="flex flex-col gap-0.5 pt-0.5">
          <h2 id={`inv-s${n}`} className="m-0 font-display text-[22px] leading-tight font-semibold tracking-[-0.02em]">
            {title}
          </h2>
          {hint && <p className="m-0 text-[14px] text-muted">{hint}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

function ImageInput({ label, hint, value, onChange }: { label: string; hint: string; value: string | null; onChange: (v: string | null) => void }) {
  const [error, setError] = useState("");
  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!/^image\/(png|jpe?g|svg\+xml|webp)$/.test(file.type)) return setError("Use a PNG, JPG, SVG or WebP image.");
    if (file.size > MAX_IMAGE) return setError("That image is over 2 MB. Try a smaller file.");
    setError("");
    const reader = new FileReader();
    reader.onload = () => onChange(String(reader.result));
    reader.readAsDataURL(file);
  };
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[14px] font-medium text-ink">{label}</span>
      <div className="flex items-center gap-3">
        {value ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element -- local data: URL */}
            <img src={value} alt="" className="size-14 rounded-xl border border-line object-contain p-1" />
            <button type="button" onClick={() => onChange(null)} className="flex cursor-pointer items-center gap-1.5 rounded-full border border-line-strong px-3.5 py-2 text-[14px] font-medium text-ink hover:border-ink">
              <X aria-hidden="true" className="size-4" /> Remove
            </button>
          </>
        ) : (
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-line-strong bg-surface px-4 py-3 text-[14px] font-medium text-ink hover:border-brand hover:text-brand focus-within:border-brand">
            <ImagePlus aria-hidden="true" className="size-[18px]" />
            Choose image
            <input type="file" accept="image/png,image/jpeg,image/svg+xml,image/webp" onChange={onFile} className="sr-only" />
          </label>
        )}
      </div>
      <span className={cn("text-[13px]", error ? "text-[#d92d20]" : "text-muted")}>{error || hint}</span>
    </div>
  );
}

function TermsEditor({ initial, resetKey, onChange }: { initial: string; resetKey: number; onChange: (html: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  // Set the content only when the editor is (re)started, so typing never moves the caret.
  useEffect(() => {
    if (ref.current) ref.current.innerHTML = initial;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey]);
  const run = (cmd: string) => {
    ref.current?.focus();
    // execCommand is deprecated but still the simplest dependable way to format a contenteditable.
    document.execCommand(cmd);
    onChange(sanitizeRichText(ref.current?.innerHTML ?? ""));
  };
  const tools: { cmd: string; label: string; icon: ReactNode }[] = [
    { cmd: "bold", label: "Bold", icon: <Bold className="size-4" /> },
    { cmd: "italic", label: "Italic", icon: <Italic className="size-4" /> },
    { cmd: "underline", label: "Underline", icon: <Underline className="size-4" /> },
    { cmd: "insertUnorderedList", label: "Bulleted list", icon: <List className="size-4" /> },
    { cmd: "insertOrderedList", label: "Numbered list", icon: <ListOrdered className="size-4" /> },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line-strong focus-within:border-brand focus-within:shadow-[0_0_0_3px_rgba(31,79,224,0.15)]">
      <div role="toolbar" aria-label="Text formatting" className="flex gap-1 border-b border-line bg-surface p-1.5">
        {tools.map((tool) => (
          <button
            key={tool.cmd}
            type="button"
            aria-label={tool.label}
            title={tool.label}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => run(tool.cmd)}
            className="flex size-9 cursor-pointer items-center justify-center rounded-lg text-ink hover:bg-white hover:text-brand"
          >
            {tool.icon}
          </button>
        ))}
      </div>
      <div
        ref={ref}
        role="textbox"
        aria-multiline="true"
        aria-label="Terms and notes"
        contentEditable
        suppressContentEditableWarning
        onInput={() => onChange(sanitizeRichText(ref.current?.innerHTML ?? ""))}
        className="inv-terms min-h-[120px] px-3.5 py-3 text-[15px] text-ink outline-none"
      />
    </div>
  );
}

export function InvoiceGenerator() {
  const [inv, setInv] = useState<Invoice | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [confirmClear, setConfirmClear] = useState(false);
  const [editorKey, setEditorKey] = useState(0);
  const [scale, setScale] = useState(0.6);
  const [pageH, setPageH] = useState(A4_HEIGHT);
  const pageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  // Load a saved draft (browser only), else start fresh.
  useEffect(() => {
    let start = emptyInvoice();
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) start = { ...start, ...JSON.parse(saved), terms: sanitizeRichText(JSON.parse(saved).terms ?? "") };
    } catch {}
    setInv(start);
  }, []);

  // Keep the draft in this browser only.
  useEffect(() => {
    if (!inv) return;
    const id = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(inv));
      } catch {
        // Storage full (large images): keep everything but the images.
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...inv, logo: null, qr: null }));
        } catch {}
      }
    }, 400);
    return () => clearTimeout(id);
  }, [inv]);

  // Scale the A4 page to the preview column.
  useLayoutEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setScale(Math.min(1, el.clientWidth / A4_WIDTH));
      if (pageRef.current) setPageH(Math.max(A4_HEIGHT, pageRef.current.offsetHeight));
    });
    ro.observe(el);
    if (pageRef.current) ro.observe(pageRef.current);
    return () => ro.disconnect();
  }, [inv === null]); // eslint-disable-line react-hooks/exhaustive-deps

  const set = useCallback(<K extends Field>(key: K, value: Invoice[K]) => {
    setInv((p) => (p ? { ...p, [key]: value } : p));
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }));
  }, [errors]);

  const setItem = (id: string, patch: Partial<LineItem>) =>
    setInv((p) => (p ? { ...p, items: p.items.map((it) => (it.id === id ? { ...it, ...patch } : it)) } : p));

  if (!inv) {
    return <div className="mx-auto h-[70vh] max-w-[1240px] animate-pulse rounded-3xl bg-surface" aria-label="Loading the invoice generator" />;
  }

  const totals = computeTotals(inv);
  const money = (v: number) => formatMoney(v, inv.currency);

  const text = (key: Field, label: string, opts: { required?: boolean; type?: string; placeholder?: string; area?: boolean; autoComplete?: string } = {}) => {
    const err = errors[key as keyof Errors];
    const common = {
      id: `inv-${key}`,
      value: String(inv[key] ?? ""),
      placeholder: opts.placeholder,
      "aria-invalid": err ? true : undefined,
      "aria-describedby": err ? `inv-${key}-err` : undefined,
      autoComplete: opts.autoComplete ?? "off",
      className: cn(INPUT, opts.area && "min-h-[88px] resize-y"),
    };
    return (
      <label className={LABEL}>
        <span>
          {label}
          {opts.required && <span className="text-[#d92d20]"> *</span>}
        </span>
        {opts.area ? (
          <textarea {...common} onChange={(e) => set(key, e.target.value as never)} />
        ) : (
          <input {...common} type={opts.type ?? "text"} onChange={(e) => set(key, e.target.value as never)} />
        )}
        {err && (
          <span id={`inv-${key}-err`} className="text-[13px] font-normal text-[#d92d20]">
            {err}
          </span>
        )}
      </label>
    );
  };

  const numberField = (key: "discountPct" | "taxPct" | "paid", label: string, suffix?: string) => (
    <label className={LABEL}>
      {label}
      <span className="relative">
        <input
          type="number"
          inputMode="decimal"
          min={0}
          max={key === "paid" ? undefined : 100}
          step="any"
          value={inv[key] === 0 ? "" : inv[key]}
          placeholder="0"
          onChange={(e) => set(key, e.target.value === "" ? 0 : Math.max(0, Number(e.target.value)))}
          className={cn(INPUT, suffix && "pr-9")}
        />
        {suffix && <span className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-[15px] text-muted">{suffix}</span>}
      </span>
    </label>
  );

  const select = <K extends "currency" | "taxMode" | "status" | "termsSize">(key: K, label: string, options: { value: Invoice[K]; label: string }[]) => (
    <label className={LABEL}>
      {label}
      <select value={inv[key]} onChange={(e) => set(key, e.target.value as Invoice[K])} className={cn(INPUT, "cursor-pointer")}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );

  const validate = () => {
    const next: Errors = {};
    if (!inv.businessName.trim()) next.businessName = "Add your business or freelancer name.";
    if (!inv.invoiceNumber.trim()) next.invoiceNumber = "Add an invoice number, or press Generate.";
    if (!inv.clientName.trim()) next.clientName = "Add the client or company you're billing.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      const el = document.getElementById(`inv-${first}`);
      el?.focus();
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    return !first;
  };

  const download = async () => {
    if (!validate() || !pageRef.current) return;
    setBusy(true);
    setNotice("");
    try {
      const [{ toPng }, { jsPDF }] = await Promise.all([import("html-to-image"), import("jspdf")]);
      const node = pageRef.current;
      const height = Math.max(A4_HEIGHT, node.scrollHeight);
      const png = await toPng(node, { pixelRatio: 2, width: A4_WIDTH, height, backgroundColor: "#ffffff", cacheBust: true });
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4", compress: true });
      // One A4 page: a longer invoice is scaled down to fit.
      let w = 210;
      let h = (height / A4_WIDTH) * 210;
      if (h > 297) {
        w = (297 / h) * 210;
        h = 297;
      }
      pdf.addImage(png, "PNG", (210 - w) / 2, 0, w, h, undefined, "FAST");
      pdf.save(`${inv.invoiceNumber.replace(/[^\w.-]+/g, "_") || "invoice"}.pdf`);
      setNotice("Your PDF has downloaded.");
    } catch {
      setNotice("The PDF couldn't be made. Remove any very large images and try again.");
    } finally {
      setBusy(false);
    }
  };

  const clearForm = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      setTimeout(() => setConfirmClear(false), 4000);
      return;
    }
    const fresh = { ...emptyInvoice(), template: inv.template, accent: inv.accent, dark: inv.dark };
    setInv(fresh);
    setErrors({});
    setConfirmClear(false);
    setEditorKey((k) => k + 1);
    setNotice("Form cleared.");
  };

  const downloadButton = (className?: string) => (
    <button
      type="button"
      onClick={download}
      disabled={busy}
      className={cn(
        "pill flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-brand px-6 py-3.5 text-[16px] font-semibold text-white hover:bg-brand-hover disabled:cursor-wait disabled:opacity-70",
        className,
      )}
    >
      <Download aria-hidden="true" className={cn("size-[18px]", busy && "animate-bounce")} />
      {busy ? "Making your PDF…" : "Download A4 PDF"}
    </button>
  );

  return (
    <div className="mx-auto grid max-w-[1400px] gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      {/* Form */}
      <form className="flex min-w-0 flex-col gap-5" onSubmit={(e) => e.preventDefault()} noValidate>
        <Section n={1} title="Your invoice details" hint="Pick a layout, your colours and your business details.">
          <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
            <legend className="mb-2.5 text-[14px] font-medium text-ink">Invoice template</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {TEMPLATES.map((tp) => (
                <label
                  key={tp.id}
                  className={cn(
                    "flex cursor-pointer flex-col gap-0.5 rounded-xl border px-3.5 py-3 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand",
                    inv.template === tp.id ? "border-brand bg-tint" : "border-line-strong bg-white hover:border-brand",
                  )}
                >
                  <input type="radio" name="template" value={tp.id} checked={inv.template === tp.id} onChange={() => set("template", tp.id)} className="sr-only" />
                  <span className={cn("text-[14px] font-semibold", inv.template === tp.id ? "text-brand" : "text-ink")}>{tp.name}</span>
                  <span className="text-[12.5px] leading-snug text-muted">{tp.hint}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="flex flex-wrap items-end gap-3">
            {(
              [
                ["accent", "Accent colour"],
                ["dark", "Header / dark colour"],
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="flex items-center gap-2.5 rounded-xl border border-line-strong bg-white py-2 pr-4 pl-2 text-[14px] font-medium text-ink">
                <input type="color" value={inv[key]} onChange={(e) => set(key, e.target.value)} className="size-8 cursor-pointer rounded-lg border-0 bg-transparent p-0" />
                {label}
              </label>
            ))}
            <button
              type="button"
              onClick={() => setInv({ ...inv, accent: DEFAULT_ACCENT, dark: DEFAULT_DARK })}
              className="flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2.5 text-[14px] font-medium text-brand hover:text-brand-hover"
            >
              <RotateCcw aria-hidden="true" className="size-4" /> Reset colours
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {text("businessName", "Business / freelancer name", { required: true, autoComplete: "organization" })}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-end gap-2">
                <div className="min-w-0 flex-1">{text("invoiceNumber", "Invoice number", { required: true })}</div>
                <button
                  type="button"
                  onClick={() => set("invoiceNumber", generateInvoiceNumber())}
                  className={cn(
                    "flex h-[50px] flex-none cursor-pointer items-center gap-1.5 rounded-xl border border-line-strong bg-surface px-3.5 text-[14px] font-medium text-ink hover:border-brand hover:text-brand",
                    errors.invoiceNumber && "mb-[26px]",
                  )}
                >
                  <RefreshCw aria-hidden="true" className="size-4" /> Generate
                </button>
              </div>
            </div>
            {text("contactName", "Your name / contact person", { autoComplete: "name" })}
            {text("gstin", "GSTIN (optional)", { placeholder: "22AAAAA0000A1Z5" })}
            {text("email", "Business email", { type: "email", autoComplete: "email" })}
            {text("phone", "Phone", { type: "tel", autoComplete: "tel" })}
            <div className="sm:col-span-2">{text("address", "Business address", { area: true, autoComplete: "street-address" })}</div>
            {text("invoiceDate", "Invoice date", { type: "date" })}
            {text("dueDate", "Due date", { type: "date" })}
            <ImageInput label="Business logo" hint="Stays on your device. PNG, JPG or SVG work best." value={inv.logo} onChange={(v) => set("logo", v)} />
            {select(
              "currency",
              "Currency",
              CURRENCIES.map((c) => ({ value: c.code, label: c.label })),
            )}
          </div>
        </Section>

        <Section n={2} title="Bill to" hint="Who you're sending this invoice to.">
          <div className="grid gap-4 sm:grid-cols-2">
            {text("clientName", "Client / company name", { required: true })}
            {text("clientEmail", "Client email", { type: "email" })}
            {text("clientGstin", "Client GSTIN (optional)")}
            {text("placeOfSupply", "Place of supply (optional)", { placeholder: "e.g. Delhi (07)" })}
            <div className="sm:col-span-2">{text("clientAddress", "Client billing address", { area: true })}</div>
          </div>
        </Section>

        <Section n={3} title="Items & tax" hint="Amounts update in the preview as you type.">
          <div className="flex flex-col gap-3">
            <div className="hidden grid-cols-[minmax(0,1fr)_80px_120px_110px_40px] gap-2 px-1 text-[13px] font-medium text-muted sm:grid">
              <span>Description</span>
              <span>Qty</span>
              <span>Rate</span>
              <span className="text-right">Amount</span>
              <span />
            </div>
            {inv.items.map((it, i) => (
              <div key={it.id} className="grid grid-cols-[1fr_1fr_40px] gap-2 rounded-2xl border border-line-soft bg-surface p-3 sm:grid-cols-[minmax(0,1fr)_80px_120px_110px_40px] sm:items-center sm:border-0 sm:bg-transparent sm:p-0">
                <input
                  aria-label={`Item ${i + 1} description`}
                  value={it.description}
                  placeholder="Item or service"
                  onChange={(e) => setItem(it.id, { description: e.target.value })}
                  className={cn(INPUT, "col-span-3 sm:col-span-1")}
                />
                <input
                  aria-label={`Item ${i + 1} quantity`}
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="any"
                  value={it.qty === 0 ? "" : it.qty}
                  placeholder="Qty"
                  onChange={(e) => setItem(it.id, { qty: e.target.value === "" ? 0 : Math.max(0, Number(e.target.value)) })}
                  className={INPUT}
                />
                <input
                  aria-label={`Item ${i + 1} rate`}
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="any"
                  value={it.rate === 0 ? "" : it.rate}
                  placeholder="Rate"
                  onChange={(e) => setItem(it.id, { rate: e.target.value === "" ? 0 : Math.max(0, Number(e.target.value)) })}
                  className={INPUT}
                />
                <span className="col-span-2 self-center text-[15px] font-semibold text-ink tabular-nums sm:col-span-1 sm:text-right">{money(totals.lines[i] ?? 0)}</span>
                <button
                  type="button"
                  aria-label={`Remove item ${i + 1}`}
                  disabled={inv.items.length === 1}
                  onClick={() => setInv({ ...inv, items: inv.items.filter((x) => x.id !== it.id) })}
                  className="flex size-10 cursor-pointer items-center justify-center justify-self-end rounded-full text-muted hover:bg-white hover:text-[#d92d20] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <Trash2 aria-hidden="true" className="size-[18px]" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => setInv({ ...inv, items: [...inv.items, { id: newId(), description: "", qty: 1, rate: 0 }] })}
              className="flex w-fit cursor-pointer items-center gap-1.5 rounded-full border border-line-strong bg-white px-4 py-2.5 text-[14px] font-semibold text-ink hover:border-brand hover:text-brand"
            >
              <Plus aria-hidden="true" className="size-4" /> Add item
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {select("taxMode", "Tax type", [
              { value: "none", label: "No tax" },
              { value: "added", label: "Tax added on top" },
              { value: "included", label: "Tax included in item price" },
            ])}
            {numberField("taxPct", "GST / tax (%)", "%")}
            {numberField("discountPct", "Discount (%)", "%")}
            {numberField("paid", "Amount already paid")}
            {select("status", "Invoice status", [
              { value: "unpaid", label: "Unpaid" },
              { value: "partial", label: "Partially paid" },
              { value: "paid", label: "Paid" },
            ])}
            <label className={cn("flex cursor-pointer items-center gap-3 self-end rounded-xl border border-line-strong px-3.5 py-3 text-[14px] font-medium", inv.taxMode === "none" && "opacity-50")}>
              <input type="checkbox" checked={inv.splitGst} disabled={inv.taxMode === "none"} onChange={(e) => set("splitGst", e.target.checked)} className="size-4 accent-brand" />
              Show as CGST + SGST
            </label>
          </div>
          <dl className="m-0 grid gap-1.5 rounded-2xl bg-surface p-4 text-[15px]">
            {[
              ["Subtotal", money(totals.subtotal)],
              ...(totals.discount ? [["Discount", `− ${money(totals.discount)}`]] : []),
              ...(inv.taxMode !== "none" ? [[inv.taxMode === "included" ? "Tax included" : "Tax", money(totals.tax)]] : []),
              ...(totals.paid ? [["Paid", `− ${money(totals.paid)}`]] : []),
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between text-muted">
                <dt>{k}</dt>
                <dd className="m-0 text-ink tabular-nums">{v}</dd>
              </div>
            ))}
            <div className="mt-1 flex justify-between border-t border-line pt-2.5 font-semibold">
              <dt>{totals.paid ? "Balance due" : "Total"}</dt>
              <dd className="m-0 font-display text-[18px] tabular-nums">{money(totals.paid ? totals.balance : totals.total)}</dd>
            </div>
          </dl>
        </Section>

        <Section n={4} title="Payment details" hint="All optional. Only what you fill in appears on the invoice.">
          <div className="grid gap-4 sm:grid-cols-2">
            {text("bankName", "Bank name")}
            {text("accountHolder", "Account holder")}
            {text("accountNumber", "Account number")}
            {text("ifsc", "IFSC / routing code")}
            {text("upi", "UPI ID / payment handle", { placeholder: "yourname@bank" })}
            {text("paymentLink", "Payment link", { type: "url", placeholder: "https://" })}
            <ImageInput label="Payment QR code" hint="Stays on your device. It's never uploaded." value={inv.qr} onChange={(v) => set("qr", v)} />
          </div>
        </Section>

        <Section n={5} title="Terms & notes">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-end justify-between gap-3">
              <span className="text-[14px] font-medium text-ink">Terms and notes</span>
              <label className="flex items-center gap-2 text-[13px] text-muted">
                Text size
                <select value={inv.termsSize} onChange={(e) => set("termsSize", e.target.value as Invoice["termsSize"])} className="cursor-pointer rounded-lg border border-line-strong bg-white px-2 py-1.5 text-[13px] text-ink">
                  <option value="sm">Small</option>
                  <option value="md">Normal</option>
                  <option value="lg">Large</option>
                  <option value="xl">Extra large</option>
                </select>
              </label>
            </div>
            <TermsEditor initial={inv.terms} resetKey={editorKey} onChange={(html) => set("terms", html)} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {text("signatureName", "Signature name")}
            {text("footerNote", "Footer note", { placeholder: "Thank you for your business!" })}
          </div>
        </Section>

        <div className="flex flex-wrap items-center gap-3 pb-4">
          {downloadButton()}
          <button
            type="button"
            onClick={clearForm}
            className={cn(
              "flex cursor-pointer items-center gap-2 rounded-full border px-5 py-3.5 text-[15px] font-medium transition-colors",
              confirmClear ? "border-[#d92d20] bg-[#fef3f2] text-[#b42318]" : "border-line-strong bg-white text-ink hover:border-ink",
            )}
          >
            <Trash2 aria-hidden="true" className="size-4" />
            {confirmClear ? "Click again to clear everything" : "Clear form"}
          </button>
          <p aria-live="polite" className="m-0 text-[14px] text-muted">
            {notice}
          </p>
        </div>
      </form>

      {/* Live preview */}
      <aside aria-label="Invoice preview" className="flex min-w-0 flex-col gap-3 lg:sticky lg:top-24 lg:self-start">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col">
            <strong className="font-display text-[18px] font-semibold tracking-[-0.01em]">Live preview</strong>
            <span className="text-[13px] text-muted">A4 portrait · updates as you type</span>
          </div>
          {downloadButton("py-3 px-5 text-[15px]")}
        </div>
        <div ref={frameRef} className="w-full overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_24px_60px_-30px_rgba(10,13,26,0.3)]" style={{ height: pageH * scale }}>
          <div style={{ width: A4_WIDTH, transform: `scale(${scale})`, transformOrigin: "top left" }}>
            <InvoicePreview ref={pageRef} inv={inv} />
          </div>
        </div>
        <p className="m-0 text-[13px] text-muted">Your details and images stay in this browser. Nothing is sent to Diziket.</p>
      </aside>
    </div>
  );
}
