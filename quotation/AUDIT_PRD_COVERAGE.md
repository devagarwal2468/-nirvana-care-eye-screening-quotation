# Independent audit: PRD v1.0 (MVP Phase 1) vs QUOTATION_45K.md

Auditor: independent reviewer (did not write the quotation). Date: 4 Dec 2026.
Inputs: `source/PRD_v1.txt` (all 10 pages), `source/Forus_sample_eye_report.pdf` (text layer, embedded images, page render), `quotation/QUOTATION_45K.md`.
Out of scope (fixed by the owner): price, payment split, 4-week timeline, Forus-only scope, Phase 2/3 exclusions, plain English, 7 questions.
No patient or optometrist identifiers are reproduced here.

"Q-x" = quotation section x. "Row n" = row n of the Q-2 table.

---

## A. Coverage table

Status key: **C** Covered · **P** Partly · **M** Missing · **X** Contradicts · **E** Correctly excluded (Phase 2/3 or client responsibility)

### §1 Overview, §3 Reference analysis, §4 Objectives and metrics

| PRD item | Status | Where in quotation | What to add or change |
|---|---|---|---|
| §1 Nirvana Care branding | C | Row 6 "Your logo…" | — |
| §1 Easy for employees to read | C | Row 6, Q-4 week 1 "Report design" | — |
| §1 Downloadable PDF, "suitable for secure sharing" | P | Row 8 download | Say what "sharing" means in this version (see §6 step 8 below). |
| §1 Stored digitally | C | Row 9 | — |
| §1 Scalable to a wider dashboard | C | Row 9 companies, Row 11 data kept separate | — |
| §3 All listed source fields (patient 6 fields, date, R/L SPH/CYL/AXIS/ADD, VA, pin-hole, remarks, colour result + scores, optometrist name/signature, validity line) | P | Row 3 lists all of them except the signature | Add "optometrist signature image (kept as an image; shown only if allowed, Q4)". |
| §3 Rule: missing ≠ zero, blank ≠ normal | C | Row 4 "Empty stays empty or 'Not recorded' — never 0 or 'normal'" | — |
| §3 Keep source-provider attribution where required | C | Row 6 "Forus credit", Q4 | — |
| §4 Objectives: digitization, extraction, standardization, record management | C | Rows 3, 6, 9 | — |
| §4 Branding "while preserving required source attribution" | P | Row 6 "Forus credit" | See §8 branding rule row. |
| §4 "Download and securely share" | P | Row 8 | Same as §1 sharing. |
| §4 Metric: ≥95% field accuracy | P | Q-4 Acceptance: "reported against the 95% target" | Acceptable (PRD §4 says targets are "proposed goals, not measured performance"). Make clear 95% is measured and reported, while pass/fail is the critical checks. |
| §4 Metric: 100% human verification | C | Row 5 "approve only when all marks are cleared"; Row 7 | — |
| §4 Metric: under 60 s per report (excl. review) | **M** | Not mentioned anywhere | Add "Target: under 60 seconds per report, not counting the checking time". |
| §4 Metric: ≥90% less formatting effort | E (business outcome) | — | No change needed; the vendor cannot measure this. |
| §4 Metric: 100% PDF generation for approved records | P | Implied by Rows 6–8 | Add to the test list: "every approved record makes a PDF". |

### §5 Personas, §6 Workflow

| PRD item | Status | Where | What to add or change |
|---|---|---|---|
| §5 Nirvana Care Admin | C | Rows 1–9 | — |
| §5 Corporate HR/EHS manager | E | Q-8 "HR dashboard" (PRD §12 Phase 2); FR-01 defines only Admin + Reviewer roles | — |
| §5 Employee (receive/view/download) | E | Q-8 "employee login" | Correct to exclude, but "employee login" is **not** a PRD Phase 2/3 item. Fix the label (see B5). |
| §6 Steps 1–7 (login, upload, parse/OCR, map to schema, compare and correct, map to template, preview and approve) | C | Rows 1–7 | — |
| §6 Step 8 "generate downloadable PDF and **optionally** share securely" | P | Row 8 download only | State plainly: "Sharing links / email / WhatsApp not in this version". PRD §11 also lists "secure sharing links with expiry". |
| §6 Step 9 store original + approved against employee | C | Row 9 | — |

### §7 Functional requirements, bullet by bullet

| PRD item | Status | Where | What to add or change |
|---|---|---|---|
| FR-01 Email/username + password | C | Row 1 | — |
| FR-01 Admin and reviewer roles | C | Row 1 | — |
| FR-01 Secure logout, session expiry | C | Row 1 "Auto logout" | — |
| FR-02 PDF, digital and scanned | C | Rows 2, 3 | — |
| FR-02 Show filename, upload status, processing status | P | Row 2 statuses | Add "file name" (small). |
| FR-02 Replace/delete unapproved upload | C | Row 2 | — |
| FR-02 Duplicate detection | C | Row 2 "Warning for duplicate uploads" | — |
| FR-02 10 MB, configurable | C | Row 2 | — |
| FR-03 Patient fields (age integer, mobile string) | C | Row 3 | — |
| FR-03 Screening date | C | Row 3 | Date-format decision needed (see C). |
| FR-03 R/L SPH, CYL, AXIS, ADD; ADD nullable | C | Rows 3, 4 | — |
| FR-03 Visual acuity 2×2×2, notation as text | C | Row 3, Row 4 "copied exactly" | — |
| FR-03 Pin-hole R and L | C | Row 3 | Sample prints both in one cell; must be split (see C). |
| FR-03 Colour result + R/L score | C | Row 3 | — |
| FR-03 Remarks **and follow-up text** | P | Row 3 "remarks" | PRD JSON has a separate `follow_up`; the sample puts follow-up inside Remarks. Decide (see C). |
| FR-03 Optometrist name + signature reference (optional image) | P | Row 3 name only | Add signature image capture (conditional on Q4). |
| FR-03 Text first, OCR fallback | C | Row 3, Q-3 | — |
| FR-03 Labels + layout, R/L mapped separately | C | Rows 4, 12 | — |
| FR-03 Preserve units/notation/source values | C | Row 4 | — |
| FR-03 Blank → null, no inference | C | Row 4 | — |
| FR-03 Flag unreadable/missing/uncertain | C | Row 4 | — |
| FR-03 Keep original upload | C | Row 9 | — |
| FR-03 No auto final report when critical fields are ambiguous | C | Row 5 "approve only when all marks are cleared" | — |
| FR-04 Two-panel review screen | C | Row 5 | — |
| FR-04 Name and date must be reviewed | C | Row 5 | — |
| FR-04 R/L never swapped | C | Row 12 | — |
| FR-04 Missing/uncertain highlighted | C | Row 5 | — |
| FR-04 Edit before approval | C | Row 5 | — |
| FR-04 Reviewer identity + timestamp | C | Row 5 | — |
| FR-04 Final PDF needs approval | C | Rows 5, 7 | — |
| FR-05 (10) Logo and branding | C | Row 6 | — |
| FR-05 (11) Title "Digital Eye Screening Report" | C | Row 6 | — |
| FR-05 (12) Employee info and screening details | P | Row 6 "employee details" | §8 lists **company**, which is not on the Forus report and not in Row 6. Add it. |
| FR-05 (13) R/L eye tables | C | Row 6 | PD is not listed (see §14 test 29). |
| FR-05 (14) VA and pin-hole | C | Row 6 | — |
| FR-05 (15) Colour results and scores | C | Row 6 | — |
| FR-05 (16) Optometrist details and verification, where supplied | P | Row 6 name only | Signature depends on Q4. Say so. |
| FR-05 (17) Remarks and source-recorded follow-up | C | Row 6 | — |
| FR-05 (18) Disclaimer, source attribution, **report-generation date** | P | Row 6 "disclaimer, date" | "date" is unclear. Write "screening date and report-made date". |
| FR-06 Preview full PDF | C | Row 7 | — |
| FR-06 Verify details and values, check branding/layout | C | Row 7 | — |
| FR-06 Back to editing | C | Row 7 | — |
| FR-06 Approve final | C | Row 7 | — |
| FR-07 Download approved report | C | Row 8 | — |
| FR-07 File name pattern | C | Row 8 | Fix a date format in the file name (see C). |
| FR-07 Email, WhatsApp (later/optional) | E | Q-8 | — |
| FR-07 Print-ready | C | Row 6 | — |
| FR-07 Only authorized users | C | Row 8 | — |
| FR-08 Store approved report against employee profile | C | Row 9 | — |
| FR-08 Capture employee + **company** IDs, date, status | P | Row 9 | The Forus report has no company field. Say how company is set: "Admin picks the company when uploading". |
| FR-08 Store original + generated PDF | C | Row 9 | — |
| FR-08 **Version** and approval history | P | Row 10 logs edits/approvals | No versioning. Add: "If an approved report is corrected, a new version is made and the old one is kept." |
| FR-08 Retrieve historical records | C | Row 9 | — |

### §8 Template and branding rule, §9 Recommendation

| PRD item | Status | Where | What to add or change |
|---|---|---|---|
| §8 Fields: header, title, name, emp ID, age, gender, **company**, screening date, R/L SPH/CYL/AXIS/ADD, VA, pin-hole, colour + scores, remarks + follow-up, optometrist details/signature if available, disclaimer | P | Row 6 | Missing: company. Unclear: whether mobile/PID are printed (§8 does not list them). |
| §8 "Not recorded" or blank per approved design | C | Row 4 | — |
| §8 Do not fabricate signature, diagnosis, **prescription or clinical recommendation** | P | Row 4 "No diagnosis, no made-up signature" | Add "no made-up prescription or advice". |
| §8 Branding rule: do not imply Nirvana Care did the test or issued a prescription | P | Row 6 "Forus credit" | Add one line on what the report says, e.g. "Screening done by Forus Health. This digital report was prepared by Nirvana Care." This also governs the validity line (see C). |
| §9 Plain text extraction first; AI only where needed, no expensive AI pipeline for every document | P | Q-3 "OCR and AI (Claude) for scans" | Q-6 charges ₹0.15 per digital PDF, so some AI call runs on every digital report too (Row 4 "read two ways"). That is cheap and does not break §9, but say it: "Digital PDFs: text is read directly; a low-cost AI check compares the values." |

### §11 NFRs, privacy, clinical integrity

| PRD item | Status | Where | What to add or change |
|---|---|---|---|
| Security: encryption at rest and in transit | C | Row 11 | — |
| Privacy: authorized personnel only | C | Rows 1, 8 | — |
| Performance: under 60 s | **M** | — | Same as §4 metric. |
| Scalability: multiple corporate clients | C | Rows 9, 11 | — |
| Availability: 99.5% (proposed, Medium) | E (as a guarantee) | Q-8 "uptime guarantee" | Acceptable on a client-owned single server. Optional: "set up to aim for 99.5%, not guaranteed". |
| Auditability: upload, edit, approval, access | C | Row 10 | — |
| Data integrity | C | Rows 4, 9 | — |
| Compatibility: mobile + desktop | C | Row 6 | — |
| Backup + recovery testing | C | Row 11 | — |
| RBAC + company-level isolation | C | Rows 1, 11 | Depends on company being set per report (FR-08 row). |
| Consent and authorization | E (client) | Q-8 "consent records" | Add one line in Q-9/Q-10: Nirvana Care gets employee consent. |
| Secure storage, encryption | C | Row 11 | — |
| Secure sharing links with expiry | M (unstated) | — | List it under "Not included", or include it. Silence invites a dispute. |
| Audit logs for access and changes | C | Row 10 | — |
| Defined retention and deletion policies | P | Q-8 "auto-delete" excluded | State that Nirvana Care sets the retention policy. |
| DPDP compliance review | E (client) | Q-8 "legal documents", "security audit" | State that this review is Nirvana Care's job. |
| Clinical integrity: no diagnosis, no altering results, no unverified recommendations | C | Row 4 | — |

### §12 Must-haves

| Must-have | Status | Where |
|---|---|---|
| Admin login | C | Row 1 |
| Single PDF upload | C | Row 2 |
| PDF text extraction | C | Row 3, Q-3 |
| OCR fallback | C | Row 3 |
| Structured data mapping | C | Row 3 (JSON contract not named; see §18 step 41) |
| Editable validation screen | C | Row 5 |
| Nirvana Care PDF template | C | Row 6 |
| PDF preview and download | C | Rows 7, 8 |
| Approval and audit trail | C | Rows 5, 10 |
| Employee record storage | C | Row 9 |
| Bulk, WhatsApp/email, HR dashboard, analytics, full-body | E | Q-8 |

### §14 User stories and critical tests

| PRD item | Status | Where | What to add or change |
|---|---|---|---|
| US-01 to US-04, US-06 to US-08 | C | Rows 2–10 | — |
| US-05 "approved branding and all available relevant fields" | P | Row 6 | Company, PD, and a decision on the validity line. |
| Tests 27–36 (10 tests) | C | Row 12 "Tests for all 10 critical checks" | Count is correct (27–36). |
| Test 29 "Blank ADD **and PD** stay blank/not recorded" | P | PD is read (Row 3) but is not in the report contents (Row 6) | Add PD to Row 6, shown as "Not recorded" when blank. |
| Test 35 no other patient's data | C | Row 12; also Q3 | — |
| Test 36 traceable to original | C | Row 10 | — |

### §15 Definition of Done

| DoD item | Status | Where | What to add or change |
|---|---|---|---|
| Secure login; upload; extract + flag; correct; values preserved; branded PDF; stored securely; approval + audit | C | Rows 1–11 | — |
| UAT on ≥20 reports **"including scanned and digital PDFs"** | **P** | Row 12, Q-4 Acceptance, Q7: "20+ real (Forus) reports" | Scanned copies are never mentioned, and the quotation says the sample is digital. Write "20+ real reports, some of them scanned copies" in Row 12, Acceptance and Q7. |
| No critical patient-data mapping errors remain | P | Q-4 "no serious data error is left" | Use the PRD wording: "no critical patient-data mapping error (checks 27–36) is left". |

### §18 Next steps

| Step | Status | Where | What to add or change |
|---|---|---|---|
| 37 PRD is the requirements document | C | Subject line | — |
| 38 Forus PDF as sample input | C | Q-1 note, Q-9 | — |
| 39 Logo **and brand guidelines** | P | Q-9 "logo and colours" | "logo, colours and fonts/brand guide (if any)". |
| 40 **Nirvana Care approves the PDF report design** | **M** | Q-4 week 1 "You will see: Report design" only | Add a sign-off step: "You approve the report design by the end of week 1. Later design changes are extra work." This matters a lot for a fixed price. |
| 41 Adopt the JSON schema, refine with engineering | P | Q-4 week 1 "plan fields" | Optional: "We use the PRD's data format (section 10), adding PD, company and the validity line." |

---

## B. Contradictions and risky promises

1. **Internal contradiction on the 20 reports.** The Q-4 note says "The month starts after the advance and 20 sample reports". Q-9 and Q7 say the reports come "in week 1". Pick one. The note's version protects the timeline better.
2. **"Server in India (AWS Mumbai)" (Row 11) reads as "all data stays in India".** It does not: AI reading (Claude) may run outside India until Q5 is answered, and per Q-6 the AI check runs on every report, digital ones included. Add: "Where the AI reading runs depends on your answer to Q5." Q-3 also names Claude before Q5 is answered. Keep that, but tie it to Q5.
3. **Per-report cost of digital PDFs vs PRD §9.** ₹0.15 per digital PDF means an AI call on each one. That is not "expensive" and does not break §9, but nothing in the quotation says so. One line fixes it (see §9 row).
4. **Row 4 "Each eye value is read two ways and compared".** This promises a method, not a result. It is backed by the team's own research notes, but if it stays, it must be delivered exactly as written, on digital PDFs too. Lower-risk wording: "Values are checked a second way; any difference is marked for the checker."
5. **Q-8 puts items under "PRD Phase 2 and 3" that the PRD does not list there:** "many employees in one PDF" and "employee login". PRD §12 lists only bulk upload, WhatsApp/email, HR/EHS dashboard, trend analytics and full-body reports (and §17 adds lab reports). Split the list into "PRD Phase 2/3 items" and "Also not included".
6. **Row 3 "Reads every value on the Forus report".** Slight overclaim. The signature and a handwritten note above it are an image, and the system does not read them as text. Say "every printed value".
7. **Acceptance "no serious data error".** "Serious" is undefined. Tie it to PRD §15 and tests 27–36.
8. **Test leakage risk (rigour, not a PRD rule).** The same 20 reports are used to build the parser (week 1) and for acceptance (week 4). The accuracy figure reported against 95% will then be optimistic. Ask that acceptance includes reports the team has not seen.
9. **Q6 vs Q-6/Q-9.** Q-6 already states "Cloud account in Nirvana Care's name", and Q-9 asks for it. Q6 then asks *whether* it will be. That is redundant and slightly inconsistent.
10. **Unverified figure.** "AI reading inside India costs about 10% more" comes from a partly secondary source in `research/01_technical_and_running_costs.md` (that note itself says "confirm on the AWS pricing page"). It is fine as "about", but confirm it before sending.
11. Extras beyond the PRD (account lock after wrong tries, admin password reset, AWS Mumbai named, daily backup) are low risk and reasonable. No Phase 2/3 scope creep was found.

---

## C. Check against the real sample report

**Fields on the sample, and whether the quotation captures them (Row 3 / Row 6):**

| Sample field | Read (Row 3) | Printed on output (Row 6) |
|---|---|---|
| Provider name, address, logo (header) | n/a (fixed for format) | "Forus credit" ✓ |
| Name, PID, Age, Emp Id, Date, Gender, Mobile | ✓ all 7 | "employee details": unclear which ones. §8 lists name, emp ID, age, gender, company, date (no PID or mobile) |
| R/L SPH, CYL, AXIS, ADD | ✓ | ✓ "eye tables" |
| PD (label + unit, value blank) | ✓ | ✗ not listed (test 29) |
| Visual acuity, distance + near × uncorrected + corrected × R/L | ✓ | ✓ |
| Pin-hole (one merged cell with both eyes) | ✓ | ✓ |
| Remarks (contains the follow-up advice) | ✓ | ✓ |
| Colour vision overall result; R and L scores | ✓ | ✓ |
| Optometrist typed name + label | ✓ | ✓ |
| Signature **image**, with a handwritten note above it that looks like a registration number | ✗ | Depends on Q4 |
| Footer prescription-validity statement | ✓ | ✗ not stated (decision needed) |
| Company / camp / location | not on report | §8 needs company → admin must enter it |

**Quirks that need a design decision (the team can decide these in the week-1 design; none needs a new client question):**
1. **Date is dd/mm/yyyy with day and month both ≤ 12** in the sample, so it can be read two ways. Assume Indian DD/MM. Print it unambiguously (e.g. "1 Apr 2026") and use YYYY-MM-DD in the file name. The checker confirms it (FR-04).
2. **PD shows the unit "mm" with no value.** The parser must not treat "mm" as a value. Show "Not recorded".
3. **ADD cells are empty** for both eyes → null / "Not recorded" (test 29).
4. **AXIS printed as "0" while CYL is 0.00.** Keep "0" as printed. The "wrong-looking value" rules must not flag this or blank it.
5. **Number format "0.00", with no +/− signs in the sample.** Store the printed text as well as the number. Sign handling (+/−) cannot be tested on this sample, so the 20 reports should include non-zero powers.
6. **Pin-hole is one string covering both eyes.** Split it into R and L (FR-03, PRD JSON) and keep the raw text.
7. **Follow-up advice sits inside Remarks.** Keep Remarks word for word. Fill `follow_up` only with an exact copied part, or leave it empty. Do not let AI rephrase or split it loosely (§11 clinical integrity).
8. **Colour result has a trailing full stop.** Test 32 says "preserved exactly", so decide whether punctuation counts.
9. **The signature is an image with a handwritten note.** It cannot be read reliably. Show it only as an image, and only if Q4 allows. Otherwise print the typed name with "as recorded by Forus Health".
10. **The file is a macOS re-save ("Quartz PDFContext, AppendMode"), and the signature seems to have been added afterwards.** Real reports straight from Forus may differ (for example, no signature, or a different text layer). Ask for files exactly as received from Forus (fold this into Q1/Q7).
11. **Mobile and PID are on the source but not in the PRD §8 output list.** Default: store them, don't print them (data minimisation), unless Nirvana Care asks.
12. **Validity line ("spectacle prescription is valid…").** Printing it under Nirvana Care branding could imply that Nirvana Care issued a prescription (§8 branding rule). Either print it inside a clearly marked "As recorded by Forus Health" block or leave it off. Settle this at design sign-off.

---

## D. Questions audit

| Q | Genuine? | Truly blocking? | Wording | Recommendation |
|---|---|---|---|---|
| 1 Same layout for every camp/machine? | Yes | Yes. The parser is built on the layout (PRD §16 "Different PDF layouts") | Clear | Keep. Add: "Please send files exactly as received from Forus (not re-saved), from 2–3 different camps." |
| 2 Any partner other than Forus? | Yes (PRD §1/§2/§16 hint at many providers) | **No.** Scope is already fixed in Q-1 and Q-8, and new formats are priced in Q-7, so the answer does not change the build | Clear | Keep only as a scope confirmation ("Please confirm only Forus reports come in this version"), or merge into Q1. |
| 3 More than one employee per PDF? | Yes | Yes. Changes parsing, and relates to test 35 | Clear | Keep. |
| 4 Signature, registration no., Forus name/logo? Written permission? | Yes. The sample does carry a signature image with a handwritten registration-like note | Yes, for design sign-off (§8, §18 step 40) | Two questions in one. The permission part repeats Q-9 | Keep the first sentence. Add "If not allowed, we print the typed name only." Drop "Do you have Forus's written permission?" because Q-9 already asks for it. |
| 5 All data incl. AI inside India? | Yes | Yes. Decides AI vendor/route and cost (Q-6) and the privacy position (§11) | Clear | Keep. Add "(the AI check runs on every report, not only scans)". |
| 6 AWS account in your name? Sub-domain? | Yes | **No** for starting; needed only by week 4. Partly redundant with Q-6 ("Cloud account in Nirvana Care's name") and Q-9 | Two questions | Move to Q-9, or keep as "Please confirm". It is not a blocking question. |
| 7 20 real reports in week 1, with correct values typed out? | Yes | Yes (§15 UAT, §18 step 38) | Has gaps | (a) Add **"including some scanned copies"**: §15 requires scanned + digital, and nothing else in the quotation asks for scans. (b) Fix the "week 1" vs Q-4 note conflict. (c) Typed-out values matter only for scans: for digital PDFs the text layer is the true value, so limit the request. (d) Real data only after the NDA/DPA (Q-10). |

**Missing blocking questions:** none need to be added. The one real blocking gap is that **scanned samples are never requested**: without them OCR fallback (a §12 Must-have) cannot be built against real data, and DoD §15 cannot be met. This is solved by amending Q7, not by a new question.
Considered and rejected as questions, because the team can decide them by default and should simply write them into the quotation:
- **Company:** the Forus report has no company, but §8, §10 and §11 need one. Default: admin picks the company at upload.
- **Employee matching for history (US-07):** default is company + Employee ID, and the checker confirms or creates the employee.
- **Who acts as reviewer:** this is the client's responsibility.

---

## E. Verdict and prioritized edits

**Verdict:** The quotation covers all ten §12 Must-haves and FR-01 to FR-08 in substance, and it does not pull in any Phase 2/3 scope. It is not yet fully correct: one DoD item (scanned reports in UAT) is unaddressed, one PRD hand-off step (client design approval) is missing, one PRD metric/NFR (60 s) is missing, two template fields (company, PD) are missing, the §8 branding rule is only half stated, and there is one internal contradiction (when the 20 reports arrive). All of these are fixable with short text edits. None changes price or timeline.

**Edits, most important first (max 12):**
1. **Scanned reports (PRD §15):** in Row 12, Q-4 Acceptance and Q7, say "20+ real reports, including some scanned copies". In Q7, ask for typed-out values only for the scanned ones.
2. **Fix the contradiction** between the Q-4 note ("month starts after … 20 sample reports") and Q-9/Q7 ("in week 1"). Use one rule everywhere.
3. **Add client design sign-off (PRD §18 step 40):** "You approve the report design by end of week 1; later design changes are extra work."
4. **Row 6 report contents (PRD §8, FR-05, test 29):** add company and PD ("Not recorded" if blank). Change "date" to "screening date and report-made date". State that mobile and PID are stored but not printed unless you ask.
5. **Company source (PRD §8, §10, FR-08, §11 isolation):** add "Admin picks the company when uploading (the Forus report has no company name). Employee is matched by company + Employee ID, and the checker confirms."
6. **Branding rule (PRD §8):** add one line: "The report says the screening was done by Forus Health and Nirvana Care prepared the digital report. No made-up prescription, diagnosis or advice." Decide where the validity line goes, inside a "As recorded by Forus Health" block or left off.
7. **Data location honesty (Row 11, Q-3, Q-6, Q5):** add "Where the AI reading runs depends on your answer to Q5." Explain that digital PDFs are read directly from the text and a low-cost AI check compares values on every report (this matches PRD §9).
8. **Performance target (PRD §4, §11):** add "Target: under 60 seconds per report, not counting checking time."
9. **FR-03 / FR-08 gaps:** Row 3 should read "every printed value", plus "signature image kept (shown only if allowed, Q4)". In Row 9/10, add "If an approved report is corrected, a new version is made and old versions are kept."
10. **Acceptance wording (PRD §15):** replace "no serious data error" with "no critical patient-data mapping error (PRD checks 27–36)". Ask that acceptance includes reports not used during building.
11. **Q-8 exclusions:** separate the real PRD Phase 2/3 items from other exclusions ("employee login" and "many employees in one PDF" are not PRD phase items). Add "secure sharing links" explicitly (PRD §6 step 8, §11). Add that consent, the retention policy and the DPDP review are Nirvana Care's responsibility.
12. **Question tidy-up:** Q4: drop the permission sub-question, which Q-9 already covers, and add "if not allowed, typed name only". Q6: move to Q-9 because it does not block the start. Q2: turn into "please confirm". Q1: ask for files exactly as received from Forus, from 2–3 camps. Q5: note that the AI check runs on every report.
