import test from "node:test";
import assert from "node:assert/strict";
import { nonCitizenStatedFor } from "./harvest-gov.mjs";

const T = "Marvin Selim Nunez Perez, 41, a Honduran national illegally residing in Los Angeles, was sentenced today. Charges are pending against the co-defendants: Kenet Barahona Salmeron, 36; Hector Geovany Perez, 45; Jose Alexander Rodriguez Murcia, 58; and Nancy Elizabeth Linares Alvarenga, 35, who have pleaded not guilty. Each is a Honduran national residing in Southern California.";

test("collective 'Each is a <Demonym> national' right after a ;-list covers every listed defendant (E.D. Cal. Dec 3, 2026)", () => {
  for (const n of ["Kenet Barahona Salmeron", "Hector Geovany Perez", "Jose Alexander Rodriguez Murcia", "Nancy Elizabeth Linares Alvarenga", "Marvin Selim Nunez Perez"])
    assert.equal(nonCitizenStatedFor(n, T), true, n);
});

test("collective sentence: U.S.-citizen wording, no status, or a person outside the list never counts", () => {
  assert.equal(nonCitizenStatedFor("Kenet Barahona Salmeron", T.replace("Each is a Honduran national", "Each is a U.S. citizen")), false);
  assert.equal(nonCitizenStatedFor("Kenet Barahona Salmeron", T.replace("Each is a Honduran national", "Each is a resident")), false);
  assert.equal(nonCitizenStatedFor("John Smith", `${T} John Smith, 50, of Sacramento, was also sentenced.`), false);
});
