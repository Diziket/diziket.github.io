import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { CheckRecord } from "./types";
import { KEYS } from "./config";

// Where checks are saved: Supabase (table in supabase/visibility_checks.sql)
// when it is set up, else in memory (local development only; lost on restart).

interface Row {
  id: string;
  created_at: string;
  lookup_key: string;
  input: CheckRecord["input"];
  results: CheckRecord["results"];
  summary: CheckRecord["summary"];
  demo: boolean;
  ip_hash: string | null;
  email: string | null;
  consent: boolean | null;
  emailed_at: string | null;
}

let sb: SupabaseClient | undefined;
const db = () =>
  KEYS.supabaseUrl && KEYS.supabaseKey
    ? (sb ??= createClient(KEYS.supabaseUrl, KEYS.supabaseKey, { auth: { persistSession: false } }))
    : undefined;

const g = globalThis as unknown as { __checks?: Map<string, Row> };
const mem = () => (g.__checks ??= new Map());

const toRecord = (r: Row): CheckRecord => ({
  id: r.id,
  createdAt: r.created_at,
  input: r.input,
  results: r.results,
  summary: r.summary,
  demo: r.demo,
});

export const storeIsPersistent = () => Boolean(db());

export async function saveCheck(rec: CheckRecord, lookupKey: string, ipHash: string): Promise<void> {
  const row: Row = {
    id: rec.id,
    created_at: rec.createdAt,
    lookup_key: lookupKey,
    input: rec.input,
    results: rec.results,
    summary: rec.summary,
    demo: rec.demo,
    ip_hash: ipHash,
    email: null,
    consent: null,
    emailed_at: null,
  };
  const client = db();
  if (!client) {
    mem().set(row.id, row);
    return;
  }
  const { error } = await client.from("visibility_checks").insert(row);
  if (error) throw new Error(`Saving the check failed: ${error.message}`);
}

export async function getCheck(id: string): Promise<CheckRecord | undefined> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return undefined;
  const client = db();
  if (!client) {
    const r = mem().get(id);
    return r && toRecord(r);
  }
  const { data, error } = await client.from("visibility_checks").select("*").eq("id", id).maybeSingle<Row>();
  if (error) throw new Error(`Loading the check failed: ${error.message}`);
  return data ? toRecord(data) : undefined;
}

/** A real (non-demo) check of the same business, service and place newer than `sinceIso`. */
export async function findRecent(lookupKey: string, sinceIso: string): Promise<CheckRecord | undefined> {
  const client = db();
  if (!client) {
    const hit = [...mem().values()]
      .filter((r) => r.lookup_key === lookupKey && !r.demo && r.created_at >= sinceIso)
      .sort((a, b) => b.created_at.localeCompare(a.created_at))[0];
    return hit && toRecord(hit);
  }
  const { data } = await client
    .from("visibility_checks")
    .select("*")
    .eq("lookup_key", lookupKey)
    .eq("demo", false)
    .gte("created_at", sinceIso)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle<Row>();
  return data ? toRecord(data) : undefined;
}

export async function saveEmail(id: string, email: string, consent: boolean): Promise<void> {
  const patch = { email, consent, emailed_at: new Date().toISOString() };
  const client = db();
  if (!client) {
    const r = mem().get(id);
    if (r) Object.assign(r, patch);
    return;
  }
  const { error } = await client.from("visibility_checks").update(patch).eq("id", id);
  if (error) throw new Error(`Saving the email failed: ${error.message}`);
}
