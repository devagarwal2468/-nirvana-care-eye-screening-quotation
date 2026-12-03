# Requirement → How we will fulfil it (traceability matrix)

Every requirement in the Nirvana Care PRD v1.0 (3 Dec 2026), with the way we will build it and how it will be tested.
IDs follow the PRD (FR = functional requirement, NFR = non-functional, AT = critical acceptance test §14, DoD = definition of done §15).

Legend — **Test:** U = automated unit test, I = integration test, E2E = browser test, G = golden-set accuracy test on real sample reports, M = manual UAT check.

---

## FR-01 Admin authentication

| Requirement | How we build it | Test |
|---|---|---|
| Secure email/username + password login | Passwords hashed with Argon2id; login rate-limited (5 failed tries → 15 min lock); generic error messages (no "user not found" leak); password reset by time-limited single-use email link. | U, E2E |
| Role-based access (Admin, Reviewer) | Roles: **Super Admin** (Nirvana Care owner: users, companies), **Operator** (upload, edit), **Reviewer** (approve). Optional maker-checker rule: the person who edited cannot be the only approver (switch per client). Every API endpoint checks role on the server, never only in the UI. | U (permission matrix test for every endpoint) |
| Session management | Server-side sessions in HttpOnly + Secure + SameSite cookies; idle timeout 30 min, absolute 12 h (configurable); logout destroys the session server-side; optional TOTP 2-factor for admins (recommended tier). | I, E2E |

## FR-02 PDF upload module

| Requirement | How we build it | Test |
|---|---|---|
| Accept PDF (digital + scanned) | Upload screen with drag-and-drop; server checks real file type (magic bytes, not just ".pdf"), page count, encryption, and size (10 MB default, config value). Malformed/password-protected PDFs get a clear error. | U, I |
| Show filename, upload status, processing status | Status pipeline: Uploaded → Processing → Needs review → Approved → PDF generated (or Failed with reason). Shown live in the upload list. | E2E |
| Replace / delete unapproved upload | Allowed only before approval; deletion is a soft delete with audit entry (original kept for audit period, then purged per retention policy). Approved records cannot be deleted from UI — only a new version. | I |
| Detect likely duplicates | SHA-256 hash of the file (exact duplicate) + patient-ID/name + screening date match (likely duplicate) → warning with link to the existing record; admin decides. | U, I |
| 10 MB limit configurable | Environment setting. | U |

## FR-03 OCR and AI-based extraction

**Design — three independent layers, cheapest first:**
1. **Text layer** (PyMuPDF): digital PDFs have real text with positions. A **provider template** (first one: Forus Health) maps labels and table cells to fields deterministically. Fast (<2 s), free, repeatable.
2. **OCR fallback** for scanned pages (cloud OCR in an India region, or open-source OCR on our own server — see research/01 for the final choice and cost).
3. **AI mapping** — a vision-capable LLM reads the page image + text and returns JSON that must match our strict schema (no free text). Used when there is no template for that layout, and as a **second opinion** on template output.

**Confidence = agreement + rules**, not the model's own opinion:
- Two independent reads (template vs AI, or OCR vs AI) must agree on each clinical value; any mismatch → field flagged yellow.
- Clinical sanity rules (ranges and step sizes for SPH/CYL/AXIS/ADD, Snellen/N-notation format, AXIS present when CYL present) → violations flagged red. Rules flag only; they never "correct" a value.
- Missing labels → null + flagged; never 0, never "normal".

| Requirement | How we build it | Test |
|---|---|---|
| Patient fields (name, PID, employee ID, age, gender, mobile) | Mapped per template; age integer, mobile kept as string (leading zeros/+91 preserved). | U, G |
| Screening date | Parsed to ISO date; original text also stored; ambiguous formats (03/04/2026) flagged. | U, G |
| Right/left SPH, CYL, AXIS, ADD | Numeric with sign kept exactly; ADD nullable; right and left read from separate table cells with position check. | U, G, AT-27/28 |
| Visual acuity (distance/near, corrected/uncorrected, R/L) | Stored as text in original notation (6/6, 6/9, N6…), 8 separate slots. | G, AT-30/31 |
| Pin-hole, colour vision (+ scores), remarks, follow-up | Text, preserved word-for-word. | G, AT-32 |
| Optometrist name + signature reference | Name as text; signature stored only as a reference/crop of the source page, never generated. | AT-33 |
| Keep blank fields null; flag unreadable/uncertain | Null + flag; review screen highlights them. | U, AT-29/34 |
| Retain the original upload | Original stored unchanged (encrypted object storage) with its hash; every record points to it. | I, AT-36 |
| No automatic final report when critical fields are ambiguous | Approve button stays disabled while any red flag on a critical field is open. | E2E |

## FR-04 Data validation interface

| Requirement | How we build it | Test |
|---|---|---|
| Two-panel screen: original left, editable fields right | Left: PDF viewer with zoom; clicking a field on the right highlights the place in the source page it came from (bounding box). Right: form grouped exactly like the source (patient, R eye, L eye, acuity…). | E2E, M |
| Name + screening date must be reviewed | These fields need an explicit tick ("checked") before approval. | E2E |
| R/L must not be swapped | Right and left columns have fixed colour + label ("RIGHT (OD)" / "LEFT (OS)"); a swap check compares with source positions. | AT-28 |
| Missing/uncertain highlighted | Red = rule broken / missing critical, yellow = layers disagree, grey = not recorded in source. | E2E |
| Edit before approval | Every edit stored as old value → new value, who, when (field-level history). | I |
| Record reviewer identity + timestamp | Approval row: user, time (IST, stored UTC), record version, source-file hash. | I, US-08 |
| Final PDF only after approval | Enforced on the server, not just hidden in the UI. | I |

## FR-05 Nirvana Care report generation

| Element | How we build it |
|---|---|
| Logo, branding, title "Digital Eye Screening Report" | HTML/CSS template using Nirvana Care brand guidelines (client to provide logo, colours, fonts). One design round + one revision included. |
| Employee info, screening details | From approved record only. |
| R/L examination tables, visual acuity, pin-hole, colour vision | Same structure as the source; absent values print "Not recorded". |
| Optometrist details | Name as recorded; text "Examined by <provider>/<optometrist> — signature on original source report" unless the partner contract allows reproducing the signature image. |
| Remarks + follow-up | Word-for-word from source, labelled "as recorded by the screening provider". |
| Disclaimer, source attribution, generation date | Fixed disclaimer text (client's legal team approves): Nirvana Care digitised the report; test performed by <provider>; not a prescription unless the source states so; report ID + QR/verification code linking to the record. |

Tested by: E2E (PDF renders), visual comparison against the approved design, AT-35 (no other patient's data — each PDF rendered from one record ID only, checked automatically).

## FR-06 Report preview
Preview the exact PDF that will be stored (same engine, not an HTML approximation) → "Back to edit" or "Approve & generate". Tested E2E.

## FR-07 Download and sharing

| Requirement | MVP | How |
|---|---|---|
| Download approved PDF | Yes | Authorized users only; each download logged. |
| File naming `EmployeeName_EmployeeID_EyeReport_Date.pdf` | Yes | Names cleaned of unsafe characters. |
| Print-ready PDF | Yes | A4, print margins, embedded fonts, works on mobile and desktop viewers. |
| Access control | Yes | Server checks role + company scope on every file request; files served by short-lived signed URLs, never public links. |
| Email sharing | Phase 2 | Secure link with expiry + OTP, not the PDF as an attachment (health data). |
| WhatsApp sharing | Phase 2 | WhatsApp Business Cloud API, approved utility template with expiring link. |

## FR-08 Digital record storage
Data model per PRD §10 (users, companies, employees, screenings, eye_results, documents, approvals, audit_logs) plus `report_versions` and `extraction_runs` (what each layer read — useful for accuracy analysis). Employee profile shows all screenings over time. Versions are immutable: a correction creates a new approved version; the old one stays visible as superseded. Tested I, US-07.

---

## Non-functional requirements (§11)

| NFR | How we meet it |
|---|---|
| Security — encryption in transit and at rest | TLS 1.2+ everywhere (HSTS); database + object storage encrypted at rest (cloud KMS); backups encrypted; secrets in a secrets manager, never in code. |
| Privacy — authorized personnel only | RBAC + company-level data isolation (every query filtered by company scope, with tests that try cross-company access). |
| Performance < 60 s per standard report | Text-layer path ~seconds; OCR/AI path runs in a background worker with a timeout; target measured and reported in the UAT report. |
| Scalability — multiple corporate clients | Multi-tenant (company_id) from day 1; stateless API behind a load balancer; worker queue for extraction. |
| Availability 99.5% | Managed database with automated backups, health checks + uptime monitor with alerts; 99.5% ≈ 3.6 h downtime/month allowed. |
| Auditability | Append-only audit log for login, upload, view, edit, approve, download, delete. |
| Data integrity | Original file hash stored; approved data immutable; versioning. |
| Compatibility | PDF tested on Chrome/Edge/Safari/Adobe/Android/iOS viewers. |
| Backup | Daily automated backups + point-in-time recovery for DB; **one restore drill before go-live, documented**. |

## Healthcare privacy requirements (§11)
RBAC + company isolation; consent capture field and source per record (who consented, when, for what purpose); expiring share links; access + modification logs; retention/deletion jobs driven by the client's retention policy; data hosted in India. Legal details and what the client must own (privacy notice, consent text, DPO/grievance contact) are in `research/02_compliance_india.md`.

**Clinical integrity:** the software never diagnoses, never changes a clinical value by itself, and never writes recommendations — enforced by design (AI output is only a proposal into review fields).

---

## Critical acceptance tests (§14) — each becomes an automated test

| # | Test | How we prove it |
|---|---|---|
| AT-27 | SPH/CYL/AXIS not interchanged | Golden-set test + rule check (AXIS integer 1–180, SPH/CYL in 0.25 steps). |
| AT-28 | R/L not interchanged | Golden set with deliberately asymmetric values; position check. |
| AT-29 | Blank ADD/PD stay null / "Not recorded" | Fixture PDFs with blanks. |
| AT-30 | Distance vs near mapped correctly | Golden set. |
| AT-31 | Corrected vs uncorrected stored separately | Golden set + schema test. |
| AT-32 | Colour-blindness result preserved exactly | Exact-string comparison. |
| AT-33 | Optometrist name/signature not fabricated | Test: source without signature → output has none. |
| AT-34 | Unreadable/missing → validation triggered | Blurred-scan fixtures. |
| AT-35 | PDF never contains another patient's data | Concurrency test: generate 100 reports in parallel, check each PDF only contains its own record. |
| AT-36 | Every report traceable to its upload | Report ID → record → source hash check. |

**Accuracy target (≥95% field accuracy on supported, readable formats):** measured on a de-identified golden set of at least 20 real reports supplied by Nirvana Care, scored field by field against values typed by a human. Report shared with the client at UAT.

## Definition of Done (§15) — all included in MVP scope
Secure login · sample upload · extraction with uncertainty flags · manual correction · original values preserved · branded PDF download · secure storage of original + generated · approval + audit trail · UAT on ≥20 reports (digital + scanned) · no critical mapping errors open.

## User stories US-01 … US-08
All eight are covered by the rows above (US-01 FR-02, US-02 FR-03, US-03 FR-04, US-04 FR-06, US-05 FR-05, US-06 FR-07, US-07 FR-08, US-08 FR-04 approval record).
