import type { CheckInput, NamedBusiness } from "./types";

// Telling whether two business names (or a name and a website) are the same
// business: "CRM Masters Infotech Pvt Ltd" = "CRM Masters Infotech".

const LEGAL = /\b(pvt|private|ltd|limited|llc|llp|plc|inc|incorporated|corp|corporation|co|company|fze|fzc|fzco|gmbh|the)\b/g;

export function normalizeName(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(LEGAL, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function domainOf(url?: string): string | undefined {
  if (!url) return undefined;
  try {
    const u = new URL(/^https?:\/\//i.test(url) ? url : `https://${url}`);
    return u.hostname.replace(/^www\./, "").toLowerCase() || undefined;
  } catch {
    return undefined;
  }
}

export function sameBusiness(a: NamedBusiness, b: NamedBusiness): boolean {
  const da = domainOf(a.website);
  const db = domainOf(b.website);
  if (da && db && da === db) return true;

  const na = normalizeName(a.name);
  const nb = normalizeName(b.name);
  if (!na || !nb) return false;
  if (na === nb) return true;
  const ca = na.replace(/ /g, "");
  const cb = nb.replace(/ /g, "");
  if (ca === cb) return true;
  // One name inside the other ("Masar" / "Masar Groups"), only for names long
  // enough not to match by accident.
  const [short, long] = ca.length <= cb.length ? [ca, cb] : [cb, ca];
  return short.length >= 5 && long.includes(short);
}

/** Is this named business the one being checked? Also matches its website domain. */
export function isYou(input: CheckInput, named: NamedBusiness): boolean {
  const you: NamedBusiness = { name: input.business, website: input.website };
  if (sameBusiness(you, named)) return true;
  // A result whose website is the business's site counts, whatever its title.
  const yd = domainOf(input.website);
  return Boolean(yd && domainOf(named.website) === yd);
}

/** The search a new customer would type: "interior designer dubai". */
export const searchPhrase = (input: CheckInput) => `${input.category} ${input.city}`.toLowerCase().replace(/\s+/g, " ").trim();

/** Key for reusing a recent check of the same business, service and place. */
export const lookupKey = (input: CheckInput) =>
  [normalizeName(input.business), normalizeName(input.category), normalizeName(input.city), input.country].join("|");
