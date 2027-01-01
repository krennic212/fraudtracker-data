#!/usr/bin/env node
/**
 * Post-harvest cleanup for data/harvest.json. The ONLY things it changes:
 *  - cuts duplicate rows: same person + same case. "Same case" means the same
 *    source URL, or the same release slug posted at another official URL
 *    (e.g. justice.gov/usao-xx/pr/<slug> vs justice.gov/opa/pr/<slug>, or an
 *    OIG mirror of the same release). The first row in the file is kept as is.
 *  - blanks any photo field, so the data file never carries an image.
 * Every other row and field is left untouched. Writes only when something changed.
 *
 *   node scripts/ledger-dedupe.mjs data/harvest.json
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export function nameKey(name) {
  return String(name || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function urlKey(url) {
  try {
    const u = new URL(String(url).trim());
    return `${u.hostname.replace(/^(www|legacy)\./, "")}${u.pathname.replace(/\/+$/, "")}`.toLowerCase();
  } catch {
    return String(url || "").trim().toLowerCase();
  }
}

/** Last path segment of a press-release URL, if it looks like a release slug. */
export function releaseSlug(url) {
  try {
    const seg = new URL(String(url).trim()).pathname.replace(/\/+$/, "").split("/").pop() || "";
    return seg.length >= 16 && /-/.test(seg) ? seg.toLowerCase() : "";
  } catch {
    return "";
  }
}

function dedupeOrdinaryRows(rows) {
  const out = [];
  const merged = [];
  const seen = new Map(); // key -> kept row
  for (const r of rows) {
    const row = r && typeof r === "object" && r.photo ? { ...r, photo: "" } : r;
    const n = nameKey(row?.name);
    if (!n) {
      out.push(row);
      continue;
    }
    const keys = [`u|${n}|${urlKey(row.sourceUrl)}`];
    const s = releaseSlug(row.sourceUrl);
    if (s) keys.push(`s|${n}|${s}`);
    // OIG mirrors often use a different filename than the USAO slug; same
    // person + same day + same release title still collapses to one row.
    const when = String(row.when || "").slice(0, 10);
    const title = nameKey(row.crime || row.usa || "").slice(0, 80);
    if (when && title.length >= 24) keys.push(`t|${n}|${when}|${title}`);
    // When an OIG page title scrape fails (agency banner as <h1>), still
    // collapse same person + day with a justice.gov / OIG unemployment case.
    const blob = `${row.crime || ""} ${row.text || ""} ${row.sourceUrl || ""}`;
    if (
      when &&
      /oig\.dol\.gov|justice\.gov\/usao-/i.test(row.sourceUrl || "") &&
      /unemployment|access device fraud|pandemic unemployment|\bpua\b|ui fraud/i.test(blob)
    ) {
      keys.push(`ui|${n}|${when}`);
    }
    const hit = keys.map((k) => seen.get(k)).find(Boolean);
    if (hit) {
      merged.push({
        name: row.name,
        kept: hit.sourceUrl,
        dropped: row.sourceUrl,
        why: urlKey(hit.sourceUrl) === urlKey(row.sourceUrl) ? "same person, same URL" : "same person, same release at another URL",
      });
      continue;
    }
    keys.forEach((k) => seen.set(k, row));
    out.push(row);
  }
  return { rows: out, merged };
}

// Krennic 2027-01-01: explicit merges of the same sentencing across two official releases.
const MERGES = JSON.parse(readFileSync(fileURLToPath(new URL("../data/merged-duplicates.json", import.meta.url)), "utf8")).rows;

export function approvedMergeFor(row) {
  if (!row) return null;
  const n = nameKey(row.name);
  const u = urlKey(row.sourceUrl);
  return MERGES.find((m) => nameKey(m.name) === n && (urlKey(m.keepSourceUrl) === u || urlKey(m.duplicateSourceUrl) === u)) || null;
}

export function approvedMergeAlreadyListed(existing, row) {
  const m = approvedMergeFor(row);
  return Boolean(m && existing.some((e) => approvedMergeFor(e) === m));
}

function mergeApproved(rows, merged) {
  const drop = new Set();
  const replacements = new Map();
  for (const m of MERGES) {
    const idx = rows.flatMap((r, i) => (approvedMergeFor(r) === m ? [i] : []));
    if (idx.length === 0) continue;
    const preferred = idx.find((i) => urlKey(rows[i].sourceUrl) === urlKey(m.keepSourceUrl));
    const keptIndex = preferred ?? idx[0];
    const kept = rows[keptIndex];
    const others = idx.filter((i) => i !== keptIndex);
    const additional = [...(kept.additionalSourceUrls || [])];
    for (const i of others) {
      for (const u of [rows[i].sourceUrl, ...(rows[i].additionalSourceUrls || [])]) {
        if (u && urlKey(u) !== urlKey(kept.sourceUrl) && !additional.some((a) => urlKey(a) === urlKey(u))) additional.push(u);
      }
      drop.add(i);
      merged.push({ name: rows[i].name, kept: kept.sourceUrl, dropped: rows[i].sourceUrl, why: "same person, same sentencing in another official release" });
    }
    if (others.length) {
      const next = { ...kept };
      if (additional.length) next.additionalSourceUrls = additional;
      if (!next.stage) {
        const staged = others.map((i) => rows[i]).find((r) => r.stage);
        if (staged) next.stage = staged.stage;
      }
      replacements.set(keptIndex, next);
    }
  }
  // Keep the position of each person's first appearance.
  const firstPos = new Map();
  for (const [keptIndex] of replacements) {
    const m = approvedMergeFor(rows[keptIndex]);
    const first = rows.findIndex((r) => approvedMergeFor(r) === m);
    firstPos.set(first, keptIndex);
  }
  const out = [];
  const moved = new Set([...firstPos].filter(([a, b]) => a !== b).map(([, b]) => b));
  rows.forEach((r, i) => {
    if (firstPos.has(i)) {
      const k = firstPos.get(i);
      out.push(replacements.get(k));
      return;
    }
    if (drop.has(i) || moved.has(i)) return;
    out.push(r);
  });
  return out;
}

export function dedupeRows(rows) {
  const merged = [];
  const combined = mergeApproved(rows, merged);
  const result = dedupeOrdinaryRows(combined);
  return { rows: result.rows, merged: [...merged, ...result.merged] };
}

/** Each schemeId's dollars counted once, however many co-defendant rows it has. */
export function schemeTotals(rows) {
  const per = new Map();
  for (const r of rows) {
    const id = r.schemeId || r.id || r.name;
    const usd = r.usdPaid ?? r.usdBilled ?? r.usdRestitution ?? r.usdAlleged ?? r.allegedUsd ?? null;
    if (!per.has(id) || (per.get(id) == null && usd != null)) per.set(id, usd);
  }
  let usd = 0;
  for (const v of per.values()) usd += v ?? 0;
  return { schemes: per.size, usd };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = process.argv[2] || "data/harvest.json";
  const before = readFileSync(file, "utf8");
  const parsed = JSON.parse(before);
  const { rows, merged } = dedupeRows(Array.isArray(parsed) ? parsed : []);
  const after = `${JSON.stringify(rows, null, 2)}\n`;
  if (after !== before) writeFileSync(file, after);
  console.log(JSON.stringify({ file, rows: rows.length, merged, ...schemeTotals(rows), changed: after !== before }, null, 2));
}
