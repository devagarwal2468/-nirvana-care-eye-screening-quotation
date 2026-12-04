<!-- letterhead -->
# QUOTATION

| | |
|---|---|
| **Quotation No.** | NC-Q-2026-001 |
| **Date** | 4 December 2026 (valid till 3 January 2027) |
| **To** | Nirvana Care — Product and Engineering Team |
| **From** | Tattva Tech Solutions, Gwalior |
| **Subject** | Digital Eye Screening Report System — first version (MVP Phase 1), as per your PRD v1.0 dated 3 December 2026 |

## 1. Price

| Item | Amount |
|---|---|
| **Complete first version (all "Must have" items in PRD section 12) for the Forus Health report format — design, build, testing, setup on the internet and handover** | **₹45,000 (fixed)** |
| Monthly running costs (section 6) | Paid separately by Nirvana Care |

## 2. What we will make for you

A secure website: admin uploads the Forus eye report (PDF), the system reads the values, a person checks and approves, and a Nirvana Care report (PDF) is made and saved in the employee's record. Your Forus sample is a digital PDF, so its text can be read directly.

| No. | Part | What it does |
|---|---|---|
| 1 | Login | Email/username and password. Roles: Admin and Reviewer. Locks after many wrong tries. Logout, and auto logout when idle. Admin resets passwords. |
| 2 | Upload | PDF up to 10 MB. Admin selects the company (not printed on the Forus report). Shows file name and status (Uploaded, Reading, Needs checking, Approved). Replace or delete before approval. Duplicate warning. |
| 3 | Reading | Reads every printed value: name, PID, age, gender, mobile, employee ID, screening date; right/left eye SPH, CYL, AXIS, ADD; PD; distance and near vision (with/without glasses); pin-hole; remarks; colour vision result and scores; optometrist name; prescription validity line; signature area kept as an image. Digital PDFs are read from text without AI (PRD section 9); scanned copies by OCR (reading text from an image) and AI. Target: under 60 seconds per report, excluding checking. |
| 4 | Safety checks | Each eye value is read two independent ways and compared; mismatches and wrong-looking values are marked. Values are copied exactly as printed. Empty stays empty or "Not recorded" — never 0 or "normal". No diagnosis, no made-up signature or advice. |
| 5 | Checking screen | Original report on the left, values on the right. Marked values shown clearly. Checker corrects, confirms name and date, and can approve only when all marks are cleared. Checker name and time saved. |
| 6 | Nirvana Care report | Your logo; title "Digital Eye Screening Report"; name, employee ID, age, gender, company, screening date; eye tables with PD; vision; pin-hole; colour vision; an "As recorded by Forus Health" part (remarks, optometrist name, prescription validity line); a line saying Forus Health did the screening and Nirvana Care made the digital report; disclaimer; report date. PID and mobile saved, not printed. A4, print-ready. |
| 7 | Preview | See the final PDF; edit again or approve. |
| 8 | Download | File name `EmployeeName_EmployeeID_EyeReport_Date.pdf`. Only allowed users can open it. |
| 9 | Employee records | Companies and employees (matched by company and employee ID), search, screening history. Original and new PDF kept together. |
| 10 | Activity record | Who did what and when: login, upload, edit (old and new value), approval, view, download. If an approved report is corrected, a new version is made and old versions are kept. Each report linked to its original file. |
| 11 | Security | HTTPS. Encrypted database, files and backups. Each company's data kept separate. Daily backup, one restore test before go-live. Server and stored data in India (AWS Mumbai). |
| 12 | Testing and handover | Tests for all 10 critical checks in PRD section 14 (e.g. right and left eye never swapped). Testing with your team on 20+ real reports, including scanned copies. Go-live, one training, source code and user guide. |

<!-- pagebreak -->

## 3. Technology

As suggested in PRD section 9: Next.js, Python FastAPI, PostgreSQL, PyMuPDF, OCR and AI (Claude) for scans, WeasyPrint.

## 4. Time plan — 1 month (4 weeks)

| Week | Work | You will see |
|---|---|---|
| 1 | Study your reports, plan fields, design screens and report; login, upload | Report design for your approval |
| 2 | Forus reading, scanned-copy reading, safety checks | Demo on your real reports |
| 3 | Checking screen, Nirvana Care PDF, preview, download, records, security | Full system working |
| 4 | Testing with your team on 20+ reports, fixes, go-live, training, handover | Live system |

**Note on timing:** this time plan is our best estimate. We will try to finish earlier — if the system is ready sooner, we will hand it over sooner. The month starts after the advance and the sample reports (section 9); if anything from your side comes late, dates move by the same days. You approve the report design in week 1; design changes after approval are extra work.
**Acceptance:** your team tests 20+ real reports (digital and scanned) against the 10 critical checks in PRD section 14. Accepted when no critical patient-data error is left (PRD section 15). Accuracy against the 95% target (PRD section 4) is measured on reports we did not use while building.

## 5. Payment

| Stage | Amount |
|---|---|
| Advance, with the order | **₹3,999** |
| After demo on your real reports (week 2) | **₹20,000** |
| After testing is passed and system is live (week 4) | **₹21,001** |
| **Total** | **₹45,000** |

Due within 7 days of invoice; last payment due if testing is delayed from your side over 15 days. TDS as per law.

## 6. Monthly running cost (paid by Nirvana Care at actual cost)

- **Server in India** (AWS Mumbai, with database, storage and backups): about ₹6,000 – ₹9,000 per month.
- **Reading reports:** digital PDF — no AI cost; scanned copy about ₹3 – ₹3.50 each (up to ₹7,000 for 2,000 scanned reports).

Keeping AI reading inside India costs about 10% more. Estimates from public prices, December 2026 ($1 = ₹93). Cloud account in Nirvana Care's name.

## 7. Warranty and support

- **30 days free bug fixing** after go-live for anything not working as written here.
- **Support after that (optional):** ₹4,000 per month — server watch, updates, backup checks, up to 4 hours of fixes.
- **Extra and new work:** any work not written in this quotation — for example a new report format, new features, or changes needed because of new laws — will be charged separately. We will share the cost first and start only after your written approval.

## 8. Not included in ₹45,000 (can be quoted separately)

**PRD Phase 2 and 3 items:** bulk upload, WhatsApp/email and secure sharing links, HR/EHS dashboard, health trend charts, full-body and lab reports. **Also not included:** many employees in one PDF; employee login; other report formats; handwritten reports or photos; other languages; mobile app; extra DPDP privacy features (consent records, request tracking, auto-delete); two-step login; uptime guarantee; security audit; ABDM/ABHA link. Employee consent, data-keeping rules, legal documents and DPDP legal review stay with Nirvana Care.

<!-- pagebreak -->

## 9. What we need from you

20+ real Forus reports before we start — exactly as received from Forus, including some scanned copies, with the correct values typed out (see question 5) · logo and colours · disclaimer text · Forus's written OK on what we may show · cloud (AWS) account in Nirvana Care's name and a website address (sub-domain) · one contact person (reply within 1 working day) · testers in week 4.

## 10. Terms

Source code becomes Nirvana Care's after full payment. NDA and data protection agreement before real patient data is shared. Data used only for this system, never for AI training. Liability limited to fees paid; not responsible for medical decisions based on reports.

## 11. Important questions for Nirvana Care

We need answers to only these questions before we start. Each one changes how we build the system. Please write your answer in the space given, or reply by email.

| No. | Question | Why we need it | Your answer |
|---|---|---|---|
| 1 | Do all Forus reports use the same layout as the sample, for every camp and machine? Please send 2–3 more reports from different camps, exactly as received from Forus. | The system reads reports using this layout. The sample seems to have been saved again after Forus made it. | |
| 2 | Please confirm: only Forus Health reports in this first version, and only one employee per PDF (not a full camp in one file)? | The price and design are based on this. | |
| 3 | May we show the optometrist's signature image (with its handwritten registration number) and the Forus name/logo on the Nirvana Care report? If not, we print the typed name only. | Needed to finalise the report design (PRD section 8). | |
| 4 | Must all data stay inside India, including the AI reading of scanned copies? | This decides which AI service we use. | |
| 5 | Can you give 20+ real reports before we start, including some scanned copies, with the correct values typed out? | Needed to build and test the reading, and to measure accuracy (PRD sections 4 and 15). | |

| For Nirvana Care (quotation accepted, answers given) | For Tattva Tech Solutions |
|---|---|
| Name, designation, signature and date: | Name, designation, signature and date: |
