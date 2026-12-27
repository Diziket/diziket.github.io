import "server-only";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";

// A tiny reader for the text files in src/content: "## " and "### " headings,
// "- " lists, blank lines between paragraphs, **bold** and [links](https://…).

const DIR = path.join(process.cwd(), "src/content");

export function readContent(folder: string, slug: string): string | null {
  const file = path.join(DIR, folder, `${slug}.md`);
  return existsSync(file) ? readFileSync(file, "utf8") : null;
}

export function listContent(folder: string): string[] {
  const dir = path.join(DIR, folder);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_") && f !== "README.md")
    .map((f) => f.slice(0, -3));
}

/** Splits "key: value" lines above a "---" line from the body. */
export function frontMatter(raw: string): { meta: Record<string, string>; body: string } {
  const i = raw.indexOf("\n---");
  if (i < 0) return { meta: {}, body: raw };
  const meta: Record<string, string> = {};
  for (const line of raw.slice(0, i).split("\n")) {
    const m = line.match(/^(\w+):\s*(.*)$/);
    if (m) meta[m[1]] = m[2].trim();
  }
  return { meta, body: raw.slice(i + 4).replace(/^\n+/, "") };
}

/** True while the file still holds our placeholder text. */
export const isPlaceholder = (raw: string) => raw.includes("PASTE_YOUR_TEXT_HERE");

function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<strong key={m.index}>{m[1]}</strong>);
    else {
      const href = m[3];
      const ext = /^https?:/.test(href);
      out.push(
        <a key={m.index} href={href} {...(ext ? { target: "_blank", rel: "noopener" } : {})} className="text-brand underline">
          {m[2]}
        </a>,
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Prose({ source }: { source: string }) {
  const blocks = source.replace(/\r/g, "").split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className="flex max-w-[720px] flex-col gap-5 text-[17px] leading-relaxed text-ink/85">
      {blocks.map((b, i) => {
        if (b.startsWith("### ")) return <h3 key={i} className="m-0 mt-4 font-display text-[22px] font-semibold tracking-[-0.02em] text-ink">{inline(b.slice(4))}</h3>;
        if (b.startsWith("## ")) return <h2 key={i} className="m-0 mt-8 font-display text-[30px] font-semibold tracking-[-0.03em] text-ink">{inline(b.slice(3))}</h2>;
        if (b.startsWith("# ")) return null; // the page title is shown in the hero
        const lines = b.split("\n");
        if (lines.every((l) => /^[-*] /.test(l)))
          return (
            <ul key={i} className="m-0 flex list-disc flex-col gap-2 pl-6">
              {lines.map((l, j) => (
                <li key={j}>{inline(l.slice(2))}</li>
              ))}
            </ul>
          );
        return (
          <p key={i} className="m-0">
            {inline(lines.join(" "))}
          </p>
        );
      })}
    </div>
  );
}
