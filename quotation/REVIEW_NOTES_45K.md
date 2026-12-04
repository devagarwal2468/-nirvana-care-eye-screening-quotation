> **Update 4 Dec 2026 (after this review):** the client shared the Forus sample report, so the "sample not received" note and the related question were removed and the content was updated from the real report (digital PDF with text; PD field present but empty; AXIS printed as "0" when CYL is 0.00; handwritten registration number with the signature; DD/MM/YYYY date). Advance changed to ₹3,999 (₹3,999 + ₹20,000 + ₹21,001 = ₹45,000). Design changed to formal black-and-white (Times New Roman). Language simplified further. The sample itself is kept out of this repository because it contains a real patient's data.

# Review notes — QUOTATION_45K.md (₹45,000 fixed price, MVP Phase 1)

Reviewer: senior review pass, 4 December 2026. Sources: PRD v1.0 (`source/PRD_v1.txt`), `research/00`–`04`, `VERIFICATION.md`, earlier `QUOTATION.md`.
Render check: built with `quotation/build_pdf.py` (including the new Tattva letterhead) → exactly 3 A4 pages. Page 1 ends at about y=740, page 2 at about 749, page 3 at about 685 (usable area ends at about 814 of 842 pt). Exactly two `<!-- pagebreak -->` lines; first line `<!-- compact -->`.

## 1. Changes and why

### Header and price (page 1)
| # | Change | Why / evidence |
|---|---|---|
| 1 | "Prepared by" filled with Tattva Tech Solutions details; GSTIN left as "[to be filled]"; no email added | Brief (vendor details); no email or GSTIN invented |
| 2 | "Complete MVP Phase 1 (all Must have items)" changed to "all Must have features of PRD §12, **for the Forus Health report format**" and "(fixed)" added | Draft over-promised. PRD §2 and §16 say layouts differ by provider; research/01 §7 #2 says quote one layout. Scope lock protects the vendor |
| 3 | New sentence: price confirmed once we see the Forus sample; we flag before work starts if the layout differs significantly from PRD §3 | The Forus sample PDF named in PRD §18 has **never been received**. Only the PRD is in `source/`, and no Forus file exists anywhere on this machine. research/01 header and §6: "Forus layout not tested on the real file" |

### Modules table (page 1)
| # | Change | Why / evidence |
|---|---|---|
| 4 | Login: "encrypted passwords" changed to "stored hashed (never as plain text)"; "password reset" changed to "admin resets passwords"; "Email + password" changed to "Email/username and password" | Passwords are hashed, not encrypted, so the old wording was technically wrong. Self-service reset needs an email service and extra work, which this budget does not cover. FR-01 says "email/username" |
| 5 | Data reading: added patient ID, employee ID, age, gender, mobile and the **prescription-validity statement**; OCR explained in plain words | FR-03 field list; PRD §3 lists the validity statement in the source, and §3 says "preserve all available source information" |
| 6 | Safety checks: "impossible value (AXIS outside 1–180)" changed to "breaks a format rule (for example AXIS above 180)"; "Blank = Not recorded" changed to "blank or Not recorded"; "values kept exactly as printed" added | research/01 §1.3: 0 is equivalent to 180 and the Forus spec is 0–180, so "outside 1–180" would falsely flag 0. Validators only warn and never change values. PRD §8 allows "Not recorded **or a blank presentation**". FR-03 "preserve original notation" |
| 7 | Review screen: "edit any field" changed to "fields can be corrected"; "approval blocked until highlighted fields are resolved" added | FR-04 says "supported fields". FR-03 says "do not generate a final report automatically when critical fields are ambiguous" |
| 8 | Branded report: added remarks/follow-up "as recorded", "where supplied", source-provider credit, readable on phone and computer | FR-05 items 16–18; PRD §8 branding rule; NFR Compatibility ("PDF readable on mobile and desktop") |
| 9 | Employee records: "matched by employee ID, otherwise the admin chooses" | research/01 §7 #7 (no fuzzy auto-merge); PRD §14 #35 (no other patient's data) |
| 10 | Audit trail: added login and **view** events and "every report linked to its original upload"; explained in plain words | PRD §11 Auditability ("access events"); PRD §14 #36 (traceable) |
| 11 | Security: added "encrypted backups" and "one restore test before go-live" | PRD §11 Backup: "automated backups and **recovery testing**" |
| 12 | Testing: "UAT with 20 real reports" changed to "at least 20 real reports, digital and scanned"; "admin training" changed to "one admin training session" | PRD §15 DoD wording. Bounding training protects the vendor |
| 13 | A PRD-reference column was tried and then removed from the page 1 table: it wrapped badly ("FR-/01"). The traceability is in this file and on the questions page | Layout |

### Page 2
| # | Change | Why / evidence |
|---|---|---|
| 14 | Technology table replaced by one sentence naming the same stack "as suggested in PRD §9"; AI model named (Claude) | Saves space for the new terms. Owner asked for plain English. Stack is unchanged from the draft and research/01 |
| 15 | Delivery plan: week 6 "UAT with 20 real reports" changed to "UAT"; added "if inputs arrive late, the plan moves by the same number of days" | research/00 §6 and research/01 §7 #15: sample delivery is a week-1 client dependency |
| 16 | New **Acceptance** paragraph: UAT on 20+ reports against the PRD §14 tests, accepted when no critical mapping error remains (PRD §15). Field accuracy is *reported* against the 95% target, which PRD §4 itself calls "proposed product goals, not measured performance" | The draft was silent on how acceptance works. research/01 §7 #1: 95% is undefined, and 20 samples cannot prove 95% with confidence. This avoids an open-ended accuracy guarantee at a fixed price |
| 17 | Payment: split kept at 40/40/20 = ₹18,000 / ₹18,000 / ₹9,000 (sum checked = ₹45,000). Milestone 2 renamed "Reading demo". **Added:** invoices payable within 7 days; last payment due if UAT is delayed on Nirvana Care's side by more than 15 days | Vendor protection. The earlier quotation had a similar clause (go-live delay → payment after 30 days). **The 7-day and 15-day figures are new: owner to confirm** |
| 18 | Running costs corrected: hosting ₹5,000–9,000 changed to **₹6,000–9,000/month**; AI changed from "₹0.15–3 per report, ₹300–6,000/month" to **₹0.15 per digital report, ₹3–3.5 per scanned report, about ₹2,000–7,000/month at 2,000 reports**; total **about ₹8,000–16,000/month before GST** added; India-only AI option (+~10%) added; FX basis stated | research/01 §3.2: ₹6,000 single-AZ, ₹9,000 Multi-AZ (₹5,000 fits only Lightsail, which is not the recommended setup). AI at 2,000/month: ₹2,200 (Pipeline B) to ₹6,500 (Pipeline A), including 20% headroom. research/04: digital ≈ ₹0.15, scanned ≈ ₹3.2, India +10%. All-in ₹8,300–15,600 (research/01) and ₹8–16k (DECISIONS D5) |
| 19 | Warranty/support: all figures kept (30 days, ₹4,000/month, ₹750/h, ₹7,500 per layout). The new-layout fee is now limited to "printed, one-page partner layout similar to Forus". "Changes required by new laws or rules are change requests" added | research/02 §6.6: DPDP/MeitY changes mid-project should be change requests. The ₹7,500 limit protects the vendor (see concerns) |
| 20 | Exclusions: added **secure sharing links**, HR/EHS **logins**, **DPDP privacy features** (consent records, data-request tracker, automatic deletion by retention period), **two-factor login**, **uptime guarantee**, **DPDP compliance review**; "third-party security audit" renamed "outside security audit (VAPT)" | PRD §12: sharing and HR/EHS dashboard are Phase 2. PRD §11 privacy list includes expiring share links, consent and retention, which research/02 §7.1 puts at about 20–30 extra person-days. PRD §11 99.5% uptime is a "proposed target"; a single-server budget build cannot guarantee it. research/02 §7.4: legal work is the client's job |
| 21 | Client inputs: added the Forus sample report and **written confirmation of what Forus allows (name, logo, signature)** | PRD §18 next steps 38–39; PRD §8 attribution rule; research/02 §4.1 (partner permission is a client-owned item) |
| 22 | Ownership paragraph: added open-source licences; **data-processing agreement** before real data; data used only for this system and **never for AI training**; liability excludes indirect loss and clinical decisions; "not legal advice" | research/02 §1.2 and §6.1 (DPDP s.8(2) "valid contract"; no secondary use keeps the vendor a processor); §6.3 (exclude indirect loss); §6.4 (open-source carve-out); earlier QUOTATION.md liability wording |
| 23 | Sign-off: "For [Vendor company name]" changed to "For Tattva Tech Solutions" | Brief |

### Questions page (page 3)
| # | Change | Why / evidence |
|---|---|---|
| 24 | **Numbering bug fixed.** The draft wrote 1–26 across groups, but the converter starts every `1.` list again at 1, so the PDF showed "1, 2, 3…" under each heading. Replaced with one table: continuous numbers, group rows and a PRD-reference column | Checked in the rendered draft (page 3 image) |
| 25 | 27 questions in 5 groups (formats and volume → content → review and accuracy → privacy → delivery), most scope-critical first, plain English, each tied to a PRD section | Brief B |
| 26 | **New questions:** Q1 Forus sample not received + layout versions; Q9 "company" is on the template (§8) but not in the Forus source fields (§3); Q12 "Not recorded" vs blank (§8 leaves it to design); Q16 accuracy test with typed-out correct values **plus 10 reports held back** so the result is fair; Q17 employee-ID mismatch; Q19 data-fiduciary role explained in plain words; Q23 DPDP 13 May 2027 vs this phase | PRD gaps; research/01 §7 #1, #7, #8; research/02 §1.1 and §1.2 |
| 27 | **Removed draft questions:** IOP/near chart/"referral advice" (not in PRD; referral advice conflicts with the PRD §11 "no unverified recommendations" rule); logo request (an input, so moved to page 2); HRMS import (not in PRD MVP; excluded); "ISO 27001" (reworded to VAPT and security certificates); hosting-account and domain questions merged into Q27 | No filler; grounded only |

### Tone (applies to all pages)
- Plain English, as the owner asked mid-task. Terms are explained the first time: OCR, UAT, audit trail, HTTPS, NDA, data link (API), DPDP, VAPT, PD. No "maker-checker", "fiduciary" or "golden set" left in the client text.
- No exclamation marks, Indian number format, "Tattva Tech Solutions" used throughout.

## 2. Remaining concerns (owner decisions; figures NOT changed)

1. **₹45,000 does not match the effort.** research/00 §6 estimates 524–680 hours for this MVP. ₹45,000 is about ₹66–86 per hour. At the vendor's own change rate (₹750/h), ₹45,000 buys about 60 hours, roughly 9–11% of the estimate. research/03 puts small tier-2 agency projects of this type at ₹5–12 lakh, and the earlier quotation's Option A was ₹4,95,000. Unless large parts are reused or the price is a deliberate entry price, the vendor will lose money or cut quality. **The scope locks in the quotation are the vendor's main protection:**
   - Forus layout only;
   - one patient per PDF;
   - price confirmed after the sample is seen;
   - DPDP features, sharing, HR logins, SLA, 2FA and VAPT excluded;
   - accuracy reported, not guaranteed;
   - acceptance tied to PRD §14 and §15;
   - delays move dates, and the last payment is due 15 days after a client-side UAT delay;
   - 40% advance;
   - liability capped at the fees paid;
   - law changes and new layouts charged as change requests.
2. **6-week timeline** at this price: research/00 says 6 weeks needs about 3 people in parallel; a realistic range is 6–8 weeks. Kept at 6 weeks (PRD §13) with the "plan moves with late inputs" clause.
3. **₹7,500 per new partner layout** is far below research/03 (₹25,000–50,000 per format: mapping, rules, test set) and the earlier quotation (₹35,000). Kept, but limited to "printed, one-page layout similar to Forus".
4. **₹750 per hour** is below research/03's small tier-2 agency band (₹800–1,500/h; earlier quotation ₹1,500/h). Kept.
5. **₹4,000/month support** (about ₹1,000/h for 4 hours plus monitoring) is at the low end. Kept. The AMC "% of build" rules of thumb do not fit a build this small.
6. **DPDP timing.** Go-live is likely around Feb 2027, before the main DPDP duties start (about 13 May 2027, VERIFICATION.md). Without the excluded privacy features, Nirvana Care will need follow-up work within months. research/02 §0 #3 estimates about 20–30 extra person-days. Q23 asks the client to decide; quote it separately.
7. **Two-factor login for admins** is listed as an MVP must-have in research/02 §7.1 #3 (1–2 person-days). It is excluded here for budget, so consider offering it as a small add-on.
8. **New commercial terms added** (7-day payment, 15-day UAT-delay trigger, admin-only password reset). Owner to confirm or remove.
9. **Public repository.** README says this folder is pushed to a *public* GitHub repo. The quotation is marked "Confidential — prepared for Nirvana Care" and contains client-specific terms. Do not push this quotation, or make the repo private, unless the owner intends it to be public.
10. Some PRD figures are only "proposed": 60-second processing, 90% less formatting effort, 99.5% uptime. None is promised in the quotation. research/01 §1.2 says 60 seconds is realistic.

## 3. Could not verify (treat as estimates)

- The real **Forus report layout**: not received (PRD §18). Everything about it comes from the PRD §3 description.
- **GST 18% / SAC 998314** and **TDS under Income-tax Act 2025 s.393**: secondary sources only; CA to confirm (VERIFICATION.md). Note the ₹50,000 yearly TDS threshold (research/03): ₹45,000 alone may not attract TDS, which "as applicable" covers. GST applies only if Tattva Tech Solutions is GST-registered (GSTIN still blank).
- **AWS Mumbai hosting ₹6,000–9,000/month**: agent estimate built from verified unit prices; not re-checked by the lead.
- **India-only AI** through Amazon Bedrock: verified only for the Sonnet 5 India profile (research/01 §3.3). An India profile for a Haiku-class second-read model, and its price, are secondary sources only, so the India-only cost (+~10%) is indicative.
- **OpenAI prices** in research/04: agent claim, not re-checked (not used in the quotation).
- **AI token counts** per report: estimates; research/04 says measure them on real samples in week 1.
- **DPDP start date**: 13 or 14 May 2027 differs between sources; the quotation says "around 13 May 2027".
- **Who the data fiduciary is** (Nirvana Care, the employer, or both): a legal question for the client's lawyer (research/02 §8), asked as Q19.
