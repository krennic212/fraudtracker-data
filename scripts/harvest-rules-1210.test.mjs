import test from "node:test";
import assert from "node:assert/strict";
import { keepBlob, privateInsurerOnly } from "./harvest-gov.mjs";

// 2026-12-10 daily missed-cases check: generic "healthcare fraud" must not make a private-insurer-only case a
// government program (Samuel Gallman, D.S.C. Dec 10, 2026, BlueCross BlueShield of South Carolina).
const GALLMAN_T = "Pickens Man Indicted for Submitting Over $3.4M in False Prescription Claims to BlueCross BlueShield of South Carolina";
const GALLMAN_B = "GREENVILLE, S.C. — A federal grand jury in Columbia returned a six-count indictment, presented by the U.S. Attorney’s Office, charging Samuel Gallman, 32, of Pickens with healthcare fraud and mail fraud. Through these fraudulent claims, it is alleged that Gallman sought more than $3.4 million in reimbursements from BlueCross BlueShield of South Carolina.";

test("health-care fraud against a private insurer only is not a government program", () => {
  assert.equal(privateInsurerOnly(`${GALLMAN_T} ${GALLMAN_B}`), true);
  assert.equal(keepBlob(GALLMAN_T, GALLMAN_B), false);
});

test("a government health program named alongside a private insurer still counts", () => {
  assert.equal(keepBlob("Federal Jury Finds Couple Guilty of Wire Fraud", "Scheme to Defraud Medicare, Medicaid, and Private Insurers including BlueCross BlueShield."), true);
  assert.equal(keepBlob("Doctor Pleads Guilty to Health Care Fraud", "He billed Medicare Advantage plans administered by UnitedHealthcare."), true);
  assert.equal(keepBlob("Man Sentenced for PPP Loan Fraud", "He also defrauded a private insurance company."), true);
});

test("no private insurer named: generic health care fraud still counts", () => {
  assert.equal(keepBlob("Woman Charged with Health Care Fraud", "She submitted false claims."), true);
});
