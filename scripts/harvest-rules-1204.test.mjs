import test from "node:test";
import assert from "node:assert/strict";
import { keepBlob } from "./harvest-gov.mjs";

const T = "Marshall County Resident Found Guilty of Conspiracy to Commit Mail Fraud";

test("'defraud the U.S. Department of <Agency>' is government money (usao-ndms Dec 4, 2026, USDA DFAP)", () => {
  assert.equal(keepBlob(T, "Bridget Davis conspired with others to devise a scheme to defraud the U.S. Department of Agriculture’s Discrimination Financial Assistance Program (“DFAP”)."), true);
  assert.equal(keepBlob(T, "He schemed to defraud the United States Department of Veterans Affairs."), true);
});

test("a bare department mention or a private victim does not count", () => {
  assert.equal(keepBlob(T, "The case was investigated by the U.S. Department of Agriculture and the FBI. He defrauded elderly investors."), false);
  assert.equal(keepBlob(T, "She schemed to defraud the victims; the U.S. Department of Labor assisted."), false);
});
