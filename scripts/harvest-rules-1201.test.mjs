import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { keepBlob } from "./harvest-gov.mjs";

// Krennic 2026-12-01 (via Rex): "Yes, add federal-program theft (18 U.S.C. 666) cases to Fraud Ledger from now on".
test("theft from a program receiving federal funds is kept (usao-sd Shepherd/Locke, 2026-11-30)", () => {
  assert.equal(keepBlob("Former Sisseton-Wahpeton Tribal Housing Officials Sentenced to 5 Years  in Federal Prison for Embezzling Over Four Million Dollars from the Tribe",
    "U.S. District Court Judge Charles B. Kornmann sentenced a Wilmot man and Sisseton woman convicted of Conspiracy to Commit Theft from a Program Receiving Federal Funds. Eric Shepherd, age 53, and Olivia Locke, age 60, were both sentenced to five years in federal prison."), true);
});

test("other 18 U.S.C. 666 wordings are kept", () => {
  assert.equal(keepBlob("Former Treasurer Sentenced", "She pleaded guilty to theft concerning programs receiving federal funds."), true);
  assert.equal(keepBlob("Former Clerk Charged", "He is charged with embezzlement from a program receiving federal funds."), true);
  assert.equal(keepBlob("Former Director Pleads Guilty", "in violation of 18 U.S.C. § 666(a)(1)(A)."), true);
  assert.equal(keepBlob("Former Director Pleads Guilty", "in violation of Title 18, United States Code, Section 666."), true);
});

test("plain theft or embezzlement is still not enough", () => {
  assert.equal(keepBlob("Bookkeeper Sentenced for Embezzlement", "She embezzled $300,000 from her employer, a dental practice."), false);
  assert.equal(keepBlob("Man Sentenced for Theft", "He stole funds from a church and a youth league."), false);
  assert.equal(keepBlob("Man Sentenced for Bank Fraud", "He received approximately $101,666 from the victims."), false);
});

test("the DOJ listing uses the title filter that bypasses the stale cache", () => {
  assert.match(readFileSync(new URL("./harvest-gov.mjs", import.meta.url), "utf8"), /press_releases\.json\?[^"]*&parameters\[title\]=e"/);
});
