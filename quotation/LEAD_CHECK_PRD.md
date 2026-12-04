# Lead's own PRD-vs-quotation check (4 Dec 2026, before reading the independent audit)

Checked every MVP Phase 1 requirement of the PRD (v1.0) against `QUOTATION_45K.md` and the Forus sample report.

## Covered correctly
FR-01 login/roles/session expiry · FR-02 digital + scanned PDF, status, replace/delete before approval, duplicates, 10 MB · FR-03 all field groups, text first + OCR fallback, R/L separate, exact values, blanks stay blank, flag uncertain, keep original, no final report while critical fields are doubtful · FR-04 two-panel screen, name + date confirmed, no R/L swap, highlights, edits, reviewer + time, approval needed · FR-05 every template element (logo, title, employee info, eye tables, acuity, pin-hole, colour vision, optometrist, remarks, disclaimer, attribution, date) · FR-06 preview · FR-07 download, file name, print-ready, access control (email/WhatsApp correctly Phase 2) · FR-08 store against employee, original + generated, history · §8 no fabricated signature/diagnosis, Forus credit · §11 encryption, company separation, audit, backup + restore test, India hosting · §12 all 11 must-haves · §14 all 10 critical tests · §18 logo/brand + design approval.

## Gaps found (to fix)
1. **§4 / §11 performance target "under 60 seconds per standard report" is not stated.** Add to the Reading row.
2. **§9 recommendation: "do not route every document through an expensive AI pipeline when deterministic extraction is sufficient."** The quotation implies an AI second read on every report. Fix: digital PDFs are read twice by two different non-AI text readers (no per-report AI cost); AI only for scanned copies. Update running cost (digital ≈ ₹0).
3. **§8 template needs "company", but the Forus report has no company field** (question removed in the cut to 7). State the design: admin selects the company at upload.
4. **FR-08 "Maintain version and approval history"** — "versions" dropped during simplification. Add back.
5. **FR-02 "Display uploaded filename"** — add "file name" to the upload row (minor).
6. **FR-01 "Secure logout"** — say "logout" explicitly (minor).
7. **§15 DoD: UAT on ≥20 reports "including scanned and digital PDFs"** — the quotation and Q7 say "20 real reports" only. Add "digital and scanned".
8. **FR-03 optometrist "signature reference" (text + optional image reference)** — store a reference to the signature area of the original; display depends on Q4. Mention briefly.

## Questions (7) — my view
All 7 are grounded: Q1 layout (template reading, §16 risk), Q2 other partners (§2, §16), Q3 multi-employee PDFs (single upload in MVP, bulk is Phase 2), Q4 signature/registration no./Forus logo (§8 branding rule; sample shows handwritten registration number), Q5 data in India (decides AI/OCR vendor; §11 DPDP), Q6 cloud account + sub-domain (needed to go live; §9 "approved cloud infrastructure"), Q7 reports with correct values (§15 UAT, §4 accuracy). Q7 should say "digital and scanned".

## Merged with the independent audit (AUDIT_PRD_COVERAGE.md) — what was changed
Applied: scanned copies in UAT/row 12/acceptance/question 5 (PRD §15) · one rule for when the 20 reports arrive ("before we start") · client approves report design in week 1, later changes are extra work (§18) · report contents: company, PD, screening date, "As recorded by Forus Health" block for remarks/optometrist/prescription-validity line, line that Forus did the screening and Nirvana Care made the digital report, PID/mobile saved not printed (§8, FR-05) · admin selects company at upload; employee matched by company + employee ID (§8, §10, FR-08) · 60-second target (§4, §11) · signature area kept as image (FR-03) · new version on correction, old kept (FR-08) · logout (FR-01) · file name shown (FR-02) · acceptance = no critical patient-data error (§15); accuracy measured on reports not used while building · exclusions split into PRD Phase 2/3 vs other, secure sharing links named, consent/retention/legal stay with Nirvana Care · questions: Q2+Q3 merged into one "please confirm", cloud/sub-domain moved to section 9, signature question gives the fallback, data-in-India question limited to scanned copies, request for 2–3 more original files.
Not applied (decision): the audit suggested keeping a low-cost AI check on every digital PDF. PRD §9 says not to route every document through AI when deterministic extraction is enough, so digital PDFs are read without AI (two independent non-AI reads) and AI is used only for scanned copies; running cost for digital reports is therefore ₹0.
Kept as internal design decisions for week 1 (not client questions): DD/MM date shown unambiguously, PD "mm" with no value → "Not recorded", AXIS "0" kept as printed, single pin-hole cell split into right/left, follow-up advice stays inside remarks, colour result text kept exactly.
Price ₹45,000 and payments ₹3,999 / ₹20,000 / ₹21,001 unchanged (owner).

> **Later (D17):** owner lowered the price to ₹40,000 (₹3,999 / ₹18,000 / ₹18,001); the quotation file is now `QUOTATION_40K.md`. Scope findings above are unchanged.
