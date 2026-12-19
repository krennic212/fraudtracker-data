## 2026-12-19 decision: exclude Ignasio Luna-Nava (Krennic, Dec 19)
- Excluded Ignasio Luna-Nava (C.D. Cal. Dec 17, charged with assaulting an ICE officer and stealing a government-issued body-worn camera, no fraud). Whole-release entry (sourceUrl + id) in data/exclude.json, same pattern as ALPHONZO S. JONES and Azera Temia White; row removed from data/harvest.json, meta re-stamped.
- Standing rule (Krennic, Dec 19): a case not related to defrauding the government does not belong on Fraud Ledger; exclude and block such rows quietly without asking him.
- Dry run (full local harvest on the pre-change tree vs this tree): 1159 -> 1158; only Ignasio Luna-Nava removed; no row added; no existing row changed. Tests 264/264. ledger-dedupe no change; ledger-id OK.

## 2026-12-17 decisions: exclude ALPHONZO S. JONES, add the Elishaev customs-duty case (Krennic, Dec 17)
- Excluded ALPHONZO S. JONES (N.D. Ill. Dec 16, felon with a loaded handgun, no fraud), added by the Dec 16 harvest. Whole-release entry (sourceUrl + id) in data/exclude.json, same pattern as Azera Temia White; row removed from data/harvest.json.
- Added Yuri Alishaev, Natanielle S. Elishaev, Eliyahu Elishaev (D.N.J. Dec 11, Charged, criminal complaint, wire-fraud conspiracy to evade about $6.58M in U.S. customs duties; all three of Queens, NY; release states no citizenship). Seed in data/seed-releases.json with the release's own wording and stage "Charged". The keep rules do not cover customs-duty evasion, so the seed carries a new case-scoped "keepApproved" field that only harvestSeed passes to ingest (treated like a voting seed's in-scope flag). The keep rules are unchanged; no other seed uses the field.
- Dry run (exclude filter + seed pass over harvest.json): 1145 -> 1147; only ALPHONZO S. JONES removed; only the three Elishaev rows added; no existing row changed. Full local harvest afterwards: no change, Jones stays out, the three stay in. Tests 264/264. ledger-id OK.

## 2026-12-16 (evening) daily missed-cases check (covers Mon Dec 14 evening through Wed Dec 16; no Dec 15 run)
- Seeded (data/seed-releases.json, commit b0bc734), 21 rows: Dell John Navata (OPA/N.D. Ill., Charged, $56M Medicare wound allografts); TCD ultrasound kickback FCA settlement (M.D. Fla. Dec 15, Medicare/Medicaid): Boynton Eye Institute, P.A., Alexandria Eye and Laser Center LLC, iCare Radiology LLC, Insight Radiology LLC (one scheme); Marios Michalakis (D. Mass., employment tax); Khayyam Arif Oglu Farajov (M.D. Fla., USPS freight contracts, "an Azerbaijani national"); E.D. Va. inmate-identity UI conspiracy five: Ariyah Robyn Tyler, Tier S. Hill, Tywone L. Vaughan, Antwan Smith, Deontre M. Peoples; Kfir Baroan (D.N.J., tax evasion); James C. Bradford (D. Kan., VA caregiver benefits); Ashli Forbes (W.D. Mo., PPP); LEI YE (D. Conn., bank/wire fraud, private victims, "a citizen of China and lawful permanent resident"); Marcello C. Banes + Stephanie R. Lindsey (N.D. Ga., Newton County commissioners, tax fraud + COVID relief, Convicted); Eric Brian Rosenberg (OPA, tax evasion); Olamide Shanu (OPA/D. Idaho, sextortion/fraud money laundering, "a Nigerian national"); Rachelle Pritchard (E.D. Mich., co-defendant, shares the Davis row's schemeId).
- Most of these already pass the keep rules; the hourly/dispatched harvests missed them (DOJ API listing window/out-of-order again).
- Name fixes (data/name-fixes.json, standing OK): 'City Clerk' -> Tami Fincher (M.D. Ga. Edison clerk); 'Le Ivy LLC' -> Michael Davis (E.D. Mich. COVID UI/ERC pair).
- Dry run over current harvest.json: rewriteExisting changes exactly those 2 names; seed pass adds exactly the 21 rows; no existing row changed. Tests 264/264. No rule change.
- DECISION for Krennic: ALPHONZO S. JONES (N.D. Ill. Dec 16, felon with a loaded handgun, no fraud) is live from the Dec 16 harvest; out of scope, propose exclude. Not removed (deletions need his yes).
- Not added: Andrew Mahn (D.N.H. statement on an investigation, not a new case); Dominic Gachupin (Jemez Pueblo, private NoVo Foundation grant); Courtney Briggs (SCDC bribery, no government money); private-victim fraud without non-citizen wording (EDTX $139M investors, WHSmith, Fein, Tariverdi/Islamov no-fault, Soares fake ICE agent, Fowler, McMillan). JOHN DOE a/k/a J.G.S. (D.R.I. Medicaid) is the release's own name and stays.

## 2026-12-15 exclusion: Azera Temia White (Krennic: "Yes, exclude it", Dec 15 10:12 AM CT via Rex)
- Excluded Azera Temia White (E.D. Va. Dec 11, Hobbs Act armed robbery of a store, not fraud) from the Dec 11 harvest; approved by Krennic Dec 15. Whole-release entry (sourceUrl + id) in data/exclude.json so the harvest never re-ingests it; row removed from data/harvest.json, meta re-stamped. Commit 25efaf3.
- Dry run (loadExclude old vs new over current harvest.json): 1073 -> 1072, only harvest-https-www-justice-gov-usao-edva-pr-hampton-woman-fe7f75a59d removed. Tests 264/264. ledger-id OK. No rule change. Pages redeployed via workflow_dispatch run 49586545588.
- Cleanup (standing OK Nov 24): "Teaser Content Trinity Schmitz" (VA OIG investigative-updates page, added by the 10:14 AM CT dispatched harvest) is the same person and case as the kept DOJ row Trinity Schmitz (usao-or Dec 10, Navy veteran, VA disability fraud); excluded person-scoped in data/exclude.json, row removed from harvest.json. Dry run: 1073 -> 1072, only harvest-https-www-vaoig-gov-investigative-updates-3f798a1002 removed; real Schmitz row and the other VA OIG row stay. Tests 264/264. Commit 45a51ec; Pages redeployed (run 49587288761), live feed 1072 rows.

## 2026-12-14 (evening) daily missed-cases check (covers Fri Dec 11 evening through Mon Dec 14)
- Seeded (data/seed-releases.json): JARITZA DEJESUS, LYNNEA WELLS, ABU KAMAL, ERIN DAVIS LEE (S.D.N.Y. Dec 14, Charged, $2.7M stolen Treasury check scheme at a Bronx post office, conspiracy to steal government funds / theft of government funds). The hourly harvest only took the first name (KEVIN SALOMON) from the list sentence; the seed has no schemeKey so all five share Salomon's schemeId. Names kept in the release's capitals to match the live Salomon row.
- Dry run: seed pass over the current harvest.json adds exactly those 4 rows, changes no existing row. Tests 264/264. No rule change.
- Already listed: Baltaian (OPA extradition), Duncan John MacDonald + Thomas Weickgenant (OPA tax shelter), Cashmir Chinedu Luke (E.D. Cal. VA), Bob Eric Okauru (E.D.N.C.), Habroon Habib, C.D. Cal. COVID tax-fraud witness plot six, Feeding Our Future four.
- Not added: S.D. Ind. Venezuelan ATM jackpotting three (credit union theft, not fraud; they are on Invasion Update). Private-victim / no non-citizen wording: S.D.N.Y. $400M real-estate financier, E.D. La. McClenny Moseley insurer fraud, S.D. Cal. ADU company.
- DECISION for Krennic: Azera Temia White (E.D. Va. Dec 11, Hobbs Act armed robbery of a store, no fraud or program) is live from the Dec 11 harvest; out of scope, propose exclude. Not removed (deletions need his yes).

## 2026-12-11 (evening) daily missed-cases check (covers Thu Dec 10 evening through Fri Dec 11)
- Seeded (data/seed-releases.json): Ndeye Amy Thioub (D. Mass. Dec 11, jury Convicted, former IRS revenue agent, false tax returns, Swampscott MA); Michelle Bisnoff (C.D. Cal. Dec 11, Sentenced 84 months, Ponzi scheme plus a fraudulent $150,000 COVID-relief loan); Laura Ortiz (W.D. Mo. Dec 11, Pleaded guilty, stealing government money from SSA, USDA SNAP and HUD, Pleasant Valley MO); Nelson Devalle (M.D. Fla. Dec 11, Pleaded guilty, PPP + EIDL wire fraud, Tampa FL); Wilmer Martinez Varela (N.D. Ind., Sentenced 21 months, Houston-based check-fraud ring, private bank victims, release states "a citizen of Honduras unlawfully present in the United States"; nationality set from that wording).
- Thioub, Bisnoff and Ortiz already pass the keep rules; the 17:32 CT hourly harvest did not pick them up (the DOJ API listing served stale/out-of-order pages tonight: the unfiltered sort=created page 0 was byte-identical to Dec 10's), so they were seeded.
- Cleanup (standing OK Nov 24): "Teaser Content Kimberly Cotto" (VA OIG investigative-updates page, added by the 17:32 CT harvest) is the same person and case as the kept DOJ row Kimberly Cotto (usao-vt Dec 9); excluded person-scoped in data/exclude.json.
- Dry run: seed pass over the current harvest.json adds exactly the 5 rows above, changes no existing row; the new exclude entry matches only the glitch row. Tests 264/264. No rule change.
- Not added (DECISION for Krennic): Yuri Alishaev, Natanielle S. Elishaev, Eliyahu Elishaev (D.N.J. Dec 11, Charged, wire-fraud conspiracy to evade about $6.58M in U.S. customs duties). Keep rules do not treat customs-duty evasion as a government program (the live BMW customs row came in as a False Claims Act settlement).
- Skipped (private victims, no non-citizen wording, or not fraud): Allen/Cox Lubbock Ponzi, Charles Sargent bank loan, Steven Guardino bank fraud, Jose Frausto ADU, Frank Hiner addiction-treatment kickbacks (private insurers), Florida donor-scam conviction, Atlantic City bribery.

## 2026-12-10 (evening) daily missed-cases check (covers Wed Dec 9 evening through Thu Dec 10)
- Seeded (data/seed-releases.json): Creaghan Harry (OPA Dec 10, Convicted by jury, $784M Medicare telemedicine / DME braces scheme, Florida -> Florida, FL state pin); Angela Marie Hogan (M.D. Fla. Dec 10, Charged, theft from a program receiving federal funds, federally funded nonprofit, Punta Gorda FL); John "Herm" Suplizio (W.D. Pa. Dec 10, Sentenced 27 months, former DuBois city manager, theft of federal program funds; the seed teaser carries the release's "using public funds" quote so GOV_MONEY_WEAK keeps it).
- Rule fix (standing OK for dry-run-clean fixes): generic "health care fraud" / "healthcare fraud" in KEEP also matched a case whose only victim is a private insurer. New `privateInsurerOnly` in keepBlob: when that generic term is the only program signal and the release names a private insurer (BlueCross, BlueShield, Aetna, Cigna, UnitedHealthcare, Humana, Anthem, Kaiser, "private insurance", "health insurance company") as the victim, the release is not a government program; the private-victim non-citizen path still applies. Target: Samuel Gallman (D.S.C. Dec 10, false prescription claims to BlueCross BlueShield of South Carolina, no government program, no non-citizen wording). A local harvest of HEAD would have added him.
- Dry run old vs new, one release at a time, over 2,050 DOJ API releases (Oct 29 - Dec 10) and all seeds: only Samuel Gallman flips (kept -> not kept). Full local harvest with the 3 seeds + fix: 1038 -> 1041, only the 3 seeds added, nothing removed or changed. Tests 264/264 (new scripts/harvest-rules-1210.test.mjs).
- Known label glitch, not fixed: Suplizio's origin reads "Health care / nursing credentials" because the quote says "a license for using public funds".

## 2026-12-09 (evening) daily missed-cases check (covers Tue Dec 8 evening through Wed Dec 9)
- Seeded (data/seed-releases.json): Schmalz Inc. (E.D.N.C. Dec 9, civil PPP settlement, more than $1.5 million, allegations only, Raleigh NC); Terrance Hart (D.N.J. Dec 9, sentenced 48 months, wire fraud, stolen United States Treasury checks, Garfield NJ); Tamara Brusewitz (ICE Dec 9, charged, "a Canadian national, on a federal charge of voting by an alien", Port Huron MI, voting=true).
- Cleanup (standing OK Nov 24): name-fixes.json renames "SysLogic, Inc." to Tina Chang (E.D. Wis. employment-tax indictment charges Tina Chang, owner of SysLogic); "Codefendant Himanshubhai Pravinkumar Barot" to Himanshubhai Pravinkumar Barot; "Teaser Content Darryl Lamont Young" to Darryl Lamont Young. Ids unchanged.
- Dry run (local harvest): 1031 -> 1034 rows, only the 3 seeds added and those 3 renames. Tests 261/261.
- Already listed: Massey, Gelzer, Khandavi, Nihar Patel, Gutierrez/Wilson PPP, SysLogic/Tina Chang, Feeding Our Future Alishire, DESHAVONNA JASMINE. Skipped private-victim fraud with no non-citizen wording: Texas elder/gold-bar seven, Erie wire fraud, Seymour wholesale food, Kershaw travel agent, investment adviser, fund manager.
- No rule change.

## 2026-12-08 (evening) daily missed-cases check (covers Mon Dec 7 evening through Tue Dec 8)
- Seeded (data/seed-releases.json): Kent Ellsworth (OPA Dec 8, Sentenced, abusive-trust tax shelter, scheme to defraud the IRS, ~$17M tax loss, Arizona -> Phoenix, AZ pin); Samuel Yehdego (D. Me. Dec 8, civil FCA/FIRREA complaint filed, PPP loan $20,833, Portland ME; same class as the live "DOJ Sues" Capstone Diagnostics row).
- Cleanup (standing OK Nov 24): name-fixes.json renames the glitch row "PLLC" (N.D. Tex. Dec 8 SOH Dental Medicaid kickback FCA settlement) to "SOH of Texas, Samson Liu, PLLC" as the release prints it; id unchanged.
- Dry run (local harvest in a worktree): 1016 -> 1018 rows, only the 2 seeds added and the PLLC rename; nothing else changed. Tests 261/261.
- Already listed: Jeremy Koski, Heritage Products, Anthony Derrico, Marisol Colon, Deborah Hodges, Dalton Leslie. Skipped: private-victim fraud with no non-citizen wording (Regan SDNY Ponzi, Higgins investment adviser, Flanagan/Amazon, Marthans solar, Krstic crypto, Baptiste access device).

## 2026-12-07 (evening) daily missed-cases check (covers Fri Dec 4 evening through Mon Dec 7)
- Rule fix (standing OK for dry-run-clean fixes): GOV_MONEY's Title 18 cite now also matches a section list that includes 666 ("Title 18, United States Code, Sections 371, 666(a)(1)(A), and 666(a)(1)(B)"); before, only "Section 666" alone matched, so the E.D. La. Dec 6 Orleans Parish Sheriff's Office DOJ-grant theft release was blocked (charge wording "theft and bribery concerning a program receiving federal funds" is also outside the older phrase list). Same approved 18 U.S.C. 666 class (Krennic 2026-12-01). Tests: scripts/harvest-rules-1207.test.mjs (261/261).
- Dry run old vs new ingest over 2,716 saved DOJ API releases, all seeds and 1,003 live rows: only flips are the OPSO release/seeds (AREION BANKS, Kenneth Lawson) and the Cerda glitch row below.
- Cleanup (standing OK Nov 24): "Border Patrol Agent" (W.D. Tex. Dec 7, job title parsed from the lead sentence) is a duplicate of Ramon Heriberto Cerda Jr. on the same release; excluded person-scoped in data/exclude.json, Cerda stays.
- Seeded (data/seed-releases.json): AREION BANKS (Sentenced, Slidell LA) + Kenneth Lawson (Pleaded guilty), one scheme; Timothy Garrison (OPA/D. Colo. Dec 7, Charged, conspiracy to defraud the IRS / false returns, Burlington WA); Daniel Michael Bibeau (D. Nev. Dec 7, Charged, "a Canadian national", SSA retirement benefits $37,063.70); OPA Dec 7 $730M ACA enrollment fraud (W.D. Mo.): Jose Angel Aranguren Hernandez, Giuseppe Antonio Ragno Villegas, Luigi Jose Chirinos Perez, Yury Carolina Uzcategui Gutierrez (the only defendants the release text names; the other 27 are only in the scanned indictment PDF, not added), one schemeId, usdAlleged 730,000,000, nationality "Thirty-one foreign nationals from South America".
- Already listed: Manuel Antonio Baez, Tracey Salaices Garcia, Paulo Silva, Mario Jose Baez Romero, Viacheslav Slabenko, Brandon Hunter-Carney, Cerda, Deborah Hodges, Rhythm Management, Galata, Robert Manning.
- Skipped: Bette Goings (D.S.D., theft from an Indian tribal organization, 18 U.S.C. 1163 wording, not federal-program/666; $12K), Derrick Stewart (D. Md., stolen private checks), Blakleys (E.D. Pa., private patients), Torres/Ritter (D. Colo., private student-loan debtors), Byrd et al. (N.D. Ga., stolen credit cards), Uncle Nearest founders (private investors/lenders).

## 2026-12-04 (evening) daily missed-cases check
- Rule fix (standing OK for dry-run-clean fixes): GOV_MONEY now also matches "defraud(ed/ing) the U.S. / United States Department of <Agency>" (a federal department as the fraud victim; same class as "defraud the United States"). Bridget Davis (N.D. Miss. Dec 4, jury verdict, scheme to defraud USDA's Discrimination Financial Assistance Program, ~$1M) was blocked because "the U.S. Department of Agriculture" did not match. A bare department credit ("investigated by the U.S. Department of Agriculture") still does not count. Tests: scripts/harvest-rules-1204.test.mjs (259/259).
- Dry run old vs new ingest over 2,621 saved DOJ API releases, all seeds and 990 live rows: only flip is the Davis release (and its seed). Seed run on the live feed added exactly the 2 rows below; no existing row changed.
- Seeded (data/seed-releases.json): Bridget Davis (Convicted, Holly Springs MS, $1M); Abel Pierre (D.N.J. Dec 4, Pleaded guilty, PPP/EIDL, $476,547, Hempstead NY; keep rules already pass, the hourly DOJ pass simply never picked the release up).
- Already listed: Xuefang Zhu + Kai Lin, Emylee Thai / ApolloMDx, Chanz Milik-Jalal Miller, Reginald Douglas, Turbo Air, Keech, Barbul + Moisin, Cleon Murray, Villegas Brownell, Daravina, Casimir, Galata Chemicals, Robert Manning.
- Skipped (private victims, no non-citizen wording, or no named defendant): Darryl Lamont Young (W.D. Wash., defrauded ill veterans' families, private), Roberts/Powell (E.D. Mo. land fraud), Cotton (M.D. Pa. lottery scam), OPA Kenya "ghost student" arrests (no defendants named), Mayra Edith Infante (S.D. Tex. SNAP, news only, no official release yet).

## 2026-12-03 (evening) daily missed-cases check
- Seeded (data/seed-releases.json, 4 releases / 8 rows): Lynn Galbraith (C.D. Cal. Dec 3, Sentenced, Medicare hospice fraud, >$2.2M); DENNIS A. BRADLEY, JR. (D. Conn. Dec 3, Sentenced, defrauded Connecticut's Citizens' Election Program public campaign funds, $84,140; listed under that fraud, not as voting); Marilyn Ethel Harp (W.D. Mich. Dec 3, Sentenced, Ionia Township treasurer, $747,025 tax funds; teaser includes "stealing public funds" so keepBlob holds it); Marvin Selim Nunez Perez (E.D. Cal. Dec 3, Sentenced, "a Honduran national illegally residing in Los Angeles", bank-fraud check scheme, >$1.3M) + co-defendants Kenet Barahona Salmeron, Hector Geovany Perez, Jose Alexander Rodriguez Murcia, Nancy Elizabeth Linares Alvarenga (Charged, "Each is a Honduran national"), one schemeId, $1.3M set once. Didovic + Chola (OPA/D. Minn. voting) come in through the Invasion Update voting cross-post.
- Rule fix (standing OK for dry-run-clean fixes): nonCitizenStatedFor now also accepts a ";"-list sentence naming the person when the very next sentence is a collective status sentence ("Each (defendant) is ..." / "All N (defendants) are ...") with non-citizen wording; U.S.-citizen / naturalized / dual wording there never counts. Mirrors the same Invasion Update guard fix. Tests: scripts/harvest-rules-1203.test.mjs (257/257).
- Dry run old vs new ingest over 2,449 saved DOJ API releases, all seeds and 965 live rows: only flip is the E.D. Cal. co-defendant seed (4 names). Seed run on the live feed added exactly the 8 rows above; no existing row changed.
- Already listed: Richard Keech (C.D. Cal. hospice), Philippe Oliver Gadie (D.D.C.; co-defendants not stated non-citizens, private victims), Estonian/Indian/Nigerian national releases, N.D.N.Y. Canadian/Bangladeshi voters, Muskogee VA theft.
- Skipped (private victims, no non-citizen wording, or not fraud): Wei-Chung Lo (M.D. La., convicted of false statements, not fraud; on Invasion Update), Pavanvarenya Chagarlamudi (N.D. Tex. crypto), Christian Nieves (S.D.N.Y. Coinbase), N.D.N.Y. "Just a Gigolo" three, Abrusci (E.D. Cal. nonprofits), Carpanzano (N.D. Fla.), Pacheco (D.N.M. credit union), ScriptSourcing (misbranding), Christopher Garcia (S.D. Tex. NASA wheel theft, property not program money). DOJ unfiltered listing frozen at Dec 2 7 AM ET; title-filtered queries used.

## 2026-12-02 (evening) daily missed-cases check
- Rule fix (standing OK for dry-run-clean keep-rule fixes): KEEP "aca\b" -> "\baca\b" (also the ACA category test), so "Port Lavaca" / "Canaca" no longer read as the Affordable Care Act; KEEP "public housing" no longer counts when followed by projects / complex(es) / developments / communities (a drug or gang case's location). Tests: scripts/harvest-rules-1202.test.mjs (254/254). [VERIFIED]
- Dry run old vs new keepBlob: 1,622 saved DOJ API releases (all missed-cases-11xx/12xx doj-all.json), 948 live rows, all seeds. Only true->false flips, all non-fraud: SDTX COPS grant announcement, EDCA Bulldog gang firearms, D. Mass. gang drug cases (Hearns, Heckstall rows), D.P.R. 55-member DTO, D.P.R. murder sentencing (Isaac-Sanchez row), D.P.R. HSTF roundup (Santos-Medina row), D. Haw. staff honors, WDPA outreach piece, D. Mont. Canaca reentry. No fraud case lost. [VERIFIED]
- Same run, second fix: KEEP "section 8" -> "section 8(?!\d)" (Section 844(i) arson cite matched). Dry run (1,623 releases, 949 rows, seeds): only flips SDMS fentanyl-overdose sentencing, EDLA Bywater arson (KYLE THOMSEN row, added by the 00:15Z harvest), CDIL hoax letters (Matthew Unglesbee row). Tests 255/255.
- Existing rows are NOT removed by the fix (harvest keeps existing rows). Out-of-scope rows still live, removal needs Krennic (data/exclude.json): Weslaco Local Government Corporation. (SDTX grant), Jose Licea (EDCA gang firearms), Timothy Hearns, Robert Heckstall (D. Mass. gang drugs), D.P.R. Oct 23 murder release x4 (Concepcion-Tapia, Lopez-Vega, Gonzalez-Saez, Isaac-Sanchez), D.P.R. HSTF Dec 2 roundup x5 (Santos-Medina, Martinez-Lopez, Peguero-Lazada, Davis-De Jesus, Ortega; Betancourt marriage fraud stays), KYLE THOMSEN (EDLA arson), Matthew Unglesbee (CDIL hoax letters). [VERIFIED rows live; decision pending]
- Already listed: Beaumont + Harrison (WDNY voting), Ridley + Kosterlitzky (EDOK VA theft), Charleston school board bribery, NJ $1M fraud, ICE voting arrests (Baird, Wilkins, Gutierrez Ruvalcaba). Skipped (private victims, no non-citizen wording): Singh (WDMI, "of Punjab, India"), Rasmussen (WDNY, "of ... Canada"), SDNY Jamaican-born sweepstakes nine, MDGA USAA nineteen, EDVA Ponzi, KS credit card.
- Minor: Wendy Lynn Harrison row city is Buffalo, NY; release says Franklinville, NY (not changed).

## 2026-12-01 (morning) 18 U.S.C. 666 rule + DOJ listing fix
- Approval: Krennic, Dec 1, in his 1:1 chat, relayed by Rex: "Yes, add federal-program theft (18 U.S.C. 666) cases to Fraud Ledger from now on". [VERIFIED as relayed by Rex; Krennic's chat itself not read here: INFERRED]
- Rule: GOV_MONEY (scripts/harvest-gov.mjs) now keeps the 18 U.S.C. 666 cite ("18 U.S.C. § 666", "Title 18, United States Code, Section 666") and the charge's own wording: theft / embezzlement from, concerning or involving a program (or organization, tribal/local/state government or agency) receiving federal funds / financial assistance / benefits. Plain theft or embezzlement is still not enough. Tests: scripts/harvest-rules-1201.test.mjs. [VERIFIED]
- DOJ listing fix: DOJ_API now ends with `&parameters[title]=e`. The unfiltered listing was still frozen at Fri Nov 27 3:33 PM ET this morning; with the filter the newest release is Nov 30 9:11 PM ET (8:10 PM CT). Same fix in invasionupdate-data scripts/harvest.mjs. [VERIFIED] The filter drops releases whose title has no letter "e" (DOJ count 276,737 vs 276,300 overall, about 0.2%). [VERIFIED] Revert when DOJ unfreezes the plain listing. [INFERRED]
- Dry run: per-item old vs new keepBlob over 1,538 items (400 fresh DOJ API releases Nov 20-30, all seeds, all 927 live rows): only the Shepherd/Locke release flipped. Full local harvest old rules vs new rules (both with the DOJ fix): new rules added only Eric Shepherd and Olivia Locke; no other row added, removed or changed. [VERIFIED]
- Seeded (data/seed-releases.json, usao-sd Nov 30): Eric Shepherd (Wilmot, SD) and Olivia Locke (Sisseton, SD), Sentenced, Conspiracy to Commit Theft from a Program Receiving Federal Funds, $4,496,006.81 restitution (usdAlleged 4,496,007), one scheme. Guards: adults (53, 60), sentenced not charged, remanded to custody (not at large), no citizenship claim. [VERIFIED]
- Duplicate cleanup (standing OK Nov 24): the DOJ fix surfaced the OPA wrap of the Karl Storz $53M settlement parsed as "America Inc."; excluded person-scoped in data/exclude.json (Karl Storz Endoscopy – America Inc. stays from the USAO-NJ seed). [VERIFIED]
- Higgs still off; no other rows touched. Tests 250/250. [VERIFIED]

## 2026-11-30 (evening) daily missed-cases check
- DOJ API note: the unfiltered listing (`press_releases.json?sort=created`, the harvester's DOJ source) has been frozen at Fri Nov 27 ~8 PM ET all weekend and still showed no Nov 30 releases at 6 PM CT; a title-filtered query (`&parameters[title]=e`) returns fresh results. Today's release list was read that way. No code change (reported to Krennic).
- Seeded (data/seed-releases.json, 10 releases / 12 rows): Corey William Souther (S.D. Miss. Nov 27, Pleaded guilty, tax evasion, $661,250 tax loss; the harvester's name parser misses "A Biloxi man, <Name>,"); Joseph Stewart (OPA Nov 30, Sentenced, tax evasion, ~$1.57M); Karl Storz Endoscopy – America Inc. (D.N.J./OPA Nov 30, civil FCA settlement, Medicare/Medicaid kickbacks, $53M; the parser alone produced "America Inc."); Ayanna Payton + Stephanie Hunn (S.D. Ala. Nov 30, Sentenced, Prichard Water Board fraud + false tax returns, one scheme; Nia Bradley not sentenced in this release, not a row); Maxumus Tax LLC + James Carroll III (OPA Nov 30, preliminary injunction against return preparers; same class as BVL, Inc.); Olusegun Adejorin (Sentenced), James Junior Aliyu (Sentenced, $2,389,130 restitution), Ali Habou Maman (Charged) from the D. Md. Nov 30 scam-surge roundup, each "the Nigerian national", own schemeKeys; Oscar Gonzalez Melo (D. Mass. Nov 30, Pleaded guilty, SNAP/MassHealth/SSA, >$110,000); Rashid Naqvi (E.D. Mo. Nov 30 notice, Pleaded guilty, Medicare COVID test kits, $1,974,479).
- Not added (asked Krennic): Eric Shepherd + Olivia Locke (D.S.D. Nov 30, Sentenced, "Conspiracy to Commit Theft from a Program Receiving Federal Funds", $4.5M from the Sisseton Wahpeton Housing Authority). keepBlob has no 18 U.S.C. 666 / "program receiving federal funds" term and no listed row uses that class, so adding it would widen scope.
- Already listed: Patrick Britton-Harr, Charlotte embezzlement couple, Tallahassee false returns, Di Nolfi, Opatska.
- Skipped (private victims, no non-citizen wording): Brent C. Kovar (NV Ponzi), James Raymond Hanes (vehicle loans), Lucinda Jane Weist Manera (accessory), Augusta stolen-mail pair (Carter, Khalil), MD roundup U.S. defendants without status.

## 2026-11-25 (evening) daily missed-cases check

- Seeded (data/seed-releases.json): Zhang Huang + Yanle Huang (OPA/E.D.N.Y. Nov 24, Charged, $55M Medicare/Medicaid pharmacy kickbacks; same scheme as the already-listed Jian Xin Huang and Xiuqin Huang, no schemeKey so they share schemeId); Shanell Stacey Ann Jones (S.D. Miss. Nov 24, Pleaded guilty, $259,934.57 obtained from the Social Security Administration); Keith Williams + Jamari Lewis (OPA/E.D.N.Y. Nov 24, Pleaded guilty, $600M COVID employment-tax-credit returns, Credit Reset); Yizhao Hou + YDH Int'l Inc. (E.D.N.Y. Nov 25, civil FCA settlement, counterfeit USPS postage, $300,000; YDH Express Inc. was already listed). Cleanup: the YDH seed first carried a schemeKey, which gave Hou + YDH Int'l a second schemeId; both rows were moved onto the existing release schemeId (…-eaeafbaccb) and the seed's schemeKey removed, so the release is one scheme, $300,000 counted once.
- Rule fix (standing OK for dry-run-clean fixes): GOV_MONEY now also matches "(fraudulently) obtain/steal/divert ... from the Social Security Administration" (within 60 chars). Before, Social Security money counted only for SSI or deceased-beneficiary wording, so Jones was blocked. A bare SSA / SSA-OIG mention still does not count. Tests: scripts/harvest-rules-1125.test.mjs (231/231).
- Dry run old vs new keepBlob / nonCitizenInRelease / privateVictimNonCitizen over 4,732 seed/live/cached DOJ/IU items: only Jones's release flipped (keep false->true). Seed dry run added exactly the 7 rows above.
- Already listed: Juan Ricardo Palacio Escobar (D.R.I./OPA Nov 25), Najee Alexander Corbett (D. Md. SSA worker), Ivan Wilbur Seales.
- Skipped: Napeaches Shouetta Blair (N.D. Fla., postal employee mail theft of gift cards; private victims, no non-citizen wording); Chad Maurer (D. Vt., false passport card at banks; private victims); unnamed defendants in the Nov 24-25 scam-surge roundups (S.D. Ill. etc.).

## 2026-11-24 (evening) daily missed-cases check

- Seeded (data/seed-releases.json): Richard Odelis Villegas Nunez (D. Mass. Nov 24, Pleaded guilty, "A Dominican man unlawfully residing in Allston", stolen identity, $48,865 MassHealth); Christopher Curtis (D. Idaho Nov 24, Convicted at trial, PPP/EIDL >$195,000); James Thomas Stearman, Jr. (OPA/W.D. Ky. Nov 24, Charged, crop insurance fraud, FCIC); Syed M. Makki ("a citizen of India", Sentenced, elder gold-bar fraud) and Trung Nguyen Van ("a Vietnamese national", Charged, pig butchering), both from the W.D. Mo. Nov 24 scam-surge roundup; Zhi Ge (D. Mass. Nov 24, Charged, "A Singaporean citizen", insider-trading network).
- Rule fix (standing OK for dry-run-clean fixes): NONCITIZEN_CS's "a <Country> citizen" branch now also matches a capital "A"/"An" at a sentence start ("A Singaporean citizen ..."). Before, only lowercase "a" matched, so Zhi Ge was blocked. Tests: scripts/harvest-rules-1124b.test.mjs (229/229).
- Dry run old vs new (full local harvest, seed 192, DOJ API 400, IU voting 233, USDA, HHS, OIG, state AG, news): both added the same 5 seeds; new rules added only Zhi Ge; no existing row changed. Per-item check over 4,611 seed/live/cached DOJ/IU items: privateVictim flips only Zhi Ge's release and the W.D. Pa. scam-surge roundup (no named defendants, so no rows).
- Already listed: Karount Jannet Toledo Vazquez (OPA Nov 24), Yolanda Matthews (OPA Nov 24).

## 2026-11-24 name and duplicate cleanups (Krennic standing OK, Nov 24: "Handle rule fixes that pass the dry run and name or duplicate cleanups yourself")

- Root cause fixed in scripts/harvest-parse.mjs `tidyName` (used by allPeople and, via rewriteExisting in harvest-gov.mjs, on rows already in the feed): page/section boilerplate glued onto a name ("Press Release", "News Release", "Convictions", "Sentencings", "Guilty Pleas", "Indictments", "Arrests", "Charges") is stripped; a glued surname ("SaidFarah") is split only when the release uses the right half alone and never prints the glued word again (Mc/Mac/De/La/etc. never split). Tests: scripts/harvest-names-1124.test.mjs.
- data/exclude.json: person-scoped entries drop the OPA Oct 30 Minnesota wrap's "Salim Said SaidFarah" / "Salim Said Said Farah"; the kept row is Salim Said Said Farah (USAO-MN Oct 30).
- Full local dry run old vs new (seed 186, DOJ API 400, IU voting 233, USDA, OIG, state, news): 884 -> 881 rows. Changes: Muna Wais Fidhin (was "Convictions ..."), Shaakir Mohamud Ibrahim (was "Charges ...", same glitch on the same OPA wrap), Press Release Jovan Renee Darbonne and Press Release Ian Jackson (SBA mirrors) collapse into the DOJ rows, OPA SaidFarah removed. Nothing else changed.
- Live after run 45451738164 (success, 11:45 AM CT, harvest commit 7c958a8): 881 rows; Jovan Renee Darbonne, Salim Said Said Farah, Muna Wais Fidhin, Ian Jackson, Shaakir Mohamud Ibrahim each listed once; no Press Release / Convictions / Charges / SaidFarah names left. Tests 226/226.
- Hudson County Parks no-show worker (Alfonso A. Zamarra, USAO-NJ Oct 21, 2026, charged with 28 counts of wire fraud): already on the feed since Oct 22 (official release URL, Charged). No seed or keep rule needed.

## 2026-11-24 approved rule changes (Krennic, relayed by Rex: "Approve the Jeremy Jarod Jackson / Kristi Williams / Hektor Avdyli / Terry Fjeld rule change")

- GOV_MONEY now also keeps: theft/embezzlement of property, school, county, city, municipal or local tax collections (Kristi Williams, Tomball ISD); "stolen (federal) tax refunds" (Jeremy Jarod Jackson); "(willfully) fail(ed/ing/ure) to file ... tax returns" (Terry Fjeld).
- NONCITIZEN_CS now reads "a <Country> citizen" (not American / United / a U.S. state / Puerto Rico / Guam; U.S.-citizen wording in the sentence still wins) (Hektor Avdyli).
- Dry run old vs new: full local harvest (seed 186, DOJ API 400, Invasion voting 233, USDA, OIG, state, news) added only Fjeld, K. Williams, Avdyli, J. J. Jackson; per-item keep check on 2,713 seed/live/cached DOJ/IU items flipped only those four. Tests 218/218 (scripts/harvest-rules-1124.test.mjs).
- Live after run 45414429244 (success, 8:29 AM CT): all four on the feed (Fjeld Charged, K. Williams Pleaded guilty, Avdyli Charged, J. J. Jackson Pleaded guilty); 884 rows.
- Name glitches (Darbonne, SaidFarah, Muna Wais Fidhin) and the Hudson County Parks no-show case untouched.

## 2026-11-23 (evening) daily missed-cases check

- Seeded and live (run 45295464889): Moises Torres (SDTX Nov 23, Pleaded guilty, Brownsville tax preparer, $529,130 IRS loss); Whitnee Leach + Jeannie Negron (OPA/EDNC Nov 23, Sentenced, COVID tax-credit refunds, one schemeId).
- Seeded but blocked (no rule changed; seeds stay so they go live once approved):
  - Kristi Williams (SDTX Nov 23, Pleaded guilty, stole ~$996,174 in property tax payments from Tomball ISD): keepBlob/GOV_MONEY has no school-district / local property-tax wording. Fix: count theft of a public school district's or local government's tax collections as government money.
  - Jeremy Jarod Jackson (WDTX Nov 20, Pleaded guilty, laundered >$500,000 of stolen federal tax refunds): GOV_MONEY matches "fraudulent refunds" but not "stolen federal tax refunds". Fix: add "stolen (federal )?tax refunds".
  - Hektor Avdyli (EDWI Nov 23, Charged, sold stolen credit card data; "a Kosovo citizen"): private-victim fraud, but NONCITIZEN_CS only reads "citizen of X" / "X national", not "<Country> citizen". Fix: accept "a <Country> citizen" (not U.S./American).
- Already listed: Orlando Patrick (NDIL PPP), Myrna Faria (PR SSA), Chukwuebuka Madueke Arinze (NE CFAP), Francisco Federico Reyes-Bravo (NDTX).

## 2026-11-20 (evening) daily missed-cases check

- Confirmed live after the 2026-11-20 approved rule changes: Joseph Michael Fettig (crop insurance), Luis A. Jimenez-Guzman (PR Hacienda bribery).
- Seeded (data/seed-releases.json): Michelle O'Connor a/k/a Michelle Yi Lee (OPA/D. Kan. Nov 19, Charged, tax evasion + 34 fraudulent EIDL applications), Veronica Williams (NDTX Nov 19, Charged, tax preparer false returns incl. COVID sick/family leave credits), Moises Alejandro Martinez Gutierrez (D. Mass. Nov 19, Pleaded guilty, illegal alien from Venezuela, TdA ATM jackpotting - same pattern as Aaron Nieves-Carrillo), Terry Fjeld (OPA/D. Colo. Nov 20, Charged, willful failure to file tax returns).
- Blocked by keepBlob/GOV_MONEY (no rule changed; seed kept so it goes live once approved): Terry Fjeld. GOV_MONEY matches "fail(ed|ing|ure) to (pay|collect|account for) ... taxes" but not "willful(ly) fail(ed|ing|ure) to file ... tax returns". Proposed fix: add `(?:willful(?:ly)?\s+)?fail(?:ed|ing|ure)? to file (?:\w+ ){0,4}(?:income )?tax returns?` to GOV_MONEY. Needs Krennic yes.
- Not added: Jingbin Jiang (SDNY elder-fraud leader, no non-citizen status stated), Richard Reinaldo Garcia, Luz Adriana Tellez, Kristen Levin, Jessica Russell (private-victim, no non-citizen status).

## 2026-11-18 (evening) daily missed-cases check

## 2026-11-20 approved rule changes (Krennic: "Approve both rule changes")

- KEEP now includes crop insurance / Federal Crop Insurance Corporation / FCIC / USDA Risk Management Agency. KEEP also matches "defraud/deprive ... Puerto Rico Treasury / Hacienda / Commonwealth of Puerto Rico / Government of Guam / USVI / CNMI / American Samoa" and bribes/kickbacks tied to those agencies. Private crop business fraud and private-sector PR bribery still do not keep.
- Dry-run on seed (177) and live harvest (848): only Fettig and Jiménez-Guzmán flipped false->true. Tests 210/210 (scripts/harvest-rules-1120.test.mjs).
- Name glitches and Hudson County no-show case untouched.

- Confirmed live after the 2026-11-17 approved rule fixes: Krandon Wenger (ACP), Cirt Lindsay (VT unclaimed property), Robert Armstrong.
- Nov 17 6 PM - Nov 18 6 PM CT: every in-scope DOJ release (DOJ API, sort=date and sort=created) was already on the ledger (Naserdean, Michael Anderson, McDowell, Lemay, Darbonne, Wint, Tooley, Buchanan, Zhong Chen, Sijia Guo). Nothing seeded.
- 2026-11-19 DONE (Krennic: "Yes, add the county bribery pattern"): GOV_MONEY now keeps public-official bribery/kickbacks/honest-services where a county, city, municipal or state government is the victim or party to the contracts. Tests in scripts/harvest-rules-1119.test.mjs. Seed dry run: 139 kept before and after, no new seed rows. Fallacara had aged out of the 40-item DOJ API window, so he was added to data/seed-releases.json (official USAO-NJ release 26-254).
- 2026-11-19 evening, blocked by keepBlob (no rule changed; both seeded so they go live once a rule is approved): Joseph Michael Fettig (usao-nd Nov 19, pleaded guilty, false statements to USDA Risk Management Agency / Federal Crop Insurance Corporation, "crop insurance fraud"). Fix: add crop insurance / Federal Crop Insurance Corporation / Risk Management Agency to KEEP. Luis A. Jiménez-Guzmán (usao-pr Nov 18, sentenced 50 months, bribery conspiracy to defraud the Puerto Rico Department of Treasury, ~$5M tax revenue loss). Fix: let the 11-19 public-official bribery pattern also match Puerto Rico / territory agencies (e.g. "defraud the Puerto Rico Department of Treasury", "federal program bribery"). Needs Krennic yes.
- Blocked by keepBlob (no rule changed): Russell Fallacara (D.N.J. Nov 18, former Hudson County Parks director, sentenced 72 months, conspiracy to defraud Hudson County of honest services; bribes/kickbacks for county contracts). KEEP/GOV_MONEY has no county honest-services / public-corruption bribery pattern. Fix would need Krennic yes.
- Name glitches seen (no change): "Press Release Jovan Renee Darbonne" duplicates "Jovan Renee Darbonne"; "Salim Said SaidFarah" vs "Salim Said Said Farah"; "Convictions Muna Wais Fidhin". Removal needs Krennic approval.

## 2026-11-17 (evening) approved tracker fixes (Krennic: all six from the missed-cases check; this repo is 1, 2, 5)

- Fix 1 (approved): KEEP now includes "Affordable Connectivity Program" and "pandemic broadband (assistance) program". GOV_MONEY's defraud-the-government pattern now matches "defrauded the U.S, government" (official typo) and "defrauded the U.S. government". "He defrauded investors" still does not keep. Krandon Wenger (EDPA Nov 17, $741,726 ACP restitution) now passes keepBlob and will be added from the existing seed.
- Fix 2 (approved): money taken from a state government counts as government money (unclaimed property held/maintained by state governments or state agencies; "fraudulently obtain funds from ... the State of X"). Cirt Lindsay (D. Vt. Nov 17, unclaimed-property scheme) now passes. Robert Armstrong (D.N.J. Nov 10) also now passes, because the official teaser says he obtained funds from "a bank, the State of Texas, and various school districts". School districts themselves were not approved and a school-district-only teaser still does not keep.
- Fix 5 (approved): deleted alias row Dila Belmili (id harvest-https-www-justice-gov-usao-wdny-pr-algerian-man--98e99a262f). Kept Abdellah Belmili on the same WDNY Nov 17 release. Person-scoped exclude.json entry so the a/k/a is not re-added.
- Dry-run: only the three expected seeds flipped keepBlob false->true (Wenger, Lindsay, Armstrong). No live-row keepBlob flips. harvestSeed with a proper have-set adds only those three names. Tests 203/203. Harvest triggered after push; see the log for the run id and live count.

## 2026-11-17 (evening) daily missed-cases check

- Seeded (commit eca5596, run 44206591751, live): Arthur Marquez (CDCA, Pleaded guilty, $2.1M COVID UI); Zachary Somers Hiscock + Arif Hasan Sayed (MDFL, Convicted, GI Bill) and co-conspirators Timothy Slater, Nikhil Patel, Gangadhar Bathula, Kyle Blake Kotecha (Pleaded guilty; one scheme); Matthew West + Kevin Kutina (Convicted) and Robert + William Gonzalez (Pleaded guilty), MDFL SDVOSB Bay Pines contract (same schemeId as the existing "Maxon Groupe, LLC" row); Katherine Reynolds (MA, Sentenced, PPP); Joshua Duke (MDLA, Pleaded guilty, employment taxes; computed origin reads "Medicare / Medicaid" because of the Medicare-tax wording); Stuart Bernsen (OPA, Sentenced, tax shelter); Daniel Holifield (SDAL, Pleaded guilty, county sheriff funds + tax evasion); Andy Sanborn (NH, Civil settlement, EIDL FCA); VA surge (OPA Nov 17): Heidi Brady, Yolanda Johnson Sayed, Michael Christopher Comiskey (Charged; separate schemeKeys), Barbara Ferrell (SDWV, Sentenced); Mansuri Manuchekhri (EDNY, Pleaded guilty to sham-marriage immigration fraud).
- Seeded but NOT live (keepBlob false, no rule changed): Krandon Wenger (EDPA, Sentenced, Affordable Connectivity Program $741k) - KEEP has no "Affordable Connectivity Program" / "pandemic program fraud", and GOV_MONEY's defraud pattern does not match "defrauded the U.S, government". Cirt Lindsay (VT, Sentenced, state unclaimed-property fraud) - same state-government-money gap as Armstrong. Fixes await Krennic yes.
- Possible duplicate: Abdellah Belmili and "Dila Belmili" (his a/k/a) are two rows from the WDNY Nov 17 release; removal needs Krennic approval.
- No filter/parser changes. Tests 195/195.

## 2026-11-17 (morning) approved tracker fixes (Krennic: fix 4 only on this repo)

- Fix 4 (approved): confirmed from official DOJ API bodies that Ernest / Ernesto Gutiérrez Ruvalcaba is one Central District of California defendant (age 57, Mexican national, Wilmington; registered February 2024, voted one month later). USAO-CDCA Oct 19 and Nov 4 both use Ernesto; the Oct 19 OPA wrap used Ernest.
- Kept the earliest official source row (OPA Oct 19, id harvest-https-www-justice-gov-opa-pr-justice-department--e31428fb1c), renamed it to Ernesto Gutiérrez Ruvalcaba. Removed the Nov 4 indictment duplicate (harvest-https-www-justice-gov-usao-cdca-pr-federal-grand-10dc12e78f). Person-scoped exclude.json entries stop the harvester from re-adding "Ernest" on the OPA and USAO-CDCA Oct 19 releases, or "Ernesto" on the Nov 4 indictment; the other people on those releases stay listed. Parser tests still expect "Ernest" in the official OPA wording.
- Fixes 1 and 3 were not approved and were not changed on this repo. Tests 195/195. Harvest triggered after push; see the log for run ids and live counts.

## 2026-11-16 (evening) daily missed-cases check (weekend Nov 13 6 PM - Nov 16)

- Seeded (commit 45e6ba1, run 43985633039, live): James "Tim" Pearson (WDKY Nov 16, Charged, EIDL/SBA $155k; Bowling Green pin) and Charlie Bernard Griffin III + Ethelbert Chinenye Nwanegbo (MDFL Nov 12, Charged, $51M Medicare/Medicaid HIV-PEP pharmacy scheme; one scheme). The hourly DOJ pass had not picked up either release.
- Not added: WV State Auditor Mark Hunt + staff (SDWV Nov 16; tax-deed property theft / state-timecard bank fraud, public corruption rather than a program fraud; Hoffmann's state-wage timecards would hit the same govMoney gap as Armstrong); Honduran consul bribery (NDGA; extortion, not fraud); Newton psychologist, Robinhood employee, Revere romance (private, no non-citizen wording); Saul Alisme already listed.
- Broken name (parser): row harvest-...-kansas-bookkeep-8f16af5c9d is named "OTHER INDICTMENTS Juan Luis Romero-Garcia" (usao-ks Nov 13 section header glued on). Fix needs a parser change (strip "OTHER INDICTMENTS" heading) - awaits Krennic yes.
- Possible duplicate voter: Ernest Gutierrez Ruvalcaba (OPA 28-foreign-nationals roundup) and Ernesto Gutierrez Ruvalcaba (CDCA 10-noncitizens) - likely the same person; removal needs Krennic approval.
- No filter/parser changes. Tests 193/193.

## 2026-11-13 (evening) daily missed-cases check

- Seeded (commit 5503157, run 43530988640): Jonathan Frank Barner (MDFL Nov 13, Sentenced, SSA theft ~$107k) and Mustafa Aman (WDWA Nov 10, Charged, immigration fraud; release says he became a U.S. citizen) - both live.
- Robert Armstrong (DNJ Nov 10, Charged; frauds on a bank, the State of Texas and school districts) seeded but NOT live: keepBlob() is false (KEEP/govMoney do not match "State of Texas" or "school districts"), then the private-victim rule drops it (no non-citizen wording). Fix: let govMoney count funds taken from a state government or public school district. Awaits Krennic yes.
- Skipped: Cyion Technologies (company-only FCA), Pecos IRS impersonation (private victim), Rezende romance (private, no non-citizen wording), Baquero BEC laundering, Jeffers employer theft.
- No filter/parser changes. Tests 193/193.

## 2026-11-10 (evening) daily missed-cases check

- Seeded Simeon Bakare (usao-md Nov 9, Sentenced, PPP/EIDL). Seed idempotence test (harvest-nc-roundup) fails until a new seed row is also in committed data/harvest.json, so the row was added to the committed feed (+ write-meta) before re-running harvest.
- No filter/parser changes.

## 2026-11-10 (morning) Restore Katrina McCant after harvest re-run

- Re-run 42862983105 succeeded: commit step saved harvest files, and added 9 EDPA COVID tax-credit defendants (Latisha Dudley and co-defendants). Repo and live feed went to 704 rows.
- The re-run did not re-find Katrina McCant (usao-md Nov 9, unemployment-benefits sentence), the morning's 696th row. DOJ scan was 1015 vs 1016 that morning, and the new Pages deploy overwrote the 696-row live feed.
- Restored her exact morning-harvest row in data/harvest.json (705 rows, 393 schemes). isKeepRow still true; later harvests keep her as an existing row. No harvest rule changes.

## 2026-11-10 (morning) Fix publish artifact path (Krennic t137s843: "Yes, fix both workflows and re-run Fraud Ledger")

- Morning harvest found Katrina McCant (696 rows) and Pages deployed, but the publish job downloaded harvest-data with path: `.`, so harvest.json landed at the repo root. `git add data/harvest.json ...` staged nothing and the commit failed (run 42842830852). Repo stayed at 695 rows.
- .github/workflows/hourly-harvest.yml: download harvest-data into `data/` (artifact files are flat because the upload lists individual data/* files). Commit step exits 0 if nothing is staged. Deploy-then-commit order unchanged. No harvest rule changes.

## 2026-11-09 (afternoon) Pages publish-before-push (Krennic t125s784: "Yes, re-run and fix the workflow")

- Noon harvest saved Brenna Butdorf (695 rows) but the publish job never started: harvest pushed mid-run, so Pages would not deploy a workflow whose triggering commit was no longer branch tip. Live feed stayed on Friday 694 rows.
- .github/workflows/hourly-harvest.yml: upload Pages artifact from the workspace, deploy-pages, then commit/push only after deploy succeeds (harvest-data artifact handoff). Concurrency group unchanged. No harvest rule changes.

## 2026-11-06 (evening) daily missed-cases check

- Test: harvest-voting-crosspost "every voting row has a state" now allows city "Not stated" with null lat/lon (matches Nov 6 no-pin cross-post).
- Seeded Karin L. Contreras (usao-dc Nov 6, Sentenced, COVID unemployment UI >$1M; already on Invasion Update).
- Seeded Thonton Snapp + Jacob Michael Testerman (usao-wdva Nov 6, Pleaded guilty, CARES pandemic unemployment; one scheme).
- Seeded David Darling (usao-ndny Nov 6, Charged, SSA theft ~$109k via deceased-beneficiary ATM card).
- Seeded Dennis March + Greg March (usao-md Nov 6, Sentenced, tax evasion; Berlin MD).
- Skipped: Pawse/Tora Kheil (already on FL+IU), Tara Taylor Williams (private payroll), Antonio Petrosino (private investment), Katrenia Harris (private insurance), gold-bar Singh ring (private, no non-citizen), HMR company-only FCA, SDCA 93 border aggregate, Lab Genomics LLC already on FL (Leena Dalal not seeded).
- Village Capital / Higgs still out. No filter/parser code changes.

## 2026-11-06 (late morning) miss-reduction rule pack (Krennic t123u: "Fix everything in the rules so less are missed in the future")

- Checked first: live feed 660 rows, data/harvest.json intact. After: 661 (+Destinee Ruffin, +Ivan Alonso Rodriguez, -"Piron Lara" short-name duplicate).
- scripts/harvest-gov.mjs:
  - KEEP: Economic Impact Payment / EIP / stimulus checks / recovery rebate; stolen government/public/federal benefits or money;
    receipt/retention of stolen public money; FERS / civil service retirement / SSI; Social Security / retirement / annuity
    benefits paid after a death; PPP loans; Medicaid fraud/program/billing; False Claims Act settlement/allegations; "resolve
    ... false claims / fraud / kickback / overbilling".
  - originFor: stimulus / stolen-benefit cases file as "Federal program (see release)" (Ruffin was "nursing credentials" from a driver's license).
  - Charged -> Convicted from a later release (laterStageUpdate): same full name + same state, existing row earlier and from
    another release, forward only (Charged < Pleaded guilty < Convicted < Sentenced). Stage from the seed, or the title for a
    single-defendant release. Row keeps id/schemeId/sourceUrl; gets stage, stageSourceUrl and the later release's naming
    sentence verbatim. Listed in harvest-status.json laterStages. 0 hits in the current 400-release window.
  - DOJ_PAGES 6 -> 10 (400 releases per hourly run) for late-posted releases.
  - No-pin voting cross-post (Krennic via Rex, Nov 6, and covered by t123u): Invasion Update voting rows with no place now
    cross-post with city "Not stated", lat/lon null. similarVoterListed() skips the same voter printed another way
    ("Monica Carzoli Carrillo" = "Monica Ivette Carzoli Carillo"; "Alejandro Villegas Garcia" = "Alejandro Garcia Villegas").
    19 such rows arrive on the next hourly run. THE SITE STILL HIDES THEM: fraudtracker.grok.me coerceHarvest drops rows with
    city "Not stated" and lat == null. Grok Build must change that filter (list them, no map marker) and Krennic must publish.
- scripts/harvest-parse.mjs: dropShortForms() (a short form of a name printed in full in the same release is not a second
  person, unless the release introduces it with its own age); settlementEntity() ("<Company> Agrees to Pay $X to Resolve False
  Claims Act ..." names the company; fraud-type settlements only, so Lockheed's employment settlement stays out).
- Seeds: Destinee Ruffin (SDIN Nov 4, Sentenced, stolen EIP checks; co-conspirators and a parser junk name "Sentence
  Restitution Tony McMullen" not listed), Ivan Alonso Rodriguez (SDCA Nov 3, Pleaded guilty, El Cajon, stolen SSA/OPM benefits).
- Dry run (old vs new; live feed + seeds + 400 DOJ API releases Oct 22 - Nov 6 + Invasion Update feed): new code adds Ruffin
  (seeded), Rodriguez (seeded) and the 19 no-pin voting rows; 0 existing rows changed; 0 removed except "Piron Lara" (old code
  would re-add it). Village Capital / Higgs still excluded.
- Tests: scripts/harvest-rules-1106.test.mjs (9) in npm test and the workflow Tests step. Full suite 192/192.

## 2026-11-05 (evening) daily missed-cases check

- Seeded Reuben Taylor (usao-ma Nov 4, Pleaded guilty, PPP $20,804). Row in harvest.json. Village Capital / Higgs still out.
- Skipped Destinee Ruffin (SDIN EIP/mail-theft): keepBlob false (Economic Impact Payment not in KEEP); needs Krennic yes before a KEEP add.
- Skipped Paul Paredes (private lending wire fraud, no non-citizen stated).

# HANDOFF: fraudtracker-data

## 2026-11-03 (afternoon) stage-for-another-crime rule (Krennic 12:29 PM CT)

- Krennic: "If he wasn't convicted for voting but he was convicted for something else, don't list him as voting."
- Invasion Update now untags such rows (scripts/stage-crime.mjs there), so the cross-post never copies them. Julio De La Rosa
  (strangulation) and Gerardo Nieves-Borja (DUI) stay off the ledger (not fraud; they also have no pin). No-pin rule unchanged.
- Ledger rows no longer filed as voting (kept, in scope as fraud): Juan Arturo Martinez (MDFL, sentenced for passport fraud; the
  vote was described conduct) and the four MA PPP/EIDL wire-fraud defendants (Jonathan Arroyo, Daquan Dooley, Demetrous Thomas,
  Gianni Williams Johnson; voting:true was a mis-tag, the release has no voting wording).
- Tests: scripts/harvest-stage-crime.test.mjs (2), in package.json and the workflow list. Full suite 182/182.

## 2026-11-03 (late morning) Krennic-approved fixes (10:01 AM CT approval)

- Place names are never people (scripts/harvest-parse.mjs isPlaceName: whole name is a state, a city-geo.json city, a country, or ends in County/Parish/Valley...).
  Filtered in rowsFromItem and in main() kept rows. Dropped "South Africa" (WDMO Venter release) and "Washoe County" (D. Nev.). Venter and Ramadhani stay.
  The IRS-CI row named "Los Angeles" was renamed to its real defendant, Lamont McCarthy (same id, schemeId, verbatim text), instead of being lost.
- "a/an <State> man|woman" (or a title "<State> Man|Woman") for a single defendant beats the court seat (residentStateGeo, after a seed pin; an in-state city is kept;
  "killer of a Maryland man" style victims ignored). Pin "<State>, XX" at the state's first district seat.
  Existing rows moved (12): Forrest Scott Woody -> North Carolina; Kareem Highsmith, Irvin Vilneus -> North Carolina; Madisyn Pettaway -> New Jersey;
  Sharmaine Meadows -> Minnesota; Jingming Chen -> Massachusetts; Patrick Britton-Harr, Robert Glenn Johnson, Camille Aba -> Maryland; Melvin Emde -> Oklahoma;
  Carl Lawrence -> Michigan; Daniel Keith McDougal -> Florida.
- Invasion Update now shows voting rows with no place. FT still skips rows with no pin (rowsFromItem `if (!geo) continue`), so only Sheikhnoor Adbo (Minnesota) cross-posts. Not changed; needs approval.
- Tests: scripts/harvest-fixes-1103b.test.mjs (5), added to package.json and the workflow list. Full suite 180/180. Damon Matai Seei stays.

## 2026-11-03 (mid-morning) voter-fraud gap check (Krennic asked: "Are any examples missing?")

- Checked first: data/harvest.json intact (610 rows). After: 622 rows. No rule, filter or parser changes.
- Searched DOJ API (title terms vot/Election/Ballot/Citizenship/Registration + a full-body scan of every release since Jan 21, 2025), ice.gov voter releases.
- Seeded 9 releases, 12 rows, all Charged, voting: true:
  - Non-citizen: Gregory Allan Porter (EDTN, Sevierville TN), Christiane Vinette Young (MDFL, Fort Myers), George Olawunmi Johnson (D. Kan., Olathe),
    Darwin Jonathan Rivera Flores (CDCA, Winnetka), Haoxiang Gao (EDMI, Ann Arbor; release says he fled to China), Svitlana and Yelyzaveta Demydenko (SDFL, Palm Beach).
  - Election fraud, status not the point (anyVoter): Jeffrey Pope (WDPA double vote, Apollo PA), James Brass / Courtney Price / Jateisha Herron
    (CDCA ballot-petition signatures with stolen voter identities), Damon Matai Seei (D. Utah postal worker, ~300 mail-in ballots thrown away).
- Randy Pierre-Louis (ICE NY, voter registration false statements) goes to Invasion Update via pending.json; the cross-post should add him here.
- Data issues left for Krennic (not changed): junk-name voting rows "South Africa" (WDMO Hanlie Venter) and "Washoe County" (D. Nev. Mlebinge Riziki Ramadhani) duplicate real rows;
  Forrest Scott Woody pinned Birmingham, AL (court) though the release calls him a North Carolina man.

## 2026-11-03 (morning) filter + name-parser fixes (Krennic approved the Nov 2 missed-cases rule fixes)

- Checked first: data/harvest.json intact (608 rows). No new "Fargo Levy" commit.
- scripts/harvest-gov.mjs:
  - titleNationalsCoverAll(title, text): a plural "<Demonym> Nationals" title covers EVERY named defendant (ingest, private-victim
    releases) only when title + body have no U.S.-citizen / American citizen / citizen of the United States / national of the
    United States / U.S.-born / naturalized / dual wording ("Five Cuban nationals and one U.S. citizen" fails). Singular titles:
    unchanged (single row only).
  - sectionGeo(): in a release with 2+ district headers, the defendant's own "<X> District of <State>" section wins over a place
    word from an earlier section (OPA "63 Individuals": Atlanta no longer pins the SDTX / NDNY / EDPA people).
  - ofPlaceNearName() + dojItem: a teaser that names the defendant but no place, on a link with no district seat and no district in
    the text, reads the body's "<Name>, 45, of Glendale, California" (Mailyan). A named district still wins.
- scripts/harvest-parse.mjs: a "<Demonym> national" lead-in is stripped from names (Toleafoa, Ramadhani, Gudino, Van Der Staak);
  "St." joins name tokens (Garfield St. Vincent Bruce); ALL-CAPS names with Unicode letters and "pled guilty" (GÖKÇE GÜVEN, not
  "Kalder Inc."); one-word names only in a clearly structured list (3+ "<Demonym> national <Name>, <age>," entries, a status and a
  charge verb, and the next sentence starts with the same word: Widarto).
- Test: scripts/harvest-rules-1103.test.mjs (fixtures opa-2026-11-02-63-individuals-election, opa-2026-10-30-mailyan-botox,
  sdny-2026-10-30-kalder-guven, mdpa-2026-10-30-chinese-nationals-elderly-scam), in npm test and the workflow Tests step. 175/175.
- Dry run (old vs new, every seed + last 400 DOJ API releases Oct 15 - Nov 3, and a full local harvest run): 0 rows added,
  changed or removed by the new code. Both old and new code would add Kareem Highsmith (WDNY) and Marvin Charo Collins (EDCA) on the
  next hourly run; not caused by this change. The seeded Jiang / Yang / Bao, Widarto, Mailyan and GUVEN rows map to the same ids.
- Existing pins corrected to the person's own district section (city/lat/lon only): Ali Khan, Jose Vasquez-Mendoza -> Houston, TX;
  Pooja Pawse, Mobin Tora Kheil -> Albany, NY; Rosanny Fabre Villa, Gavin Moir, Antonio Lyttle, Eija Annikki Yaroma ->
  Philadelphia, PA (OPA Nov 2 "63"); Eliza M. Moss -> Columbus, OH (OPA "16", Southern District of Ohio); Jullie Ann Sumalinog
  Moore -> Las Vegas, NV (OPA "48", District of Nevada). Rows 608 -> 608.
- Not changed: "Mexico Robert Glenn Johnson" is still a junk name the parser makes from the OPA 63 text ("... from Mexico Robert
  Glenn Johnson"); the release is seeded so it never becomes a row. Village Capital and Higgs exclusions unchanged.

## 2026-11-02 (evening) daily missed-cases check (Oct 30 - Nov 2), standing order "just add"

- Seeds added to data/seed-releases.json (DOJ press-release API text, verbatim; no photos):
  - Widarto (OPA Nov 2 "63 Individuals", E.D. Pa., Charged, voting, "Indonesian national"). The parser does not take single-word names.
  - Violetta Mailyan (OPA Oct 30 Botox / Medicare, Glendale, CA, Sentenced, usdAlleged 45,000,000 = "bill Medicare more than $45 million"). keepBlob passes but the parser found no name ("California doctor Violetta Mailyan was sentenced").
  - GOKCE GUVEN (SDNY Oct 30 Kalder, Sentenced, "a citizen of Turkey", restitution $6,717,997). The parser named "Kalder Inc." instead of the ALL-CAPS name with Turkish letters.
  - Yankun Jiang, Hanlin Yang, Lei Bao (MDPA Oct 30 elderly pop-up scam, Sentenced, one scheme). Seed kept, rows built by rowsFromItem and added by hand: ingest() drops them because titleNationalStated() only counts for a single-row release and the body has no per-person status.
- Name / pin fixes on OPA 63 rows: "Samoan national Valelia Toleafoa" -> Valelia Toleafoa (pin Madison, WI -> Salt Lake City, UT), "national Mlebinge Riziki Ramadhani" -> Mlebinge Riziki Ramadhani (Madison, WI -> Las Vegas, NV), "Mexican national Juan Manuel Gudino" -> Juan Manuel Gudino (Sacramento, CA -> Little Rock, AR), "Vincent Bruce" (MDTN) -> Garfield St. Vincent Bruce. Parser gaps: a "<Demonym> national <Name>" lead-in after a section header is kept in the name; "St." in a name cuts it; districtNearName picks a neighbouring section's district in the OPA roundup.
- Village Capital and Higgs still absent. npm test 167/167.

## 2026-10-31 (1:05 PM CDT) three filter fixes (Krennic approved 12:52 PM CDT)

- Checked first: data/harvest.json was intact (567 rows). No new "Fargo Levy" commit.
- Commit 403607e, scripts/harvest-gov.mjs:
  1. KEEP: `federal student (?:financial )?aid|\bfafsa\b|\bfsa (?:program )?funds|student[- ]aid fraud|\bpell grants?\b`.
  2. titleNationalStated(title) (new, exported). A capital-N "<Demonym> National(s)" in the TITLE states the status
     ("Jamaican National Extradited ..."). The word must be demonym-shaped (-an/-ian/-ese/-ish/-i/-ic/-ch/-ss, or Greek /
     Thai / Lao / Filipino / Kyrgyz). It is not American or Native, and is not followed by Guard / Bank / Park / Security /
     Center ...; titles with U.S.-citizen, naturalized or dual wording fail. Used in privateVictimNonCitizen(), and in
     ingest() only when the release gives a single row (a two-defendant title cannot say which one is the national).
  3. PRIVATE_FRAUD: `\bbank theft\b|\bjackpott(?:ing|ed|ers?)\b` (still needs stated non-citizen status; DROP and the
     smuggling / drug exclusions still apply).
- Test: scripts/harvest-rules-1031.test.mjs (fixtures opa-2026-10-29-ghostbusters, mdpa-2026-10-30-campbell-jamaican-
  national, edmo-2026-10-29-atm-jackpotter), in npm test and the workflow Tests step. npm test 167/167.
- Dry run (old vs new harvest-gov.mjs, every seed + the last 400 DOJ API releases, Oct 22-31, against the live 567 rows):
  0 rows added, 0 changed, 0 removed. Only one release-level decision flips: EDMO "ATM Jackpotter from Venezuela" (now
  passes privateVictimNonCitizen; its row already exists). The NJ Ghostbusters, Campbell and Nieves-Carrillo seeds now
  pass ingest. Each one maps onto the row added by hand earlier (same id), so nothing doubles.
- Village Capital and Higgs exclusions unchanged (harvest-exclude tests pass; neither is in the feed). Workflow run
  41227112168 OK; Pages feed 567 rows.

## 2026-10-31 (12:55 PM CDT) missed-cases check: Ghostbusters, Campbell, Nieves-Carrillo; Cuban ring stage; harvest.json restored (Krennic approved)

- RESTORED data/harvest.json: commits f19532e / e0953c9 / 19d8b17 (author "Fargo Levy", Oct 31 12:17-12:18 PM CDT, messages
  claim "add Ghostbusters + Mailyan Botox") replaced the file with the text "restore from previous" (0 rows). The live feed
  was still fine (last deploy 12:13 PM CDT). Restored byte-for-byte from 1d606c3 (561 rows) in 020396f. No Mailyan row added.
- Added (020396f; DOJ press-release API read, wording verbatim, no photos, no nationality invented):
  - OPA Oct 29 "Justice Department Unveils Indictments in Nationwide 'Ghost Student' Fraud Scam Linked to Kenyan Network",
    two seeds on the same link, one per scheme (schemeKey): Francis Mogambi (D. Neb., Charged, nationality "a Kenyan
    citizen", usdAlleged 20000 = "$20,000 intended loss", seat usao-ne -> Omaha); Mabed Patricia Utate-Alberto, Patricia
    Arisleydi Perez, George Arturo Alfau Mendez (D.N.J. complaint, Charged, no nationality stated, usdAlleged 1500000 =
    "$1.5 million intended loss", seat usao-nj -> Newark).
  - usao-mdpa Oct 30 "Jamaican National Extradited ...": Ashanie M. Campbell, Charged, nationality "Jamaican National" (title).
    Co-defendant Jeremie L. Cotton (of Las Vegas) not listed.
  - usao-edmo Oct 29 "ATM Jackpotter from Venezuela Pleads Guilty in St. Louis": Aaron Nieves-Carrillo, Pleaded guilty,
    nationality "illegal alien from Venezuela".
  - Seeds for all of them are in data/seed-releases.json. Only the Mogambi seed passes ingest() today. The NJ, Campbell
    and Nieves-Carrillo seeds are dropped by the scope filter (see GAPS), so their 5 rows were built with the seed path's
    own rowsFromItem() and appended to data/harvest.json. main() keeps existing named rows (isKeepRow), so they stay.
  - MDFL Oct 29 Cuban smuggling / asylum fraud ring: all 6 were already rows (hourly DOJ pass, no stage). A seed on the MDFL
    link fills stage "Sentenced" on those 6 rows. No new row. Note: the release says "Five Cuban nationals and one U.S.
    citizen" without naming the citizen. Government-program (asylum) fraud qualifies either way.
- Not added: Osmal Sanchez Loy (ICE Oct 2026 release). He already looks like row "Osmal Loy" (usao-mdpa Oct 23: 70, Fountain
  Hill, "a citizen of Cuba and lawful permanent U.S. resident", charged Oct 23; ICE: arrested Oct 23 by HSI Allentown,
  "never adjusted ... to become a lawful permanent resident"). Same name core, date and area. The two releases disagree on
  LPR status. Not added again; no aka added.
- GAPS (filter rules NOT changed; proposals for Krennic):
  1. KEEP has no student-aid term. Ghostbusters only passes through "Theft of Government Money" in the Mogambi paragraph.
     Proposed: add `federal student (?:financial )?aid|\bFAFSA\b|\bFSA (?:program )?funds|student[- ]aid fraud|Pell grants?`.
  2. NONCITIZEN_CS needs a lowercase "national", so the title "Jamaican National Extradited" fails. Proposed: also match a
     title-case `\b\p{Lu}\p{Ll}+ National(?:s)?\b` in the title only.
  3. PRIVATE_FRAUD has no theft wording, so "bank theft" / ATM "jackpotting" fails. Proposed: add `bank theft|jackpott`.
- Tests: npm test 161/161 (no rule changed, so no new test). Rows 561 -> 567, schemes 313. Workflow run 41226293557 OK;
  Pages feed 567 rows.


## 2026-10-29 (9:35 PM CDT) ANNETTE JOHNSON (NDIL Oct 29, Charged) via seed; KEEP + "Covid-era federal grant funds" (Krennic asked 6:10 PM + 9:26 PM CT)

- Source: usao-ndil Oct 29, 2026 "Federal Indictment Charges Former President of Suburban Chicago School District Board of
  Education With Engaging in $1.3 Million Honest Services Fraud Scheme" (DOJ API uuid 4bd8ee14-...). Seed: names
  ["ANNETTE JOHNSON"] (as printed), stage Charged, place Aurora, IL ("Johnson, 63, of Aurora, Ill."), usdAlleged 1300000,
  teaser = release text through the Sentencing Guidelines sentence (attachment name dropped). No nationality, no photo.
- Why it needed a rule: keepBlob() rejected it (no program term; "Covid-era" is not "covid-19"). KEEP gains only
  "covid[- ]era federal (grant|relief) funds" (the release: "District 131 paid for the air purifiers using Covid-era federal
  grant funds"). Old vs new keepBlob on the last 250 DOJ API releases: only this release differs. No guard changed.
- Row harvest-https-www-justice-gov-usao-ndil-pr-federal-indic-bd67eb9c75, own schemeId (...-6e6603021c, 1 row). 521 -> 522.
- Test: scripts/harvest-ndil-johnson.test.mjs (fixture ndil-2026-10-29-annette-johnson.json). npm test 161/161.
- Not added (B, ICE @ICEgov 2115946443202543963 -> Daily Caller only): no official page lists the 17; the ones named on
  official pages are already here (Sanon, Edzie, Dewey, Lise Marie Johnson) or excluded by Krennic (Higgs, Oct 26).

## 2026-10-29 (3:00 PM CDT) OPA NC "Charges 18 More ... Illegally Voting": Carter via seed + parser fix; stage/nationality filled (Krennic approved 2:43 PM CT)

- Source: OPA Oct 29, 2026 "Justice Department Charges 18 More in North Carolina with Illegally Voting in 2024 Election"
  https://www.justice.gov/opa/pr/justice-department-charges-18-more-north-carolina-illegally-voting-2024-election (DOJ
  press-release API; @TheJusticeDept X post 2115854639950119267). Copies: usao-ednc, usao-wdnc (same names; deduped).
- Before: 17 of 18 on the ledger (12:11 PM CT run: 13 from the OPA body, EDNC 9 + WDNC 4; 4 MDNC via the Invasion Update
  cross-post). Missing: Phillip Alexander Carter (MDNC). 13 rows had no stage; most had no nationality.
- Why missed: the MDNC paragraphs have no age ("Phillip Alexander Carter, a native of Barbados and a lawful permanent
  resident of the United States living in Winston-Salem, ..."), so no allPeople pattern matched; the other MDNC four came only
  via the cross-post, and Carter was not on Invasion Update either.
- Fix (scripts/harvest-parse.mjs): PERSON_NATIVE_STATUS "<Name>, a/an native of | citizen of | national of | <X> national ...
  and (a) lawful|legal permanent resident" (same sentence). Quoted officials (McCotter, Boyle, Bishop, Ferguson, Davis, Zito)
  never match; onlyQuotedSpeaker unchanged. Old vs new on the last 400 DOJ API releases + voting title searches: only the 3
  NC copies differ (now 18 names each). Ingesting all 3 copies against the new feed adds nobody (alreadyListedVoter).
- data/seed-releases.json: new voting seed for the OPA link (teaser = the release body, verbatim), 18 names, stage Charged,
  voting true, nationality = the release's words per person (e.g. "a native of Italy, citizen of the United Kingdom, and
  lawful permanent resident of the United States"); places: Carter "Winston-Salem, NC" (the release: "living in
  Winston-Salem, North Carolina"; same as his 4 MDNC co-defendants' rows). Rows written with harvestSeed (hourly path).
- ingest (scripts/harvest-gov.mjs): like stage, a seed's own nationality wording is filled on an existing row of the same
  release only when that row has none; never replaced (Agah keeps "a Nigerian national").
- Result: Carter added (Charged, voting, origin "Voting / elections", no photo). Stage Charged filled on 13 rows (never
  upgraded; the 4 MDNC rows already said Charged). Nationality filled on 14 rows. Rows 507 -> 508.
- Tests: scripts/harvest-nc-roundup.test.mjs (real text in scripts/fixtures/opa-2026-10-29-nc-18-illegal-voting.json; also
  wdnc copy fixture), added to npm test and the workflow Tests step. npm test 159/159.

## 2026-10-28 (11:35 PM CDT) Eduardo Gallardo Maldonado: Charged -> Pleaded guilty (Krennic approved 11:27 PM CDT)

- Row harvest-https-www-justice-gov-usao-edpa-pr-four-aliens-c-60d1d58f3e (Sep 24 "Four Aliens Charged With Election Fraud")
  kept: same id, schemeId (...-d646e1e39d), sourceUrl, crime / usa and DOJ excerpt. Changed: stage "Pleaded guilty";
  stageSourceUrl = usao-edpa Oct 28, 2026 "Alien Pleads Guilty to Illegally Voting in 2024 General Election"; text "Stage:
  Charged (not convicted)." -> "Stage: Pleaded guilty." plus the plea release's own sentences, verbatim, as
  'Update ("<title>", Oct 28, 2026): ... entered a plea of guilty today ... The defendant is scheduled to be sentenced on
  February 9 ...' (plea date = "today" in the Oct 28, 2026 release; sentencing "February 9", no year printed). No other row.
- Sticks across harvests: NEW data/stage-updates.json (one entry: id + name + sourceUrl, stage, source, sentences) applied by
  scripts/harvest-gov.mjs applyStageUpdates() in main() after every ingest; idempotent (text appended once, one "Stage:"
  phrase). The Four Aliens seed's "Charged" only fills a missing stage, so it never reverts this. The plea release itself is
  still not a second row (alreadyListedVoter exact-name any-date rule); that check only blocks new rows, never edits one.
- Tests (scripts/harvest-voting-from-status.test.mjs): one row, stage/source/text; a simulated harvest (all seeds + the plea
  release through dojItem/ingest + applyStageUpdates) leaves the row byte-identical; a row reset to Charged is restored once.
  npm test 153/153. Invasion Update not touched.

## 2026-10-28 (11:00 PM CDT) usao-nv Yousif + Safi (illegal voting) via seed + parser fix; voter any-date dedupe (Krennic approved)

- Source: usao-nv Oct 28, 2026 "Two Aliens From Sudan and Afghanistan Charged for Illegal Voting"
  https://www.justice.gov/usao-nv/pr/two-aliens-sudan-and-afghanistan-charged-illegal-voting (DOJ press-release API).
- data/seed-releases.json: new voting seed (verbatim teaser: dateline lead + both criminal-information sentences + "Yousif and
  Safi are each charged with one count of voting by an alien." ...), names ["Moneir Elzobier Ali Yousif", "Khalida Safi"],
  stage Charged, voting true, nationality = the release's words ("from Sudan and a lawful permanent resident" / "from
  Afghanistan and a lawful permanent resident"). Rows written with harvestSeed (same path as the hourly job): election-fraud
  (origin "Voting / elections"), Charged, one schemeId for the release (...-9ac5164957), pin Las Vegas, NV (district seat; the
  release names only "a federal election in Nevada"), no photo. Rows 486 -> 487 (see the Gallardo item below).
- Why missed: the DOJ API pass read the release (teaser names nobody, so dojItem read the body head) but allPeople had no
  pattern for "<Name>, from <Country> and a lawful permanent resident, voted ..." (no age, no "of", no charge verb by the name).
  Fix (scripts/harvest-parse.mjs): PERSON_FROM_STATUS "<Name>, from <Country> and a/an lawful|legal permanent resident |
  illegal alien | alien | non-citizen". Quoted officials (Chattah, Erin Burke, Delzotto) are not matched; onlyQuotedSpeaker
  unchanged. Old vs new on the last 400 DOJ API releases + 54 "illegal voting" titles: only this release differs.
- Also found: the 01:44Z scheduled run (40802239455) FAILED at Tests ("duplicate voter Eduardo Gallardo Maldonado"). The 22:18Z
  run had added a second voter row for him from the EDPA Oct 28 plea release ("Alien Pleads Guilty to Illegally Voting in 2024
  General Election", id ...-aa7c4752f0), because alreadyListedVoter only looked 14 days back (his charged row is Sep 24). Every
  later ledger run would fail the same way. Removed that duplicate row; his Sep 24 row (Charged, ...-60d1d58f3e) is unchanged.
  Fix (scripts/harvest-gov.mjs alreadyListedVoter): the exact same name already listed as a voter (any date, other release) is
  not added again (suffix / short-form rules keep their 14-day window). NOTE for Krennic: the EDPA release says he pleaded
  guilty on Oct 28 (sentencing Feb 9); his row still says Charged. Change the stage only if Krennic says so.
- Tests: scripts/harvest-voting-from-status.test.mjs (real release text in scripts/fixtures/usao-nv-2026-10-28-two-aliens-
  illegal-voting.json; negatives; a defendant sharing a quoted official's surname; seed + feed rows; any-date voter dedupe),
  added to npm test and the workflow Tests step. npm test 150/150.

## 2026-10-28 (1:15 PM CDT) usao-ndga $100M stolen-identity tax row: Altemus -> Akinade Adedeji Raheem (Krennic approved)

- Row was named "Christopher J. Altemus Jr." (IRS-CI Special Agent in Charge quoted in the release). Now name / scheme =
  "Akinade Adedeji Raheem" as printed; stage "Charged" (+ "Stage: Charged (not convicted)." in text; the release: extradited
  from Benin, arraigned on the indictment, not convicted). DOJ wording (crime / usa / text excerpt) and schemeId
  (...-a96ea5b29f) unchanged; id re-derived for the new name (rowId: ...-d741009c05 -> ...-f1bfd7bfd4). No other row changed.
  Rows 471 -> 471.
- Cause (parser): dojItem read the body head (the API teaser names nobody in a parsed form); allPeople's PERSON_OF
  ("Name, of [A-Z]") matched "... said Special Agent in Charge Christopher J. Altemus Jr., of IRS-CI’s Texas Field Office".
  Fix (scripts/harvest-parse.mjs): onlyQuotedSpeaker(name, text) drops a name only when EVERY place the text prints it is
  right after "said" + title words (no sentence break); used in allPeople and on personOrEntity's teaser hit. No existing
  feed row or seed name trips it.
- Kept from coming back: data/seed-releases.json seed for the release (names ["Akinade Adedeji Raheem"], stage Charged;
  the DOJ pass skips a seeded URL) + data/exclude.json person-scoped Altemus entry (name + source URL, plus the old row id).
- Test: harvest-exclude.test.mjs "quoted official is never the defendant" (real release text). npm test 142/142.

## 2026-10-26 (1:30 PM CDT) Anthony Tyrone Higgs removed (Krennic)

- Krennic removed Higgs on Oct 26 (DHS Oct 23 "HSI and FBI Arrest Ten Aliens for Voter Fraud in North Carolina"). He was
  skipped on Oct 20 (seed pass) but came back through the Invasion Update cross-post (crossPostInvasionVoting /
  geoForInvasionRow) on the Oct 26 9 AM run. Rows 441 -> 440.
- Kept out by data/exclude.json: new person-scoped entry ("match": "person", name + source URL, plus his row id). isExcluded()
  matches it only for that name from that release, so other people from the same DHS release can still be cross-posted.
  Entries without "match" still exclude the whole release. Test: harvest-exclude.test.mjs (person-scoped describe).

## 2026-10-26 (12:45 PM CDT) state-only voting city -> "<State>, XX" (Krennic approved)

- Cause: run 40367712010 failed "every voting row has a state". The 9 AM run cross-posted Anthony Tyrone Higgs from the
  Invasion Update feed (DHS Oct 23 NC release) with city "North Carolina"; geoForInvasionRow passed that city through as is.
- The DHS release names no city for Higgs, so the row is now "North Carolina, NC" (no other field changed; lat/lon unchanged).
- scripts/harvest-gov.mjs: stateOnlyCity() maps a bare full state name (50 states + DC + PR) to "<State>, XX";
  geoForInvasionRow uses it in both branches, so no town is made up. Test: harvest-gaps.test.mjs cross-post describe.
  npm test 133/133.

## 2026-10-23 (8:40 PM CDT) 12 missed government-program rows via seeds (Krennic approved)

- data/seed-releases.json: 10 new seed entries (4 releases), ingested by the hourly job like every seed. No photos, no
  nationality (none stated), stage = the release's own.
  - usao-ndtx $19M FECA scheme: Javaria Jabeen, Allendor Kenyon Brown (Charged; superseding indictment). Same release and
    schemeId as the existing Demitrious Gilmore row the DOJ pass made earlier (same scheme; that row is unchanged).
  - usao-cdca L.A. takedown, government-program cases only, one seed per scheme: Harold Tabaie + Hany Malek ($135M Medicare),
    Geoffrey Jimenez ($9.8M Medicare hospice, Transitions), Richard Keech ($10M Medicare hospice), Armani Raffi ($21M Medicare
    hospice), Hassan Badday ($4.2M) and Robby Ayoub ($1.3M) (separate indictments, Medicare genetic testing), Christina Mareik
    ($269.13M Medi-Cal). All Charged. Skipped: Nathan/David Young, Honey/Cody Phipps (private insurers, $1.6B), Nicholas Moore
    and Thomas Mladinich (private insurance), Dejun Wang (drug samples, no program fraud).
  - usao-mdfl Gail Starks (Charged; VA DIC theft, $397,120 forfeiture = proceeds). usao-me Gregory P. Heimann Jr. (Pleaded
    guilty; false statements to VA; no dollar figure stated).
- New optional seed fields (scripts/harvest-gov.mjs harvestSeed -> buildRow): `schemeKey` -> schemeId =
  schemeIdFor(url) + "-" + slug(schemeKey), so a multi-case release gets one schemeId per scheme (ledger-id's one-URL rule
  still holds); `usdAlleged` -> row.usdAlleged, the scheme's own figure (the site reads it before parsing text, so the L.A.
  title's "$2 Billion" is never used for these rows). Test: harvest-gaps.test.mjs (last describe). npm test 132/132.

## 2026-10-20 (11:50 AM CDT) harvest-meta.json always matches harvest.json (Krennic approved)

- Cause: the hourly job ran scripts/write-meta.mjs only when its own run changed data/harvest.json. Seed / hand edits pushed
  straight to main (today's 198 -> 328) left harvest-meta.json at 198 rows / 9:58 AM CDT, and every later run found "no change".
- Fix: write-meta.mjs stores harvestSha256 and is safe to run any time: same sha256 -> meta untouched; harvest.json changed
  and committed -> updatedAt = that commit's time; changed in the run -> now. The workflow runs it before the tests (re-stamps a
  stale pushed meta) and after the harvest on every run; harvest-meta.json counts as a change for commit + Pages deploy.
  checkout uses fetch-depth 0 so the commit time is real. If you edit data/harvest.json by hand, run
  `node scripts/write-meta.mjs` before committing (npm test fails otherwise).
- Test: scripts/harvest-meta.test.mjs (stamp logic + committed meta matches committed harvest.json), in npm test + workflow.

## 2026-10-20 (11:45 AM CDT) state-row pins: county beats dateline (Krennic approved)

- scripts/state-sources.mjs stateGeo() order: printed town -> county in the person's own entry -> the county the case
  sentences name most (charge / arrest / court sentences only, must be dominant) -> dateline (only if no town printed) ->
  state capital. Nobody is dropped for an unknown town any more. COUNTY_SEATS / STATE_CAPITALS tables added;
  stateDefendants takes the office town from "Pearsall City Council, Name: 1 count" / "Former Dilley Mayor, Name".
- Live rows: 8 Frio County TX rows "Frio County, TX" -> "Pearsall, TX" (county seat); Modesta Vela "Starr County, TX" ->
  "Rio Grande City, TX" (row + seed places). Pearsall / Dilley office-town rows, KS (Coldwater, Hutchinson), MI, NH, FL rows
  unchanged. PA canvassers stay Harrisburg (dateline): the release names no county for the case (only "Berks, Lancaster, and
  York counties" and a side mention of Monroe County). Federal rows labelled "<X> County, ST" from their releases unchanged.
- city-geo.json: + Bartow, FL; Titusville, FL. Tests: harvest-state-sources.test.mjs pin test (Pearsall, Rio Grande City,
  Coldwater, Rose Township, unknown town -> county seat / state capital). npm test 128/128.
- CUTOFF (harvest-gov.mjs line 36, `Date.parse("2025-01-21T00:00:00Z")`, used in ingest() and the state sources): the product
  window "on or after January 21, 2025" from the Fraud Ledger brief (krennic212/fraudtracker GROK-BUILD.md, site header
  "since January 21, 2025"); in the first harvester commit b8d8204 (Oct 8, 2026). Not changed.


## 2026-10-20 (11:30 AM CDT) federal, DHS and state voting cases + state election sources in the hourly job (Krennic approved)

- Rows: 198 -> 328. 125 new voting rows (77 federal: 75 DOJ + 2 DHS; 48 state: TX AG 16, FL AG 12, PA AG 7, MI AG 6,
  NH DOJ 4, KS AG 2, FDLE 1), all through data/seed-releases.json (68 new seed releases; 103 seeds in total). The hourly run
  also added 5 routine non-voting fraud rows (EDPA Treasury checks x4, Travis Vue). Voting rows: 209 unique people.
- Seed fields: `places` {name: {city, lat, lon}} = the town the release prints for that person (takes precedence over
  district pins); `nameIn` {name: printed form} for names the release does not write out ("Joshua and Lisa Urovitch");
  `anyVoter: true` on seeds whose people are not non-citizens (election fraud by anyone counts; the nationality test skips
  them). State-host seeds take the state office (stateOffice(link)); agency / confirmedBy = the state agency, via "<agency> press".
- Seeded every OPA voting roundup (Sept 4, Sept 18, Oct 5, Oct 12, 2026), so the DOJ API pass skips them (seededLinks).
- Parser (harvest-parse.mjs): stripLeadPlace() removes a glued "Photo of / of / <place>" lead-in from roundup names;
  PERSON_OF_PLACE_CHARGED ("Name of X County, State, was charged"); "Katubadi , 20," spacing fixed. harvest-gov.mjs:
  districtNearName() pins a roundup defendant to the nearest preceding "X District of Y" header (not "initial appearance
  in"); alreadyListedVoter also catches a shortened roundup name ("Avila Gomez" = "Fredy Avila Gomez") within 14 days.
- NEW state election sources (scripts/state-sources.mjs, same file as invasionupdate-data/scripts/state-sources.mjs):
  harvestStateVoting() in main(), after harvestStateAg. 20 official newsrooms: FL AG (RSS), FDLE, TX AG, MI AG (newsroom
  search JSON), NH DOJ, NV AG, PA AG, KS AG, GA AG, GA SOS, NC AG, OH AG, OH SOS, AZ AG, AL AG, VA AG, LA AG, MO AG, TN AG,
  IA AG. Rules: https + exact host + release path only; listing item must have an election word; page must be an election
  CRIME (isElectionCase: crime verb needed, petition-only excluded); people only from stateDefendants() (list entries
  "Name, 39, of Town", "charges against / arrest of Name", "<office>, Name: 3 counts", "The charged canvassers are: ...");
  a name printed after an official's title is dropped; pin = the person's printed town, else the dateline only when no town
  is printed, else no row; stage from the release (stateStage); one item per release (one schemeId); seeded releases and
  people already listed as voters are skipped. 6 releases per source, 180 s budget (STATE_BUDGET_MS), STATE_SOURCES=0
  turns it off; every error is logged, never thrown.
  - Not added: WI DOJ and IN AG (JS-only listings, no feed). Live now: GA SOS and OH SOS return 403, NC AG and NH DOJ
    listings return 0 items (bot check / JS) - they fail soft; NH cases are in the seeds.
- HI, WDKY, WDTX, ID, UT and WDLA: DOJ API reads every office; DISTRICT_SEAT has all six (test added).
- Engelstad row: aka ["Julieta Englestad"]. "Mayen" (Adams aka) is in no official source, so not added.
- Skipped: Brass/Price/Herron, Seei, KS Andrews/Johnson (listing URL only), Higgs (Krennic); Pulley, Francisco, Mark White
  (before the 2025-01-21 cutoff); Engelstad, Luma, Jamil Ahmad were already listed.
- Tests: scripts/harvest-roundup-all.test.mjs (roundups: every named defendant), scripts/harvest-state-sources.test.mjs
  (offline: scripts/fixtures/state-releases-2026.json = 12 saved state pages); both in package.json and the workflow.
  npm test: 127/127. scripts/city-geo.json copied from invasionupdate-data for state pins.

## 2026-10-20 (9:46 AM CDT) voting cross-post from Invasion Update (Krennic approved)

- 30 voting rows added through data/seed-releases.json (13 new releases, `"voting": true`). Each person is named in the
  official release for voting / registration fraud; stage is the release's own (Charged / Convicted / Sentenced /
  Arrested), never upgraded; nationality is the release's wording (seed `nationality` map, used only if the excerpt has it).
  - usao-mn (Charged): Bryant, Edmunds, Edzie, Kargbo, Kras, Padovan, Chris Adam Pettiquoi (official spelling), Schenk,
    Weihmann (Ozegovic was already listed; his missing stage was filled "Charged").
  - usao-edpa: Hacina Saadi, Paulo Silva. usao-sdal: Staciann Pollion Davis, Silvia Delgado Phelps. usao-wdmo: Andre’s Garcia.
    usao-mdfl: Andrea Catanese. usao-ndtx: Adams, Akpom (charged with false statements in naturalization about his 2017
    registration / 2018 vote), Salas Barrios, Bhengura, Katubadi (20), Thrasher. usao-ma: Okafor. usao-ndga: Lewis,
    Covarrubias, Eccles. usao-nj: Coulibaly. usao-ednc: Denis Joseph Bouchard (Convicted).
  - ice.gov: Carlos Felipe Jaramillo Grajales (Sentenced, MDFL). dhs.gov: Helda Araceli Mendez-Merida ("Arrested (ICE
    immigration arrest; no voting charge stated)"), Ludwig Uriel Espejo-Carrillo ("Arrested (administratively charged by ICE;
    no criminal charge stated)").
- Code: harvestSeed passes `voting` / `nationality`; ingest treats a voting seed as in scope; buildRow sets voting=true and
  origin "Voting / elections" for it. geoNearName ignores "initial appearance in / arrested in the District of X" (that put
  Ozegovic and Weihmann in Boston; Ozegovic fixed to Minneapolis, MN in data/harvest.json). ice.gov seeds are DHS rows with
  via "ICE press"; justice.gov is no longer mistaken for ice.gov when picking the seed office.
- Victoria Viktorovna Aquilina (usao-edmi, "Feds Charge Russian National for Illegally Voting") was on the ledger with
  voting=false / origin "Federal program"; fixed in data/harvest.json to voting=true, "Voting / elections", stage Charged,
  nationality "a Russian national". Same person as Invasion's "Victoria Viktorivna Aquilina" (spelling), not re-added.
- Tests: scripts/harvest-voting-crosspost.test.mjs (in package.json and the workflow): voting seed fields, one schemeId per
  release, Minneapolis not Boston, nationality wording, every voting seed person has non-citizen wording, every live voting row
  has a state, no voter listed twice (accent-insensitive).

## 2026-10-20 (9:36 AM CDT) small fixes

- Aaron Michael McComsey (EDPA, threats against a member of Congress) removed via data/exclude.json. Cause: the
  threat email quoted "Medicare ... medicaid", which matched KEEP. keepBlob() now drops a release whose title is a
  threats case (threat/threatening/swatting/stalking) unless the title also has a fraud word.
- "New York" row renamed to Michael DeNicola (NJ, Amtrak employee health care plan; kept), id recomputed with
  ledger-id rowId(), "As posted" quote added from the release. Cause: firstPerson() fallback took "New York" from
  "a podiatrist formerly based in New York was sentenced"; cleanPerson() now rejects U.S. state names on every
  path, so the DOJ item falls back to the body and finds DeNicola.
- Jason and Lacey Carney (WDAR, 2nd Milk non-profit; wire fraud + tax fraud): origin corrected to "Tax fraud"
  (was "Health care / nursing credentials" from "nursing mothers"). originFor() now labels tax-evasion / false
  return / payroll-tax / tax-preparer cases "Tax fraud" (checked before the nursing rule; tax-credit, PPP, UI and
  Medicare cases keep their program label). Existing tax rows labelled "Federal program (see release)" unchanged.
- Tests: scripts/harvest-fixes-1020b.test.mjs (npm test + hourly workflow). Voting cross-posting untouched.

## 2026-10-20 (9:17 AM CDT) Krennic: private-victim fraud needs stated non-citizen status

Rule: PRIVATE-VICTIM fraud (victims are private people, businesses, banks, clients, investors, nonprofits,
churches, sports betting ...) stays on the ledger ONLY if the official release states the person is a non-citizen
(illegal alien, foreign national, "<Nationality> national", "citizen of <foreign country>", visa overstay/expired
visa, LPR/green card ...). Government-program and government-money fraud (programs, taxes, public agencies,
elections, immigration benefits) is unchanged.

Feed cleanup (all 187 live rows reviewed; every private-victim release body read via the DOJ API):
- 25 rows / 24 releases moved to data/exclude.json, reason "Krennic 2026-10-20: private-victim, citizenship not
  stated": Tremont Hancock, Roy Dave Davis, Chanise Coyne, Cordara Mattox, Yolanda Rumph, Mercedes Henry, Emily
  Roberts, Olivia Oxley, Clayton Lloyd Iley, Kijuana Evans, Dondre O. Daniels, Juan Francisco Ramirez, Brian
  Mitchell, MonsterCloud LLC (Pinhasi is "a national of the United States and Israel" = U.S. citizen), Sharieff
  Tate Pierre, Tahnya Hyung Shafer, Parker James Wilde, Jalen Smith, Judith A. Hetzell, Christopher Erik Septon,
  Bob Hunter, Michael Herrera, Mark Marriott, John O'Brien, San Diego Logistics Group Inc. (Co-defendants named in
  Krennic's list - Oxley's, Evans's, Daniels's - had no rows of their own.)
- Kept, non-citizen stated: Bazili Anghel Anghel ("citizen of Romania and national of Spain", illegal reentry),
  Shenghan Jin ("Chinese national", expired student visa), Samuel B. Javier ("citizen of the Dominican Republic
  whose visa has expired"; was on the likely-removal list).
- Kept, government money (were on the likely-removal list): Steve Randall Howe (PPP), Joshua Lybolt (EIDL/PPP),
  Raghava Reddy Ghosala (conspiracy to defraud the United States + false NATA tax returns).
- Kept, unsure: "New York" row = Michael DeNicola, Amtrak health-plan fraud (Amtrak is federally owned; row name
  is a parser error); Aaron Michael McComsey (threat to a member of Congress - not fraud at all, mis-harvested).
- Amachukwu (SDNY, already excluded on the skip list): release says "Nigerian Man" / "40, of Nigeria" /
  "Nigeria-based" only - no national/citizen wording, so not stated. NOTE: his scheme includes fraudulent IRS/state
  tax refunds (~$2.5M) and EIDL (~$819K), i.e. government money. Left excluded; Krennic to decide.

Harvester (scripts/harvest-gov.mjs):
- ingest(): if keepBlob() (program / government money) is false, the release is kept only via
  privateVictimNonCitizen(): a victim-fraud term (wire/bank/investment fraud, defraud, scam, embezzle, identity
  theft ...) AND nonCitizenInRelease(); and each row must pass nonCitizenStatedFor(name) - a sentence naming that
  defendant carries the wording (or the release has one defendant). Co-defendants without stated status are not
  added (Javier yes, Jackson no). Boilerplate never counts: "criminal aliens" (HSTF), "senior citizens",
  "citizens of <State>", "National Fraud Enforcement Division", "national of the United States", dual/U.S. citizen.
  Smuggling, drug money, sanctions/export, immigration-case roundups and ID-document cases are not private-victim
  fraud even with non-citizen wording.
- dojItem(): for a non-program release whose body states non-citizen status, the full body travels as
  item.fullText so the per-person check sees "Jin was in the country on a student visa ...".
- GOV_MONEY (new, alongside KEEP): tax evasion / false tax returns / payroll taxes / tax preparer, conspiracy to
  defraud the United States, U.S. Treasury checks, theft of government money, major fraud against the U.S., false
  documents to a state Department; weak words (public/taxpayer funds, government contracts, MBTA/transit
  authority) count only on a crime-titled release. Since the morning change removed generic wire/bank/mail fraud,
  tax cases had no KEEP term; this restores them. Dry run adds 6 tax rows (Koller, Rosa Cazares, Kludje, Jason and
  Lacey Carney, Sherita Booker).
- harvest-parse.mjs: "indictment charging <Name> , <title>" names the person (Rosa Cazares, not "La Mota, LLC").
- Tests: scripts/harvest-private-victim.test.mjs (in npm test and the hourly workflow). One existing assertion in
  harvest-gaps.test.mjs changed its title ("Tax Fraud Cases Move Forward" -> "Restaurant Owner Sentenced") because
  a "Tax Fraud" title is now in scope as tax; the payroll "Medicare taxes" guard it tests is unchanged. The Cafirma
  body-read test teaser dropped "false tax returns" so it still exercises the body path.
- Known quirk: Carney rows get origin "Health care / nursing credentials" (originFor wording match); harmless label.

## 2026-10-20 missed-case audit (Oct 16–20) + harvester gap fixes

Krennic chose "add the clear missed cases and fix the harvester gaps" after a list-only audit.

Rows added through `data/seed-releases.json` (official release, the release's own wording, `names` = exactly who is listed, `stage` = the release's stage, never upgraded). 25 rows from 17 releases. Each release has its own schemeId. Dollar amounts are never multiplied (`entered` stays "Amount not stated"). No photos.
- Voting: Gaye Tyndale-Simpson (OPA/D.N.J., pleaded guilty), Mukeshkumar Somabhai Chaudhari (DHS, D. Minn. indictment, Charged).
- Unemployment / PUA: ANDREA WELLINGTON + RANDALL EASLEY (N.D. Ill., Charged), Derrick Thompson (DOL OIG Oct 16, arrested/Charged; Charles Marshall was already on the ledger), Heidi Cafirma (D. Haw., Sentenced), Cori Godin (D. Me., Sentenced).
- Medicare: Steven Anthony Churchill + Samson Kollelil Solomon (D. Kan., Sentenced; Fawn Lickteig is in the release but not on the add list, so she is not a row and the DOJ API pass skips the release).
- PPP / CARES / ERC: Gregory Vernon Dupree (S.D. Ind., Charged), DAVANTE MALLARD (D. Conn., Pleaded guilty), MARCEL GROSS (E.D. La., Sentenced), Dominique J. Stanberry (N.D. Fla., Pleaded guilty).
- Tax shelter: Duncan John MacDonald, Sarah Duren, Richard Ronald Cayce, Thomas Weickgenant (N.D. Tex., Charged), one scheme.
- Civil settlements: Somerset Lifesciences Inc. (OPA Civil; pin = Washington, DC, company location not stated), Negril Incorporated (W.D. Va.), Garrett Mechanical Inc. + Hey Brother, LLC + Joseph Bruni + Daniel Tulchin (D. Del., one scheme, $295,204 counted once).
- Immigration documents: Peggy Jill Hendrick (S.D. W. Va., I-9, Pleaded guilty), Jingming Chen (N.D. Ohio, marriage fraud, Charged; a U.S. citizen, no nationality field).
- Skipped (private-victim fraud): Stewart, Amachukwu, Joshua Jackson, Graham, Curtis Jackson, Townes, Keating, Riddle, Joey Jackson, Hunnicutt, Dickson, Skubinski, Slawik, Redzepagic, Joseph Rodriguez. The Amachukwu/Utulu SDNY release is in `data/exclude.json` (the new body reading found its EIDL paragraph).
- ALL-CAPS names are kept as the USAO prints them (house precedent: MADISYN PETTAWAY).

Harvester fixes (scripts/harvest-gov.mjs, scripts/harvest-parse.mjs; tests: scripts/harvest-gaps.test.mjs, added to `npm test` and the workflow):
- Map pins for all 94 U.S. Attorney's offices. Before, a release from a district missing from DISTRICT_SEAT made no row at all (this alone dropped D. Kan., S.D. Ind., D. Haw., E.D. La., N.D. Fla., D. Me., W.D. Va., D. Del., S.D. W. Va., N.D. Ohio).
- Program scope: new KEEP terms (pandemic relief, ERC / sick-and-family-leave credits, tax shelter, theft of government money, False Claims Act, government/USPS overbilling, sham marriage, immigration document fraud, visa misuse). "wire / bank / mail fraud" alone no longer qualifies. Strike-force / Task Force boilerplate and "Social Security and Medicare taxes" are ignored; HHS-OIG "notice of exclusion" pages are skipped.
- DOJ API teaser with no name: the first 3,000 characters of the body are read. A teaser that names the defendant but not the program: body read for the program, names kept from the teaser.
- Names: every defendant in multi-defendant releases (DOL OIG roundups: "X was arrested", "co-conspirator, Y,"; "residents A, B, C and D"; USAO ALL-CAPS first mention confirmed by a later "Surname, 35," / "Surname is charged"; "Name, a/k/a"; ", Jr.,"). A place before "pleaded guilty" ("Hoboken, New Jersey") is not a person. Company names stop at a lowercase word.
- Seeds run first; the DOJ API pass skips seeded releases; optional seed `names`; non-Charged stages are written as "Stage: <stage>." Same person re-posted by another agency within 21 days is not added twice.
- Cross-post from Invasion Update: approved `voting` rows from a justice/dhs/ice/cbp.gov release that the Invasion harvester built (label = release sentence), once per person (any date), stage from the Invasion label. X posts and hand-summarized rows are not cross-posted. Rows with no pin (no lat/lon, no district in the sentence, no state) are skipped.
- HHS-OIG and IRS-CI were already list sources; their pages now pass through the same name / scope fixes. IRS-CI cases mostly appear as USAO releases (now pinned).
- A dry run on a copy of the feed added the 25 seeded rows and 5 more harvester rows within scope (Oct 15–16): Miguel Dario Bautista Jimenez (D.N.J., naturalization/passport), Ronnie Lorenzo Robinson Jr. (W.D.N.C., Medicaid; the release's company row was already listed), Manjit Bedi (W.D. Wash., SNAP), CVS Pharmacy Inc. (D. Haw., FCA/Medicare), Peter L. Roper (OPA, sold purported federal tax credits). No duplicates, ids unique, no schemeId spans two releases, no skip-list name.
- Existing rows were not re-filtered: about 50 older rows are private-victim cases that came in under the old "wire/bank/mail fraud" rule. They stay until Krennic decides (data/exclude.json).

## 2026-11-03 ~4:00 PM CST — latest-examples sweep
- 7 seeds added to data/seed-releases.json (Laufenberg, Burke, Colbert, Butts, Premier Medical Group, ILC Dover/Astrospace, SNG Dialysis Centers).
- data/stage-updates.json: Khalwinder Singh Bhengura → Convicted (NDTX Oct 28 jury verdict).
- Test: Akpom stays a voting row (Krennic: "Keep Akpom as voting.").
- Gaps (no rule change): parser misses PPP/Medicaid/FCA settlement releases; stage set once, never upgraded by later releases.

## 2026-11-04 daily missed-cases check
- Seeded Thakur Sukhdeo (usao-mdfl, EIDL plea); teaser runs through the "Economic Injury Disaster Loan (EIDL)" sentence because "COVID relief" alone does not match KEEP. Live in feed.
- Rule gap, NOT changed (needs Krennic's yes): usao-sdca "Former Police Officer Admits ... Pocketing Nearly $300,000 in Stolen Government Benefits" (Ivan Alonso Rodriguez, SSA + OPM benefits of a dead retiree, 18 U.S.C. 641) fails keepBlob, so a seed cannot add it. Fix: add "government benefits" / "stolen public money" / "social security administration" benefit-theft wording to KEEP.
- Parser duplicate, NOT changed: usao-ma Piron Lara SNAP/MassHealth release produced two rows, "Danis Piron Lara" and surname-only "Piron Lara". Fix: drop a parsed name that is a trailing subset of another name in the same release.

## 2026-11-26 evening site audit (Krennic: "Check sites for needed improvements or fixes"; standing OK Nov 24)
- Rule fix: `igWhen` (scripts/harvest-gov.mjs) dates OIG list pages from a full month date, then the URL (now also
  /2026/09/16/ SBA style), then an abbreviated lead date ("Oct. 20, 2026 —", IRS-CI). rewriteExisting fills only empty dates.
  4 rows got dates: Michelle Green, Trenikia Lashae Banks, Tenia A. Thompson (SBA), Lamont McCarthy (IRS-CI).
- Name cleanups (new data/name-fixes.json, by id, id unchanged): Supply, Co. -> Energy Steel & Supply, Co.; San Diego CPA
  Oladapo Olagbemi -> Oladapo Olagbemi; Housing Assistance Payments Housing Management Resources, Inc. -> Housing Management
  Resources, Inc.; Operation No Doze Launches -> Operation NO DOZE.
- Duplicate cleanups (data/exclude.json, person-scoped): Ahmed Maqbul Syed Nov 24 USAO-AZ roundup repeat; IRS-CI menu-word row
  "Nonprofits Help News Tax Pros Search Inc" (= Tarek Mohamad Kassem); "Taxation, Inc." (fragment of Olagbemi's business
  name); undated SBA "Operation NO DOZE" (same operation as the usao-or row).
- Dry run old vs new on the 912-row feed: only those 12 rows flip (4 removed, 8 changed). 908 rows. Tests 241/241
  (scripts/harvest-audit-1126.test.mjs).
- NOT fixed (needs a decision): 5 rows whose sourceUrl is a report-fraud page, not the release (Systemair MFG, 3CON,
  Energy Steel & Supply, Carten-Fujikin -> justice.gov/disaster-fraud/ncdf-disaster-complaint-form; Cyion Technologies ->
  oig.hhs.gov/fraud/report-fraud/). Hayward Tyler, Inc. (same PPP settlement) is not listed.
- Workflow Tests step still lists only the tests through 1106; npm test runs all.

## 2026-11-26 7:15 PM CT — tip-page source links (Krennic 6:59 PM CT: "fix the 5 Fraud Ledger source links ... add Hayward Tyler, Inc.")
- Root cause (parser bug): buildRow takes officialUrl(title + teaser) before item.link, and the teaser of a no-name DOJ API
  release is the body, whose PPP/COVID footer links the NCDF Web Complaint Form. officialUrl (scripts/harvest-parse.mjs) now
  skips tip pages (NOT_A_RELEASE: ncdf-disaster-complaint-form, report-fraud, hotline, tips, complaint-form) and takes the
  next official link, else the release's own URL. The 4 PPP rows also shared one schemeId because of it.
- Data: data/exclude.json drops rows sourced to the two tip pages; data/seed-releases.json re-lists the 5 releases from their
  own USAO pages (stage "Civil settlement (allegations only, no determination of liability)", names as printed):
  Systemair MFG, Inc. (usao-ks Oct 13), 3CON Corporation (usao-edmi Oct 22), Energy Steel & Supply, Co. + Hayward Tyler, Inc.
  (usao-edmi Oct 27, new row), Carten-Fujikin, Inc. (usao-de Oct 28), Cyion Technologies LLC (usao-ndca Nov 13; was labeled
  HHS OIG press, now DOJ press feed). Name-fixes entry for the old Energy Steel id removed (row replaced).
- Dry run: officialUrl old vs new on 908 feed rows, 196 seeds, 2,079 Invasion rows and 360 recent DOJ API releases: 0 flips.
  Full offline pipeline: only the 5 old rows removed and 6 rows added (5 corrected + Hayward Tyler); 0 other rows changed.
  909 rows. Tests 246/246 (scripts/harvest-audit-1126.test.mjs).

## 2026-12-18 daily missed-cases check
- Seeded 3 missed rows in data/seed-releases.json: Clyde Chavo + Theodore Jackson (usao-ndga Dec 17, $4M PPP COVID fraud, Sentenced, one schemeId) and Edickson Salazar Cortes (usao-sdca Dec 17, Mexican citizen, Pleaded guilty to 17-year identity theft fraud on U.S. Army veteran).
- Duplicate cleanup in data/exclude.json (person-scoped, standing OK 2026-11-24): excluded 'Harinder Singh Sanghera' (usao-ks Dec 17), which is an a.k.a. of kept row 'Harinder Singh' on the same release. Dry run: 3 added, 1 removed, 0 other flips. Tests 264/264.
- Flagged for Krennic decision (not excluded): Ignasio Luna-Nava (usao-cdca Dec 17, assault on ICE officer + theft of body-worn camera, no fraud).
