import { test } from "node:test";
import assert from "node:assert/strict";
import { keepBlob } from "./harvest-gov.mjs";

// 2026-12-02: two KEEP false positives found in the missed-cases check.
test("'aca' inside a word is not the ACA (usao-sdtx COPS grants 'Port Lavaca'; usao-mt 'Canaca')", () => {
  assert.equal(keepBlob("Justice Department awards more than $6M to SDTX law enforcement agencies",
    "Eleven law enforcement agencies ... Kemah, Navasota, Alamo, Alton, Palmview, Progreso, Sullivan City, and Port Lavaca, as well as the Weslaco Local Government Corporation."), false);
  assert.equal(keepBlob("Honduran national sentenced for illegally reentering the U.S.", "Edimar Dablado Canaca, 41, who pleaded guilty in July 2026 to illegally reentering the United States"), false);
});

test("the ACA itself is still kept", () => {
  assert.equal(keepBlob("Insurance Agent Charged", "enrolled consumers in ACA plans without their consent"), true);
  assert.equal(keepBlob("Broker Sentenced", "fraudulent Affordable Care Act enrollments"), true);
});

test("a public housing project as a crime location is not program fraud (usao-pr HSTF roundup, 2026-12-02)", () => {
  assert.equal(keepBlob("Gang Member Sentenced", "a violent drug trafficking organization that operated out of various public housing projects in and near Manatí, PR, including the Enrique Zorilla Public Housing Project."), false);
});

test("public housing benefit fraud is still kept", () => {
  assert.equal(keepBlob("Woman Charged", "She lied about her income to obtain public housing benefits."), true);
  assert.equal(keepBlob("Former Housing Authority Director Sentenced", "fraud involving public housing funds"), true);
});

test("a statute cite 'Section 844(i)' is not Section 8 housing (usao-edla Bywater arson, 2026-12-02)", () => {
  assert.equal(keepBlob("Bywater Arsonist Pleads Guilty to Arson of Property Used in Interstate Commerce", "arson of property used in interstate commerce, in violation of Title 18 United States Code, Section 844(i)."), false);
  assert.equal(keepBlob("Landlord Charged", "fraudulently collected Section 8 housing payments"), true);
});
