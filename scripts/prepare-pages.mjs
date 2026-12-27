// Prepares a throwaway checkout for the GitHub Pages build (static files, no server).
// Run only in CI before `STATIC_EXPORT=1 next build`: it deletes and edits files.
import fs from "node:fs";

if (process.env.STATIC_EXPORT !== "1") {
  console.error("prepare-pages: refusing to run without STATIC_EXPORT=1 (it removes server routes).");
  process.exit(1);
}

// Server-only routes: the contact/check APIs and saved check reports.
for (const dir of ["src/app/api", "src/app/report"]) fs.rmSync(dir, { recursive: true, force: true });

// Generated files that are the same for everyone must be marked static for export.
for (const f of ["src/app/opengraph-image.tsx", "src/app/apple-icon.tsx", "src/app/robots.ts", "src/app/sitemap.ts"]) {
  fs.appendFileSync(f, '\nexport const dynamic = "force-static";\n');
}
console.log("prepare-pages: done");
