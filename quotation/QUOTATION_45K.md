<!-- compact -->
# Quotation — Nirvana Care Digital Eye Screening Report System (MVP Phase 1)

| | |
|---|---|
| **Quotation no.** | NC-Q-2026-002 |
| **Date / valid until** | 4 December 2026 / 3 January 2027 (30 days) |
| **Prepared for** | Nirvana Care — Product & Engineering Team |
| **Prepared by** | Tattva Tech Solutions · Tansen Nagar, Gwalior, Madhya Pradesh · +91 91311 95754 · tattvatechsolutions.in · GSTIN: [to be filled] |
| **Reference** | Nirvana Care PRD "Digital Eye Screening Report Generation System", v1.0, 3 December 2026 |

## Price

| Item | Amount |
|---|---|
| **MVP Phase 1: all "Must have" features of PRD §12, for the Forus Health report format — designed, built, tested, deployed and handed over** | **₹45,000 (fixed)** |
| GST | 18% extra, if applicable |
| Running costs (cloud hosting, OCR/AI) | Paid by Nirvana Care at actual cost (see page 2) |

We have not yet received the Forus Health sample report named in PRD §18. The price is confirmed once we see it; if its layout differs significantly from the description in PRD §3, we will tell you before work starts.

## What we will build and deliver

A secure web application: a Nirvana Care admin uploads a partner's eye-screening PDF, the system reads the data, a person checks and approves it, and the system creates a Nirvana Care-branded PDF report stored against the employee.

| # | Module | What it does |
|---|---|---|
| 1 | **Login and roles** | Email/username and password login; passwords stored hashed (never as plain text); account locks after repeated wrong passwords; roles Admin and Reviewer; automatic logout; admin resets passwords |
| 2 | **PDF upload** | Digital and scanned PDFs up to 10 MB (limit can be changed); status shown (Uploaded, Processing, Needs review, Approved); replace or delete before approval; warning for likely duplicates (same file, or same patient and date) |
| 3 | **Data reading** | Reads the text of digital PDFs directly; scanned pages are read by OCR (reading text from a scanned image) and an AI model. Captures name, patient ID, employee ID, age, gender, mobile, screening date, right- and left-eye SPH/CYL/AXIS/ADD, visual acuity (distance and near, corrected and uncorrected), pin-hole, colour vision result and scores, remarks, follow-up, optometrist name and the prescription-validity statement |
| 4 | **Safety checks** | Each eye value is read twice by independent methods; if the reads differ, or a value breaks a format rule (for example AXIS above 180), the field is highlighted. Values are kept exactly as printed; blanks stay blank or "Not recorded", never 0 or "normal". The system does not diagnose, change results or create signatures |
| 5 | **Review screen** | Original PDF on the left, extracted fields on the right; missing and doubtful fields highlighted; fields can be corrected; patient name and date must be confirmed; approval is blocked until highlighted fields are resolved; reviewer name and time recorded |
| 6 | **Branded report** | Nirvana Care logo and colours, title "Digital Eye Screening Report", employee and screening details, right/left eye tables, visual acuity, pin-hole, colour vision, remarks and follow-up as recorded, optometrist details where supplied, source-provider credit, disclaimer, report date; A4, print-ready, readable on phone and computer |
| 7 | **Preview and approve** | Shows the exact final PDF; go back to edit, or approve |
| 8 | **Download** | Approved PDF named `EmployeeName_EmployeeID_EyeReport_Date.pdf`; only logged-in, authorised users can open or download it |
| 9 | **Employee records** | Employee and company lists, search, screening history per employee, original and final PDF stored together; reports matched by employee ID, otherwise the admin chooses the employee |
| 10 | **Audit trail** | A record of who did what and when: login, upload, edit (old and new value), approval, view and download; approved reports kept as versions; every report linked to its original upload |
| 11 | **Security** | Secure connection (HTTPS); encrypted database, files and backups; each corporate client's data kept separate; daily automatic backups, with one restore test before go-live; hosting in India (AWS Mumbai) |
| 12 | **Testing and handover** | Automated tests for the 10 critical checks in PRD §14 (no right/left swap, no SPH/CYL/AXIS swap, no other patient's data, and so on); user acceptance testing (UAT) with at least 20 real reports, digital and scanned; deployment; one admin training session; source code and user guide |

<!-- pagebreak -->

## How it works

**Upload** → **Read** (PDF text with a Forus Health template; OCR and AI for scanned pages) → **Check** (two reads compared, format rules) → **Human review and approval** → **Branded PDF** → **Stored in the employee record, with audit trail**. Built with the stack suggested in PRD §9: Next.js (React), Python FastAPI, PostgreSQL, PyMuPDF, an OCR service, an AI vision model (Claude) with a fixed output format, and WeasyPrint.

## Delivery plan — 6 weeks from advance payment and receipt of sample reports

| Week | Work | You see |
|---|---|---|
| 1 | Field-mapping sheet from your samples, screen designs, report design | Report design for approval |
| 2 | Login, roles, upload, storage, PDF reading | Upload demo |
| 3 | Forus template, OCR/AI for scans, safety checks | Reading demo on your reports |
| 4 | Review screen, branded PDF, preview, download | Full flow working |
| 5 | Employee records, history, audit trail, security, testing | Test results |
| 6 | UAT, fixes, go-live, training, handover | Live system |

If inputs from Nirvana Care (samples, brand files, answers, UAT reviewers) arrive late, the plan moves by the same number of days.

**Acceptance:** UAT on at least 20 representative reports (digital and scanned) against the PRD §14 critical tests; accepted when no critical data-mapping error remains (PRD §15). We will report field accuracy on these reports against the 95% target, which PRD §4 describes as a proposed goal, not measured performance. Unreadable scans go to full manual review.

## Payment terms

| Milestone | % | Amount |
|---|---|---|
| Advance, on order | 40% | ₹18,000 |
| Reading demo on your reports (week 3) | 40% | ₹18,000 |
| UAT sign-off and go-live | 20% | ₹9,000 |

Invoices are payable within 7 days. If UAT is delayed on Nirvana Care's side by more than 15 days, the last payment becomes due. GST extra if applicable; TDS as applicable, on the amount before GST.

## Running costs (paid by Nirvana Care at actual cost, before GST)

Cloud hosting in India, AWS Mumbai (server, database, encrypted storage, backups): **about ₹6,000–9,000 per month**. OCR/AI reading: **about ₹0.15 per digital report and ₹3–3.5 per scanned report**, about ₹2,000–7,000 per month at 2,000 reports. Total **about ₹8,000–16,000 per month** at up to 2,000 reports. Keeping AI processing inside India (Claude through Amazon Bedrock, India region) adds about 10% to the AI cost. Estimates from public price lists (December 2026, ₹93 per US$). The cloud account should be in Nirvana Care's name; we set it up.

## Warranty and support

- **30 days of free bug fixing** after go-live, for anything that does not work as described in this quotation.
- **Optional support after that:** ₹4,000 per month (monitoring, security updates, backup checks, up to 4 hours of small fixes).
- **Extra work and change requests:** ₹750 per hour, estimated and approved in writing first. Each additional printed, one-page partner layout similar to Forus: ₹7,500. Changes required by new laws or rules are also change requests.

## Not included in ₹45,000

PRD Phase 2/3 items: bulk upload, PDFs with more than one patient, WhatsApp/email sharing and secure sharing links, HR/EHS dashboard and logins, employee self-login, analytics, full-body and lab reports. Also: report layouts other than Forus Health; handwritten reports or photo (JPG) uploads; languages other than English; mobile app; privacy features for India's data protection law (DPDP) such as consent records, a data-request tracker and automatic deletion after a retention period (can be quoted separately); two-factor login; uptime guarantee; outside security audit (VAPT); ABDM/ABHA or HRMS integration; legal work (privacy notice, consent text, DPDP compliance review).

## What we need from Nirvana Care

The Forus Health sample report and at least 20 real Forus reports, digital and scanned, in week 1 · logo, colours and brand guidelines · approved disclaimer and source-credit text · written confirmation of what Forus allows on the report (name, logo, signature) · one contact person who replies within 1 working day · reviewers for UAT in week 6 · cloud account and sub-domain access.

**Ownership, data and liability:** source code passes to Nirvana Care on full payment; open-source parts keep their own licences. We sign a confidentiality agreement (NDA) and a short data-processing agreement before real patient data is shared. We use patient data only to build and run this system, never for AI training or any other purpose, and use de-identified samples where possible. Our liability is limited to the fees paid; we are not liable for indirect loss or for clinical decisions based on reports. This quotation is not legal advice.

| For Nirvana Care | For Tattva Tech Solutions |
|---|---|
| Name, signature, date: | Name, signature, date: |

<!-- pagebreak -->

## Questions for Nirvana Care (please answer before work starts)

| # | Question | PRD |
|---|---|---|
| | **A. Report formats and volume** | |
| 1 | Please share the Forus Health sample report; we have not received it yet. Is its layout the same for every camp and every Forus device? | §3, §18 |
| 2 | Apart from Forus Health, which screening partners will send reports in the next 6 months? This price covers the Forus layout only. | §2, §16 |
| 3 | Roughly what share of reports will be scanned paper copies rather than PDFs made by Forus software? | FR-02 |
| 4 | Can Forus Health send the same data as an Excel/CSV file or through a data link (API)? This would avoid most reading errors. | §9, §16 |
| 5 | Will any PDF contain more than one employee, for example a whole camp in one file? This phase handles one employee per PDF. | §12, §14 |
| 6 | Are any reports handwritten, or sent as photos instead of PDF? | FR-02 |
| 7 | How many reports do you expect per month now, and in 12 months? This sets the running cost. | §11 |
| | **B. Data fields and report content** | |
| 8 | The PRD tests mention a "PD" (pupillary distance) field, but PD is not in the field list or the data format. Should we capture it? | §10, §14 |
| 9 | The report should show the employee's company, but the Forus report does not list one. Will the admin choose the company at upload? | §3, §8 |
| 10 | Does your agreement with Forus require their name or logo on the report? Who will write and approve the disclaimer and source-credit text? | §8 |
| 11 | May the optometrist's signature image appear on the Nirvana Care report, or only the name with "Signed original on file"? Is there written permission? | §8, FR-03 |
| 12 | Should the prescription-validity statement appear word for word? For missing values, do you prefer "Not recorded" or a blank space? | §3, §8 |
| 13 | Is an English report enough, or is a Hindi version also needed? | §1 |
| | **C. Review, approval and accuracy** | |
| 14 | Who will check and approve reports: admin staff or a qualified optometrist? This affects the wording on the report. | §5, FR-04 |
| 15 | Must the person who approves a report be different from the person who uploaded it? How many users will need access? | FR-01, FR-04 |
| 16 | To measure the 95% accuracy target, can you give 20+ real reports with the correct values typed out, and keep 10 aside, unseen by us until final testing? | §4, §15 |
| 17 | If a report's employee ID is missing or does not match your records, should the admin choose the employee by hand? | FR-08, §14 |
| | **D. Privacy and data protection** | |
| 18 | Who collects each employee's consent at the screening camp, and in what form? Should the system store a copy? | §11 |
| 19 | Under the DPDP law, who decides how this data is used: Nirvana Care, the employer, or both? This decides who signs the data-processing agreement with us. | §11 |
| 20 | Should HR/EHS ever see an individual employee's report, or only group summaries? If individual reports, how will the employee's permission be recorded? | §2, §5 |
| 21 | How long should original and final reports be kept, and who can approve deletion? | §11 |
| 22 | Must all data, including the AI reading of reports, stay inside India, or is an AI service outside India acceptable under your client contracts? | §9, §11 |
| 23 | The main DPDP duties start around 13 May 2027. Should the privacy features excluded on page 2 be added in this phase or in Phase 2? | §11 |
| 24 | Do any corporate clients require an outside security test (VAPT) or security certificates from software vendors? | §11 |
| | **E. Delivery** | |
| 25 | Is there a fixed go-live date or first screening camp we should plan for? | §13 |
| 26 | In this phase, will the admin download reports and send them to employees, or do you expect another way? | FR-07, §12 |
| 27 | Who on your side approves scope, design and final acceptance? Which cloud account and sub-domain should we use? | §9, §18 |
