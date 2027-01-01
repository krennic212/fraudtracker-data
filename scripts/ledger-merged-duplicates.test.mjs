import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dedupeRows } from "./ledger-dedupe.mjs";
import { ingest, harvestSeed } from "./harvest-gov.mjs";
import { rowId } from "./ledger-id.mjs";

const merges = JSON.parse(readFileSync(new URL("../data/merged-duplicates.json", import.meta.url), "utf8")).rows;
const make = (name, sourceUrl, when, extra = {}) => ({
  name, sourceUrl, when, id: rowId(sourceUrl, name), schemeId: sourceUrl, photo: "",
  crime: "Pandemic tax fraud", city: "Raleigh, NC", ...extra,
});

test("approved merges cover exactly the six approved names", () => {
  assert.deepEqual(merges.map((m) => m.name).sort(), [
    "Jeannie Negron", "Katrena Stanback", "Shaneen Ray", "Sylvia Swindell", "Tiffany Moody", "Whitnee Leach",
  ]);
});

test("same sentencing merges into one row and keeps both official sources, in either order", () => {
  for (const m of merges) {
    const a = make(m.name, m.keepSourceUrl, "2026-11-09", { stage: "Sentenced" });
    const b = make(m.name, m.duplicateSourceUrl, "2026-12-15");
    for (const input of [[a, b], [b, a]]) {
      const { rows, merged } = dedupeRows(input);
      assert.equal(rows.length, 1, m.name);
      assert.deepEqual(rows[0], { ...a, additionalSourceUrls: [b.sourceUrl] });
      assert.equal(merged.length, 1);
      assert.deepEqual(dedupeRows(rows).rows, rows);
    }
  }
});

test("other people and other cases are not merged", () => {
  const m = merges[0];
  const other = "https://www.justice.gov/usao-sdny/pr/another-separate-federal-fraud-case";
  const input = [
    make(m.name, m.keepSourceUrl, "2026-11-09"),
    make(m.name, other, "2026-12-20"),
    make("Nejlai Mitchell", m.keepSourceUrl, "2026-11-09"),
    make("Nejlai Mitchell", m.duplicateSourceUrl, "2026-12-15"),
    make("Harold Radford Porter", "https://www.justice.gov/usao-ndfl/pr/man-charged-stealing-and-laundering-federal-funds", "2026-11-16"),
    make("Harold Radford Porter", "https://www.justice.gov/usao-ndfl/pr/former-pensacola-resident-pleads-guilty-stealing-laundering-federal-funds", "2026-12-23"),
    make("Rashid Naqvi", "https://www.justice.gov/usao-edmo/pr/notice-medicare-beneficiaries-first-release", "2026-11-30"),
    make("Rashid Naqvi", "https://www.justice.gov/usao-edmo/pr/texas-businessman-sentenced-second-release", "2026-12-22"),
  ];
  assert.deepEqual(dedupeRows(input).rows, input);
});

test("later harvests do not re-add merged duplicate releases", () => {
  for (const m of merges) {
    for (const [haveUrl, incomingUrl] of [[m.keepSourceUrl, m.duplicateSourceUrl], [m.duplicateSourceUrl, m.keepSourceUrl]]) {
      const existing = [make(m.name, haveUrl, "2026-11-09")];
      const before = structuredClone(existing);
      const have = new Set(existing.map((r) => r.sourceUrl + "|" + r.id));
      const added = [];
      ingest(existing, have, added, {
        title: "Return preparers sentenced for pandemic tax fraud",
        teaser: m.name + " was sentenced to prison for preparing false tax returns claiming fraudulent refunds based on COVID-19 tax credits from the Internal Revenue Service.",
        link: incomingUrl,
        when: Date.parse("2026-12-31T12:00:00Z"),
        seat: "",
        stage: "Sentenced",
        names: [m.name],
        places: { [m.name]: { city: "Raleigh, NC", lat: 35.7796, lon: -78.6382 } },
      }, "TheJusticeDept");
      assert.deepEqual(added, [], m.name);
      assert.deepEqual(existing, before, m.name);
    }
  }
  const existing = merges.slice(4).map((m) => make(m.name, m.duplicateSourceUrl, "2026-12-15"));
  const added = [];
  harvestSeed(existing, new Set(existing.map((r) => r.sourceUrl + "|" + r.id)), added);
  assert.ok(!added.some((n) => merges.some((m) => m.name === n)));
  for (const m of merges.slice(4)) assert.equal(existing.filter((r) => r.name === m.name).length, 1);
});
