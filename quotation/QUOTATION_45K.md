<!-- letterhead -->
# QUOTATION

| | |
|---|---|
| **Quotation No.** | NC-Q-2026-002 |
| **Date** | 4 December 2026 (valid till 3 January 2027) |
| **To** | Nirvana Care — Product and Engineering Team |
| **From** | Tattva Tech Solutions, Gwalior · GSTIN: |
| **Subject** | Digital Eye Screening Report System — first version (MVP Phase 1), as per your PRD v1.0 dated 3 December 2026 |

## 1. Price

| Item | Amount |
|---|---|
| **Complete first version (all "Must have" items in PRD section 12) for the Forus Health report format — design, build, testing, setup on the internet and handover** | **₹45,000 (fixed)** |
| GST | 18% extra, if applicable |
| Monthly running cost (internet server, AI reading) | Paid by Nirvana Care at actual cost — see section 6 |

We checked your Forus sample report: it is a digital PDF, so its text can be read directly and accurately.

## 2. What we will make for you

A secure website for your team. Admin uploads the Forus eye report (PDF), the system reads all values, a person checks and approves, and the system makes a Nirvana Care report (PDF) and saves it in the employee's record.

| No. | Part | What it does |
|---|---|---|
| 1 | Login | Email/username and password. Roles: Admin and Reviewer. Locks after many wrong tries. Auto logout. Admin resets passwords. |
| 2 | Upload | PDF up to 10 MB. Status: Uploaded, Reading, Needs checking, Approved. Replace or delete before approval. Warning for duplicate uploads. |
| 3 | Reading | Reads every value on the Forus report: name, PID, age, gender, mobile, employee ID, date; right and left eye SPH, CYL, AXIS, ADD; PD; distance and near vision (with and without glasses); pin-hole; remarks; colour vision result and scores; optometrist name; prescription validity line. Scanned copies are read by OCR (reading text from an image) and AI. |
| 4 | Safety checks | Each eye value is read two ways and compared; mismatches and wrong-looking values are marked. Values are copied exactly as printed. Empty stays empty or "Not recorded" — never 0 or "normal". No diagnosis, no made-up signature. |
| 5 | Checking screen | Original report on the left, values on the right. Marked values shown clearly. Checker corrects, confirms name and date, and can approve only when all marks are cleared. Checker name and time saved. |
| 6 | Nirvana Care report | Your logo, title "Digital Eye Screening Report", employee details, eye tables, vision, pin-hole, colour vision, remarks, optometrist name, Forus credit, disclaimer, date. A4, print-ready, opens on phone and computer. |
| 7 | Preview | See the final PDF; edit again or approve. |
| 8 | Download | File name `EmployeeName_EmployeeID_EyeReport_Date.pdf`. Only allowed users can open it. |
| 9 | Employee records | Companies, employees, search, screening history. Original and new PDF kept together. |
| 10 | Activity record | Who did what and when: login, upload, edit (old and new value), approval, view, download. Each report linked to its original file. |
| 11 | Security | HTTPS. Encrypted database, files and backups. Each company's data kept separate. Daily backup, one restore test before go-live. Server in India (AWS Mumbai). |
| 12 | Testing and handover | Tests for all 10 critical checks in PRD section 14 (e.g. right and left eye never swapped). Testing with your team on 20+ real reports. Go-live, one training, source code and user guide. |

<!-- pagebreak -->

## 3. Technology

As suggested in PRD section 9: Next.js, Python FastAPI, PostgreSQL, PyMuPDF, OCR and AI (Claude) for scans, WeasyPrint.

## 4. Time plan — 1 month (4 weeks)

| Week | Work | You will see |
|---|---|---|
| 1 | Study your reports, plan fields, design screens and report; login, upload | Report design, upload working |
| 2 | Forus reading, scanned-copy reading, safety checks | Demo on your real reports |
| 3 | Checking screen, Nirvana Care PDF, preview, download, records, security | Full system working |
| 4 | Testing with your team on 20+ reports, fixes, go-live, training, handover | Live system |

**Note on timing:** this time plan is our best estimate. We will try to finish earlier — if the system is ready sooner, we will hand it over sooner. The month starts after the advance and 20 sample reports; if anything from your side comes late, dates move by the same days.
**Acceptance:** your team tests 20+ real reports against the 10 critical checks (PRD section 14); accepted when no serious data error is left. Accuracy is reported against the 95% target (PRD section 4).

## 5. Payment

| Stage | Amount |
|---|---|
| Advance, with the order | **₹3,999** |
| After demo on your real reports (week 2) | **₹20,000** |
| After testing is passed and system is live (week 4) | **₹21,001** |
| **Total** | **₹45,000** |

Due within 7 days of invoice; last payment due if testing is delayed from your side over 15 days. GST extra if applicable; TDS as per law.

## 6. Monthly running cost (paid by Nirvana Care at actual cost, before GST)

- **Server in India** (AWS Mumbai, with database, storage and backups): about ₹6,000 – ₹9,000 per month.
- **Reading reports:** digital PDF about ₹0.15 each, scanned copy about ₹3 – ₹3.50 each (₹300 – ₹7,000 for 2,000 reports).

Keeping AI reading inside India costs about 10% more. Estimates from public prices, December 2026 ($1 = ₹93). Cloud account in Nirvana Care's name.

## 7. Warranty and support

- **30 days free bug fixing** after go-live for anything not working as written here.
- **Support after that (optional):** ₹4,000 per month — server watch, updates, backup checks, up to 4 hours of fixes.
- **Extra work:** ₹750 per hour, after written approval. New one-page report format like Forus: ₹7,500 each. Changes due to new laws are extra work.

## 8. Not included in ₹45,000 (can be quoted separately)

PRD Phase 2 and 3 items (bulk upload, many employees in one PDF, WhatsApp/email, HR dashboard, employee login, charts, full-body and lab reports); other report formats; handwritten reports or photos; other languages; mobile app; extra DPDP privacy features (consent records, request tracking, auto-delete); two-step login; uptime guarantee; security audit; ABDM/ABHA link; legal documents.

## 9. What we need from you

20 real Forus reports in week 1 · logo and colours · disclaimer text · Forus's written OK on what we may show (name, logo, signature) · one contact person (reply within 1 working day) · testers in week 4 · cloud account and sub-domain.

## 10. Terms

Source code becomes Nirvana Care's after full payment. NDA and data protection agreement before real patient data is shared. Data used only for this system, never for AI training. Liability limited to fees paid; not responsible for medical decisions based on reports.

| For Nirvana Care | For Tattva Tech Solutions |
|---|---|
| Name, designation, signature and date: | Name, designation, signature and date: |

<!-- pagebreak -->

## 11. Questions for Nirvana Care (please reply before work starts)

| No. | Question | PRD ref. |
|---|---|---|
| | **A. Report format and volume** | |
| 1 | Is the shared Forus report exactly as received from Forus, or was it saved again on a computer? Please send the original files for testing. | §3, §18 |
| 2 | Do all Forus reports use this same layout, for every camp and every machine? | §3, §16 |
| 3 | Other than Forus Health, which screening partners will send reports in the next 6 months? This price covers the Forus format only. | §2, §16 |
| 4 | About how many reports will be scanned paper copies instead of digital PDFs? | FR-02 |
| 5 | Can Forus send the same data as an Excel/CSV file or through a data link (API)? This would avoid almost all reading errors. | §9, §16 |
| 6 | Will any PDF have more than one employee (for example, a full camp in one file)? This version handles one employee per PDF. | §12 |
| 7 | How many reports do you expect per month now, and after 12 months? | §11 |
| | **B. Values and report content** | |
| 8 | The date on the sample is 01/04/2026. Please confirm the format is day/month/year (1 April 2026). | FR-03 |
| 9 | When CYL is 0.00, Forus prints AXIS as "0". Should our report show "0" exactly as printed, or a dash? | §3, §14 |
| 10 | PD is empty on the sample ("PD : mm"). Is it filled in other reports? Should we show it when present? | §14 |
| 11 | Your report should show the employee's company, but the Forus report does not have it. Will the admin select the company at upload? | §8 |
| 12 | The signature on the sample also has a handwritten registration number. May we show the signature image and number, or only "Signed original on file"? Do you have Forus's written OK? | §8 |
| 13 | Must Forus's name or logo appear on the report? Who will write the disclaimer text? | §8 |
| 14 | Should the line "This spectacle prescription is valid ... three months" be shown word for word? For empty values: "Not recorded" or blank? | §3, §8 |
| 15 | Is an English report enough, or do you also need Hindi? | §1 |
| | **C. Checking and accuracy** | |
| 16 | Who will check and approve reports — admin staff or a qualified optometrist? | §5, FR-04 |
| 17 | Must the approver be a different person from the uploader? How many users will need login? | FR-01 |
| 18 | To measure the 95% target, can you give 20+ real reports with the correct values typed in, and keep 10 aside for final testing? | §4, §15 |
| 19 | If the employee ID on a report is missing or does not match your list, should the admin select the employee by hand? | FR-08 |
| | **D. Privacy and data** | |
| 20 | Who takes the employee's consent at the camp, and how? Should the system keep a copy? | §11 |
| 21 | Under India's data protection law (DPDP), who decides how this data is used — Nirvana Care, the employer company, or both? | §11 |
| 22 | Should HR ever see one employee's report, or only group summaries? If yes, how will the employee's permission be recorded? | §2, §5 |
| 23 | How long should reports be kept, and who can approve deletion? | §11 |
| 24 | Must all data, including AI reading, stay inside India, as per your client contracts? | §9, §11 |
| 25 | The main DPDP duties start around 13 May 2027. Should the privacy features in section 8 be added now or in Phase 2? | §11 |
| | **E. Go-live** | |
| 26 | Is there a fixed go-live date or first camp we should plan for? Who on your side gives final approval? | §13 |
| 27 | Which cloud account and website address (sub-domain) should we use? | §9, §18 |
