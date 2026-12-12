#!/usr/bin/env node
/**
 * pSEO quality check. Run before any Wave flip or deploy:
 *   npm run pseo:quality
 *
 * Exits 1 when:
 *  - a hub marked isIndexed fails the quality gate (thin, padded, or scaffolded notes), or
 *  - two hubs share too much intro+note copy (near-duplicate content).
 */
import { build } from "esbuild";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

const dir = mkdtempSync(join(tmpdir(), "pseo-quality-"));
const outfile = join(dir, "pseo.mjs");
await build({
  entryPoints: [join(ROOT, "lib/pseo/index.ts")],
  bundle: true,
  format: "esm",
  platform: "node",
  outfile,
  absWorkingDir: ROOT,
  logLevel: "silent",
});
const mod = await import(pathToFileURL(outfile).href);
const { PSEO_DESTINATIONS, checkPseoHubQuality, getHubNote, PSEO_QUALITY } = mod;

const MAX_SHINGLE_OVERLAP = PSEO_QUALITY.maxShingleOverlap ?? 0.12;

const failures = [];
const results = PSEO_DESTINATIONS.map((d) => ({
  dest: d,
  q: checkPseoHubQuality(d),
}));

console.log(
  `Gate: min ${PSEO_QUALITY.minUniqueWords} EN words, notes >= ${PSEO_QUALITY.minNoteFieldWords} words, max shingle ${(MAX_SHINGLE_OVERLAP * 100).toFixed(0)}% (notes+intros)`,
);
console.log("");
for (const { dest, q } of results) {
  const status = q.indexable ? "INDEX " : dest.isIndexed ? "BLOCK " : "staged";
  console.log(
    `${status} ${dest.wave} ${dest.slug.padEnd(20)} ${String(q.uniqueWords).padStart(4)} words  ${q.reasons.join("; ")}`,
  );
  if (dest.isIndexed && !q.indexable) {
    failures.push(`${dest.slug}: ${q.reasons.join("; ")}`);
  }
}

const shingles = (text) => {
  const w = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
  const out = new Set();
  for (let i = 0; i + 5 <= w.length; i++) out.add(w.slice(i, i + 5).join(" "));
  return out;
};

const indexed = results.filter((r) => r.q.indexable);
const sets = indexed.map(({ dest }) => {
  const note = getHubNote(dest.slug);
  const en = dest.locales.en;
  const blob = [en.intro, en.roamingTip, note?.arrival, note?.coverage, note?.planning]
    .filter(Boolean)
    .join(" ");
  return [dest.slug, shingles(blob)];
});

const dupes = [];
for (let i = 0; i < sets.length; i++) {
  for (let j = i + 1; j < sets.length; j++) {
    const [a, sa] = sets[i];
    const [b, sb] = sets[j];
    const shared = [...sa].filter((s) => sb.has(s)).length;
    const overlap = shared / Math.max(1, Math.min(sa.size, sb.size));
    if (overlap > MAX_SHINGLE_OVERLAP) dupes.push({ a, b, overlap });
  }
}

console.log("");
console.log(`Indexable hubs: ${indexed.length} / ${PSEO_DESTINATIONS.length}`);
if (dupes.length) {
  console.log("Near-duplicate pairs (intro+notes):");
  for (const d of dupes) {
    console.log(`  ${(d.overlap * 100).toFixed(0)}%  ${d.a} <-> ${d.b}`);
  }
  dupes.forEach((d) =>
    failures.push(`near-duplicate: ${d.a} <-> ${d.b}`),
  );
} else {
  console.log(
    `No near-duplicate intro+note copy above ${MAX_SHINGLE_OVERLAP * 100}% shingle overlap.`,
  );
}

if (failures.length) {
  console.log("");
  console.log(`FAILED (${failures.length}):`);
  failures.forEach((f) => console.log(`  - ${f}`));
  process.exit(1);
}
console.log("");
console.log("OK: every indexed hub passes the quality gate.");
