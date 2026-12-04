<!-- letterhead -->
# Quotation — Nirvana Care Digital Eye Screening Report System (MVP Phase 1)

| | |
|---|---|
| **Quotation no.** | Draft — not sent |
| **Date** | 3 December 2026 |
| **Valid until** | 2 January 2027 (30 days) |
| **Prepared for** | Nirvana Care — Product & Engineering Team |
| **Prepared by** | Tattva Tech Solutions · Tansen Nagar, Gwalior, Madhya Pradesh · +91 91311 95754 · tattvatechsolutions.in · GSTIN: [to be filled] |
| **Reference** | Nirvana Care PRD "Digital Eye Screening Report Generation System", v1.0, 3 Dec 2026 |

All prices are in Indian Rupees (INR) and **exclude GST at 18%**. TDS is deducted by the client as applicable.

---

## 1. Summary

Nirvana Care wants partner eye-screening reports (first partner: Forus Health) turned into verified, structured records and a standard Nirvana Care-branded PDF, stored per employee with a full audit trail, as the first module of a wider Preventive Health platform.

We propose to build it as a **Digital Health Report Management Module** — not a one-off PDF converter — so that full-body and lab reports (Phase 2/3) plug into the same pipeline later.

| Option | What you get | Price (excl. GST) | Timeline |
|---|---|---|---|
| **A. Essential** | Full PRD MVP for the Forus Health format, production server | **₹4,95,000** | 6 weeks |
| **B. Professional (recommended)** | Option A + second partner format, DPDP-ready privacy features, measured accuracy report, staging + production in India, India-resident AI processing, 2-factor login, 60-day warranty | **₹8,45,000** | 8 weeks |
| **C. Enterprise-ready** | Option B + 4 formats, HR/EHS portal with employee-authorised access, secure email sharing, security audit support, 90-day warranty with SLA | **₹11,95,000** | 10 weeks |

Running costs (cloud, OCR/AI) are paid at actual cost and are small: **about ₹8,000–16,000 per month** at up to 2,000 reports a month (section 7).

---

## 2. Our understanding of the problem

- Screening reports arrive in different layouts depending on the device and provider.
- Corporate clients expect one standard, professional report.
- Preparing reports by hand is slow and error-prone — and errors in eye values (a swapped right/left eye, a lost minus sign) are clinically unsafe.
- Employees need easy, secure access to their own reports; HR/EHS teams need consolidated, authorised views; history is needed for year-on-year comparison.

**What success looks like (from the PRD):** ≥95% field accuracy on supported formats, 100% human verification before a report is final, under 60 seconds processing per standard report, at least 90% less manual formatting, and every generated report traceable to its original upload.

---

## 3. Solution approach

### 3.1 How a report flows through the system

1. Admin signs in and uploads the partner PDF.
2. The system checks the file (real PDF, size, duplicates by file fingerprint and by patient + date).
3. **Extraction with two independent reads** (see 3.2).
4. Reviewer sees a two-panel screen: original on the left, extracted fields on the right; doubtful fields are highlighted.
5. Reviewer corrects anything needed and approves (name and date must be explicitly ticked).
6. The system generates the Nirvana Care PDF from the approved data only.
7. Original and final PDFs are stored, encrypted, against the employee profile, with version history and audit log.

### 3.2 Extraction design — why it is safe

| Layer | What it does | Why |
|---|---|---|
| 1. Text layer + provider template | Reads the digital PDF's real text and table positions with a template for each partner layout (first: Forus Health) | Fast, free, repeatable — no guessing |
| 2. OCR (scanned pages only) | Converts the page image to text, in an India-region service | Handles scans and photocopies |
| 3. AI reader with a strict schema | A vision-capable AI model reads the page and must return values in our fixed JSON format | Covers unknown layouts and acts as a second opinion |

- **Every clinical value is read twice by independent methods.** If the two reads disagree, the field is flagged for the reviewer. The AI is never the only reader of SPH / CYL / AXIS.
- **Clinical format checks** (e.g. AXIS a whole number from 1 to 180; SPH/CYL with sign and quarter-dioptre steps; acuity in 6/x or N-notation) flag suspicious values. They never "fix" values silently.
- **Blank means blank.** Missing values stay empty and print "Not recorded" — never 0, never "normal".
- **No AI diagnosis.** The AI only proposes values into review fields; it does not interpret, recommend or change results.
- **No fabricated signatures.** The report shows the optometrist's name as recorded and "signature on original source report" unless the partner agreement allows reproducing the signature image.

### 3.3 Technology

| Layer | Choice | Reason |
|---|---|---|
| Web app | Next.js (React) | Fast, modern admin dashboard |
| Backend API | Python FastAPI | Best ecosystem for PDF, OCR and AI work |
| Database | PostgreSQL (managed, automated backups) | Reliable, relational, audit-friendly |
| File storage | Encrypted object storage (AWS S3, KMS keys) | Originals and final PDFs, never public |
| PDF reading | PyMuPDF / pdfplumber | Exact text + positions from digital PDFs |
| OCR | AWS Textract (Mumbai region) | Low cost (≈ ₹0.15–0.35 per page), data stays in India |
| AI | Claude via Amazon Bedrock India profile (Mumbai/Hyderabad) or the standard Anthropic API | India-resident processing available; final choice with client (section 7) |
| PDF generation | HTML/CSS template → PDF (WeasyPrint) | Pixel-consistent, print-ready, preview = final file |
| Hosting | AWS Mumbai (ap-south-1) | Health data hosted in India; KMS, audit logs, OCR and AI in one region |

The full requirement-by-requirement plan (every FR, NFR and acceptance test, with how it is built and tested) is in `docs/02_requirement_traceability.md` and forms part of this quotation.

---

## 4. Scope of work — MVP (all options)

| # | Module | Covers PRD |
|---|---|---|
| 1 | Discovery: requirement freeze, sample analysis, field-mapping specification, report design | §3, §8, §13 wk 1 |
| 2 | Secure login, roles (Super Admin, Operator, Reviewer), session expiry, password reset, lockout | FR-01 |
| 3 | PDF upload: validation, status tracking, replace/delete before approval, duplicate detection | FR-02 |
| 4 | Extraction pipeline: text layer, provider template, OCR fallback, AI schema mapping, cross-check, clinical format checks, confidence flags | FR-03 |
| 5 | Two-panel validation screen with source highlighting, flags, field-level edit history, approval | FR-04 |
| 6 | Nirvana Care branded report template + PDF generation, file naming, print-ready | FR-05, FR-07 |
| 7 | Report preview → edit → approve loop | FR-06 |
| 8 | Employee and company records, screening history, search, secure download | FR-07, FR-08 |
| 9 | Approval workflow, versioning, append-only audit log | FR-04, FR-08, §11 |
| 10 | Security: encryption in transit and at rest, company-level data isolation, backups | §11 |
| 11 | Testing: automated tests for all 10 critical acceptance tests, accuracy test on sample reports | §14, §15 |
| 12 | Deployment, UAT support with ≥20 real reports, admin training, handover documents | §13 wk 6, §15 |

---

## 5. Options compared

| Feature | A. Essential | B. Professional ★ | C. Enterprise-ready |
|---|---|---|---|
| **Price (excl. GST)** | **₹4,95,000** | **₹8,45,000** | **₹11,95,000** |
| Full MVP scope (section 4) | ✓ | ✓ | ✓ |
| Partner report formats with dedicated template | 1 (Forus Health) | 2 | 4 |
| Other layouts | AI reader + full manual review | AI reader + full manual review | AI reader + full manual review |
| Design | Clean standard UI kit; report template with 1 revision | Custom dashboard and review screen; 2 revisions | Custom design system; template variants per corporate client |
| Accuracy measurement | Basic check on sample reports | Field-by-field accuracy report on the UAT set | Same + regression test suite run on every release |
| Login security | Password + lockout | + 2-factor login (authenticator app) for admins | + IP allow-list option, session policies per role |
| Environments | Production | Staging + production | Staging + production, infrastructure as code |
| Hosting region | India (AWS Mumbai) | India (AWS Mumbai) | India (AWS Mumbai), Multi-AZ database |
| AI processing in India (Bedrock India) | Optional | ✓ configured | ✓ configured |
| Backup restore drill before go-live | — | ✓ documented | ✓ documented + quarterly in AMC |
| Privacy / DPDP features (section 13) | Basic: consent field, access log, retention setting | **DPDP core:** consent register, view/download/share log kept ≥1 year, rights-request tracker, retention + purge engine, breach-response export | Core + employee authorisation before HR sees an individual report, aggregate-only HR views |
| Third-party security test (VAPT, CERT-In-empanelled auditor) | — | Optional (auditor's fee at actual cost) | ✓ we prepare, fix and re-test (auditor's fee at actual cost) |
| Monitoring and alerts | Uptime check | Uptime + error tracking | Full monitoring dashboard + alerting |
| Phase-2 groundwork | Multi-company data model | Multi-company data model | + HR/EHS read-only portal, secure email links with expiry + OTP |
| Warranty (free bug fixes) | 30 days | 60 days + 2 weeks hypercare | 90 days + response-time SLA |
| Handover | Source code + README | + admin guide, deployment runbook | + architecture documents, knowledge-transfer session |
| Timeline | 6 weeks | 8 weeks | 10 weeks |

★ **We recommend Option B.** It meets every PRD requirement with measured accuracy, a safe staging environment, India-resident data processing, the privacy features the DPDP Rules will require from May 2027 (the system goes live before that date), and a warranty long enough to cover the first real screening camps.

---

## 6. Delivery plan (Option B, 8 weeks)

| Week | Work | You see |
|---|---|---|
| 1 | Discovery, sample report analysis, data schema, wireframes, report design draft | Signed field-mapping spec, clickable wireframes, report design |
| 2 | Login, roles, upload, storage, text-layer parsing, Forus template | Upload + raw extraction demo |
| 3 | OCR fallback, AI reader, cross-check, clinical checks, confidence flags | **Extraction demo on your samples** |
| 4 | Two-panel validation screen, branded template, PDF generation, preview | End-to-end flow on staging |
| 5 | Employee records, history, approvals, audit log, privacy features (consent register, access log, rights requests, retention), second partner format, security hardening | Feature-complete staging build |
| 6 | Testing: acceptance tests, accuracy report, security checks, restore drill | Test + accuracy report |
| 7 | UAT with ≥20 real reports, fixes | UAT sign-off |
| 8 | Production deployment, training, handover; hypercare starts | Live system |

The timeline assumes the client dependencies in section 11 arrive on time (especially sample reports and brand assets in week 1).

---

## 7. Running costs (paid by client at actual cost)

These are third-party charges. We recommend the cloud account is opened **in Nirvana Care's name** so that you own the data and the bill; we set it up and manage it.

| Item | Up to 2,000 reports / month | About 20,000 reports / month |
|---|---|---|
| Cloud hosting, AWS Mumbai (server, managed database, encrypted storage, backups, monitoring, email) | ₹6,000 – 9,000 | ≈ ₹27,000 |
| OCR + AI extraction | ≈ ₹2,000 – 7,000 (≈ ₹1–3.5 per report) | ≈ ₹22,000 – 65,000 |
| Domain + SSL | ≈ ₹100 (SSL free) | ≈ ₹100 |
| **Estimated total (before GST)** | **≈ ₹8,000 – 16,000** | **≈ ₹50,000 – 92,000** |
| WhatsApp messages (Phase 2) | ≈ ₹0.12 per "report ready" message + GST (≈ ₹230 for 2,000) | ≈ ₹2,300 |

These are estimates from public price lists (December 2026, ₹93 = US$1) and will vary with volume and exchange rate. The AI cost per report is far smaller than the reviewer's time it saves.

---

## 8. Support and maintenance (AMC) — after the warranty

| Plan | Monthly fee (excl. GST) | Includes |
|---|---|---|
| **Basic** | ₹12,000 | Server monitoring, security patches, bug fixes, backups checked, up to 6 support hours |
| **Standard** (recommended) | ₹20,000 | Basic + up to 12 hours, tuning when partner report layouts change, monthly backup restore test, monthly usage report |

Extra hours: ₹1,500 per hour. Billed quarterly in advance; 12-month term.

---

## 9. Future phases (indicative, quoted separately)

| Phase | Scope (from PRD) | Indicative price (excl. GST) |
|---|---|---|
| Phase 2 | Bulk upload (whole camps), email and WhatsApp sharing with secure links, HR/EHS dashboard | ₹4,50,000 – 6,50,000 |
| Phase 3 | Full-body check-up and lab report digitisation, health trend analytics | ₹8,00,000 – 15,00,000 (after Phase 2 discovery) |
| Each new partner report format after go-live | Template, checks, test set | ₹35,000 per format (fixed) |

---

## 10. Commercial terms

| Term | Detail |
|---|---|
| Payment schedule | 30% on order · 30% on design sign-off + working extraction demo (week 3) · 30% on UAT sign-off · 10% at go-live (or 30 days after UAT sign-off if go-live is delayed by the client) |
| Taxes | GST 18% extra (SAC 998314 for development; 998313 for support). TDS as applicable on the amount before GST |
| Validity | 30 days from the date above |
| Change requests | Work outside this scope is estimated and approved in writing before starting; ₹1,500 per hour |
| Acceptance | UAT on ≥20 representative reports (digital and scanned) against the PRD acceptance tests; accepted when no critical data-mapping error remains open |
| Accuracy commitment | ≥95% exact-match field accuracy, measured on the agreed de-identified sample set, for supported (templated), readable formats. Unknown layouts, handwriting and illegible scans are routed to manual review |
| Intellectual property | Source code and documentation transfer to Nirvana Care on full payment. Open-source libraries keep their own licences |
| Confidentiality and data | Mutual NDA and a Data Processing Agreement signed before any real patient data is shared. We use only de-identified samples during development wherever possible |
| Third-party costs | Cloud, OCR/AI, WhatsApp/email provider and VAPT fees are outside our price and paid at actual cost |
| Liability | Limited to the fees paid under this quotation; no liability for clinical decisions made on reports |

---

## 11. What we need from Nirvana Care

1. **Sample reports:** at least 20 real Forus Health reports (digital and scanned) in week 1 — de-identified if possible — plus 10+ samples of any second format (Option B/C).
2. **Brand kit:** logo files, colours, fonts and brand guidelines (week 1).
3. **Approved texts:** disclaimer, source-attribution wording, consent/privacy notice text — reviewed by your legal advisor.
4. **One product owner** who can answer questions within 1 working day and attend a weekly 30-minute review.
5. **Reviewer availability for UAT** (week 7) and named users and roles.
6. **Cloud account** in Nirvana Care's name (we guide the set-up) and domain/subdomain access.
7. **Partner confirmation** on whether the optometrist signature image may be reproduced, and on source-attribution requirements.

---

## 12. Assumptions and exclusions

**Assumptions**
- One report per PDF in the MVP (multi-patient camp PDFs are part of Phase 2 bulk upload).
- Reports are in English and printed (not handwritten).
- Web application for desktop browsers; reports open on mobile. No native mobile app.
- Admin-side download and sharing in the MVP; employee self-service login is Phase 2.

**Not included**
- Handwritten report reading, non-PDF uploads (images), languages other than English.
- WhatsApp/email integration, HR dashboard, analytics (Phase 2/3).
- ABDM/ABHA integration, ERP/HRMS integration.
- Legal drafting (privacy policy, consent text, DPA review) — client's legal advisor.
- Third-party fees listed in section 7.

---

## 13. Data protection and compliance

Screening results are health data. This is how the build handles Indian rules (details and sources: `research/02_compliance_india.md`; this is not legal advice — your legal advisor confirms the final position).

| Rule | What it means for this system | How we handle it |
|---|---|---|
| **DPDP Act 2023 + DPDP Rules 2025** (Rules notified Nov 2025; main duties apply from about **13 May 2027**) | The system will go live before that date, so it should be ready on day one. Nirvana Care (possibly jointly with each corporate client) is the Data Fiduciary; we act as Data Processor and never reuse the data, including for AI training | Option B/C include: consent register per employee and purpose; log of every view, download and share kept ≥ 1 year; rights-request tracker (access, correction, erasure, grievance) with due dates; configurable retention + purge; breach-response export of affected employees |
| **IT Act s.43A + SPDI Rules 2011** (apply until DPDP takes over) | Medical records are "sensitive personal data": written consent, reasonable security, grievance officer | Encryption, role-based access, audit trail; consent capture; security practices aligned to ISO/IEC 27001 controls |
| **CERT-In Directions 2022** | Logs kept 180 days in India; cyber incidents reported to CERT-In within 6 hours | All hosting and logs in AWS Mumbai; incident runbook and log export ready |
| **Employer access to health data** | HR should not see an individual's eye report without that employee's authorisation | MVP: admin-only access. Phase 2 HR views are aggregate by default; individual reports only with a revocable employee authorisation, every view logged (included in Option C) |
| **CDSCO Medical Device Software guidance (CDSCO/MD/GD/MDSW/01/2026)** | Software that only transfers, stores, converts or formats data is outside the medical-device rules | MVP and Phase 2 stay in that category — no automatic diagnosis or "abnormal" flags. Any future AI insight feature needs a fresh regulatory check |
| **Re-branding a partner report** | Must not suggest Nirvana Care performed the test or issued a prescription | Fixed source-attribution block (provider, optometrist, source document ID), prescription-validity text kept verbatim, no generated signatures |
| **WhatsApp / email (Phase 2)** | WhatsApp policy restricts sending health information; opt-in needed | Send an expiring, OTP-protected link — never the PDF itself |

**Owned by Nirvana Care (not by us):** privacy notice and consent text (English + Hindi recommended), the legal basis for HR sharing, retention periods, grievance officer / DPO, breach notification to the Data Protection Board and CERT-In, and contracts with Forus Health and corporate clients. Changes in law or rules during the project are handled as change requests.

---

## 14. Points to confirm before kick-off

1. How many partner report formats exist today, and which matter in the first 3 months?
2. Expected volume: reports per month now and in 12 months; number of corporate clients.
3. Will any PDF contain more than one patient (camp exports)?
4. Is a separate Reviewer role required (maker–checker), or can one admin upload and approve?
5. The PRD acceptance tests mention a "PD" field that is not in the data schema — should PD be captured?
6. Retention period for originals and generated reports.
7. Should AI processing stay inside India (Bedrock India), or is the standard API acceptable under your client contracts?
8. Can Forus Health export structured data (CSV/API) directly? If yes, extraction risk drops sharply.

---

## 15. Acceptance

| For Nirvana Care | For Tattva Tech Solutions |
|---|---|
| Name: | Name: |
| Designation: | Designation: |
| Option chosen:  A / B / C | |
| Signature and date: | Signature and date: |
