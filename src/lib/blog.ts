import "server-only";
import { frontMatter, listContent, readContent } from "./markdown";

// Blog posts are Markdown files in src/content/blog (see the README there).

export type Post = { slug: string; title: string; date: string; excerpt: string; body: string };

export function getPost(slug: string): Post | null {
  const raw = readContent("blog", slug);
  if (raw === null || slug.startsWith("_") || slug === "README") return null;
  const { meta, body } = frontMatter(raw);
  return { slug, title: meta.title ?? slug, date: meta.date ?? "", excerpt: meta.excerpt ?? "", body };
}

export function getPosts(): Post[] {
  return listContent("blog")
    .map(getPost)
    .filter((p): p is Post => p !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const formatDate = (d: string) =>
  d ? new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : "";
