// Invoice generator: data shape, defaults and the maths. Everything runs in the browser.

export type TemplateId = "classic" | "minimal" | "band" | "editorial" | "rail" | "grid";
export type CurrencyCode = "INR" | "USD" | "GBP" | "EUR" | "BDT";
export type TaxMode = "none" | "added" | "included";
export type Status = "unpaid" | "partial" | "paid";

export type LineItem = { id: string; description: string; qty: number; rate: number };

export type Invoice = {
  template: TemplateId;
  accent: string;
  dark: string;
  // From
  businessName: string;
  invoiceNumber: string;
  contactName: string;
  gstin: string;
  email: string;
  phone: string;
  address: string;
  invoiceDate: string;
  dueDate: string;
  logo: string | null;
  currency: CurrencyCode;
  // Bill to
  clientName: string;
  clientEmail: string;
  clientGstin: string;
  placeOfSupply: string;
  clientAddress: string;
  // Items and tax
  items: LineItem[];
  discountPct: number;
  taxPct: number;
  taxMode: TaxMode;
  splitGst: boolean;
  paid: number;
  status: Status;
  // Payment
  bankName: string;
  accountHolder: string;
  accountNumber: string;
  ifsc: string;
  upi: string;
  paymentLink: string;
  qr: string | null;
  // Terms
  terms: string; // sanitised HTML from the editor
  termsSize: "sm" | "md" | "lg" | "xl";
  signatureName: string;
  footerNote: string;
};

export const TEMPLATES: { id: TemplateId; name: string; hint: string }[] = [
  { id: "classic", name: "Classic split", hint: "Traditional header, balanced columns" },
  { id: "minimal", name: "Minimal", hint: "Open space, fine rules" },
  { id: "band", name: "Executive band", hint: "Strong full-width top band" },
  { id: "editorial", name: "Editorial", hint: "Serif title, thin rules" },
  { id: "rail", name: "Side rail", hint: "Vertical accent rail" },
  { id: "grid", name: "Structured grid", hint: "Boxed details, compact totals" },
];

export const CURRENCIES: { code: CurrencyCode; label: string; locale: string }[] = [
  { code: "INR", label: "INR ₹ Indian Rupee", locale: "en-IN" },
  { code: "USD", label: "USD $ US Dollar", locale: "en-US" },
  { code: "GBP", label: "GBP £ British Pound", locale: "en-GB" },
  { code: "EUR", label: "EUR € Euro", locale: "en-IE" },
  { code: "BDT", label: "BDT ৳ Bangladeshi Taka", locale: "en-IN" },
];

export const DEFAULT_ACCENT = "#1f4fe0";
export const DEFAULT_DARK = "#0a0d1a";

export const newId = () => Math.random().toString(36).slice(2, 10);

const pad = (n: number) => String(n).padStart(2, "0");
export const isoDate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export function generateInvoiceNumber(now = new Date()) {
  const rand = Math.floor(Math.random() * 900 + 100);
  return `INV-${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${rand}`;
}

export function emptyInvoice(now = new Date()): Invoice {
  const due = new Date(now);
  due.setDate(due.getDate() + 15);
  return {
    template: "classic",
    accent: DEFAULT_ACCENT,
    dark: DEFAULT_DARK,
    businessName: "",
    invoiceNumber: generateInvoiceNumber(now),
    contactName: "",
    gstin: "",
    email: "",
    phone: "",
    address: "",
    invoiceDate: isoDate(now),
    dueDate: isoDate(due),
    logo: null,
    currency: "INR",
    clientName: "",
    clientEmail: "",
    clientGstin: "",
    placeOfSupply: "",
    clientAddress: "",
    items: [{ id: newId(), description: "", qty: 1, rate: 0 }],
    discountPct: 0,
    taxPct: 18,
    taxMode: "none",
    splitGst: false,
    paid: 0,
    status: "unpaid",
    bankName: "",
    accountHolder: "",
    accountNumber: "",
    ifsc: "",
    upi: "",
    paymentLink: "",
    qr: null,
    terms: "",
    termsSize: "md",
    signatureName: "",
    footerNote: "",
  };
}

const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : 0);
const round2 = (v: number) => Math.round((v + Number.EPSILON) * 100) / 100;

export type Totals = {
  lines: number[];
  subtotal: number;
  discount: number;
  taxable: number;
  tax: number;
  total: number;
  paid: number;
  balance: number;
};

/**
 * Subtotal → discount (%) → tax. "added" puts tax on top of the discounted amount;
 * "included" treats prices as tax-inclusive and backs the tax out of them.
 */
export function computeTotals(inv: Invoice): Totals {
  const lines = inv.items.map((it) => round2(Math.max(0, num(it.qty)) * Math.max(0, num(it.rate))));
  const subtotal = round2(lines.reduce((a, b) => a + b, 0));
  const discount = round2((subtotal * Math.min(100, Math.max(0, num(inv.discountPct)))) / 100);
  const afterDiscount = round2(subtotal - discount);
  const rate = Math.max(0, num(inv.taxPct)) / 100;
  let taxable = afterDiscount;
  let tax = 0;
  let total = afterDiscount;
  if (inv.taxMode === "added") {
    tax = round2(afterDiscount * rate);
    total = round2(afterDiscount + tax);
  } else if (inv.taxMode === "included") {
    taxable = round2(afterDiscount / (1 + rate));
    tax = round2(afterDiscount - taxable);
  }
  const paid = inv.status === "paid" ? total : round2(Math.max(0, num(inv.paid)));
  return { lines, subtotal, discount, taxable, tax, total, paid, balance: round2(Math.max(0, total - paid)) };
}

export function formatMoney(value: number, currency: CurrencyCode) {
  const locale = CURRENCIES.find((c) => c.code === currency)?.locale ?? "en-IN";
  return new Intl.NumberFormat(locale, { style: "currency", currency, minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
}

export function formatDate(iso: string) {
  if (!iso) return "";
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

// ---- Amount in words --------------------------------------------------------

const ONES = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

function below1000(n: number): string {
  const h = Math.floor(n / 100);
  const r = n % 100;
  const parts: string[] = [];
  if (h) parts.push(`${ONES[h]} Hundred`);
  if (r) parts.push(r < 20 ? ONES[r] : `${TENS[Math.floor(r / 10)]}${r % 10 ? ` ${ONES[r % 10]}` : ""}`);
  return parts.join(" ");
}

function wordsIndian(n: number): string {
  if (n === 0) return "Zero";
  const units: [number, string][] = [
    [10000000, "Crore"],
    [100000, "Lakh"],
    [1000, "Thousand"],
  ];
  const parts: string[] = [];
  for (const [size, name] of units) {
    const q = Math.floor(n / size);
    if (q) {
      parts.push(`${q >= 100 ? wordsIndian(q) : below1000(q)} ${name}`);
      n %= size;
    }
  }
  if (n) parts.push(below1000(n));
  return parts.join(" ");
}

function wordsInternational(n: number): string {
  if (n === 0) return "Zero";
  const units: [number, string][] = [
    [1e12, "Trillion"],
    [1e9, "Billion"],
    [1e6, "Million"],
    [1e3, "Thousand"],
  ];
  const parts: string[] = [];
  for (const [size, name] of units) {
    const q = Math.floor(n / size);
    if (q) {
      parts.push(`${below1000(q)} ${name}`);
      n %= size;
    }
  }
  if (n) parts.push(below1000(n));
  return parts.join(" ");
}

const MAJOR_MINOR: Record<CurrencyCode, [string, string]> = {
  INR: ["Rupees", "Paise"],
  USD: ["Dollars", "Cents"],
  GBP: ["Pounds", "Pence"],
  EUR: ["Euros", "Cents"],
  BDT: ["Taka", "Poisha"],
};

export function amountInWords(value: number, currency: CurrencyCode) {
  const v = Math.max(0, round2(value));
  const major = Math.floor(v);
  const minor = Math.round((v - major) * 100);
  const say = currency === "INR" || currency === "BDT" ? wordsIndian : wordsInternational;
  const [maj, min] = MAJOR_MINOR[currency];
  return `${say(major)} ${maj}${minor ? ` and ${say(minor)} ${min}` : ""} Only`;
}

// ---- Rich text ---------------------------------------------------------------

const ALLOWED = new Set(["B", "STRONG", "I", "EM", "U", "UL", "OL", "LI", "BR", "P", "DIV", "SPAN"]);

/** Keep only simple formatting tags from the terms editor, with no attributes. Browser only. */
export function sanitizeRichText(html: string): string {
  if (typeof window === "undefined" || !html) return "";
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");
  const walk = (node: Element) => {
    for (const child of [...node.children]) {
      if (!ALLOWED.has(child.tagName)) {
        child.replaceWith(...[...child.childNodes]);
        continue;
      }
      for (const attr of [...child.attributes]) child.removeAttribute(attr.name);
      walk(child);
    }
  };
  const root = doc.body.firstElementChild as Element;
  // Repeat until stable, since unwrapping can expose new disallowed children.
  let before = "";
  while (before !== root.innerHTML) {
    before = root.innerHTML;
    walk(root);
  }
  return root.innerHTML;
}

export const STORAGE_KEY = "diziket-invoice-draft-v1";
