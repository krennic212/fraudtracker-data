import test from "node:test";
import assert from "node:assert/strict";
import { keepBlob } from "./harvest-gov.mjs";

const T = "Slidell Woman Sentenced to 21 Months for Conspiring to Embezzle from Orleans Parish Sheriff’s Office";

test("a Title 18 section list that includes 666 is federal-program theft (usao-edla Dec 6, 2026, OPSO DOJ grant)", () => {
  assert.equal(keepBlob(T, "AREION BANKS, age 34, a resident of Slidell, was sentenced to 21 months in prison for conspiracy to commit theft and bribery concerning a program receiving federal funds, in violation of Title 18, United States Code, Sections 371, 666(a)(1)(A), and 666(a)(1)(B)."), true);
  assert.equal(keepBlob(T, "in violation of Title 18, United States Code, Section 666(a)(1)(A)."), true);
});

test("a section list without 666 does not count", () => {
  assert.equal(keepBlob("Man Sentenced", "He was sentenced for violating Title 18, United States Code, Sections 371 and 1343 by defrauding private investors."), false);
  assert.equal(keepBlob("Man Sentenced", "in violation of Title 18, United States Code, Sections 922(g)(1) and 924(c)."), false);
});
