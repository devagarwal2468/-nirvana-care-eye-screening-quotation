# 00 — PRD analysis + bottom-up effort estimate (lead's own work, 2026-12-03)

Source: `source/Nirvana_Care_Eye_Screening_PRD_v1.pdf` (10 pages, v1.0, dated 3 Dec 2026, "Engineering handoff, MVP Phase 1").
Labels: [PRD] = PRD me likha hai, [EST] = meri estimate, [GAP] = PRD me missing/unclear.

## 1. Project ek line me
Partner (abhi Forus Health) ki eye-screening PDF upload → system data nikaale (text / OCR / AI) → insaan check kare → Nirvana Care branding wali standard PDF bane → employee ke record me save ho, audit trail ke saath. [PRD]

Ye "PDF converter" nahi hai — PRD khud kehta hai ki ye ek **Digital Health Report Management Module** ki neev hai (Phase 2: full-body/lab reports, Phase 3: HR dashboard, Phase 4: trends + AI insights). [PRD §17-18] → Architecture aisi chahiye ki "eye" sirf ek report type ho (generic `report_type` + schema registry).

## 2. MVP me kya kya bana hai (PRD §12)
Must (MVP): admin login, single PDF upload, text extraction, OCR fallback, structured mapping, editable validation screen, branded PDF template, preview + download, approval + audit trail, employee record storage.
Phase 2: bulk upload, WhatsApp + email, HR/EHS dashboard. Phase 3: health trend analytics, full-body reporting.

## 3. Sabse critical cheezein (galti = clinical risk)
- SPH/CYL/AXIS aapas me na badle; Right/Left na badle; +/- sign aur decimal sahi ho. [PRD §14]
- Blank = null / "Not recorded", kabhi 0 ya "normal" nahi. [PRD FR-03]
- Optometrist ka naam/signature fabricate nahi; Nirvana Care ye na dikhaye ki test usne kiya. [PRD §8]
- Ek patient ki report me doosre ka data kabhi nahi. [PRD §14 #35]
- Har generated report original upload tak traceable. [PRD §14 #36]
- AI diagnosis nahi karega, values nahi badlega. [PRD §11]

## 4. PRD me gaps / client se poochna hai [GAP]
1. **Kitne partner formats?** Sirf Forus Health ya aur bhi providers? Har naya layout = extra mapping + testing. Quote me "1 provider format included, har extra format ₹X" rakhna.
2. **Ek PDF me kitne patient?** Camp ki ek badi PDF me 200 employees ho sakte hain → splitting logic. PRD MVP = single PDF / single report maanta hai; bulk = Phase 2.
3. **Volume:** mahine me kitni reports? (running cost + AI cost isi pe).
4. **Hosting kiska account?** Client ka AWS/GCP (client bill pay kare) ya hum managed karein.
5. **Employee portal MVP me hai?** Persona me employee "view/download" karta hai, par MVP list me sirf admin hai. Maan ke chalenge: MVP = admin download karke share kare; employee login/secure link = Phase 2.
6. **Reviewer = alag role?** Maker-checker (upload karne wala ≠ approve karne wala) chahiye ya ek admin hi kafi.
7. **"PD" field** acceptance test #29 me hai par JSON schema/field list me nahi — inconsistency.
8. **Signature image** copy karni hai output me? Legal angle — default: sirf naam + "signature on original source report" likhna, image tabhi jab partner contract allow kare.
9. **Handwritten / photo (JPG) reports?** PRD = PDF only. Handwritten out of scope.
10. **Language:** sirf English? Hindi report chahiye?
11. **95% accuracy kaise napegi?** Proposal: field-level accuracy on a client-provided golden set (≥20 real reports, de-identified), hum test harness denge.
12. **Data retention period** + deletion policy client decide kare (DPDP).
13. **Branding:** logo, colours, fonts, disclaimer text — client dega (PRD §18 next steps bhi yahi kehta hai).
14. Sample reports: sirf 1 Forus PDF mila hai — UAT ke liye 20 representative chahiye (digital + scanned). [PRD DoD]

## 5. Recommended technical approach (draft, agent-01 research se confirm hoga)
- Frontend Next.js (admin dashboard), backend FastAPI, PostgreSQL, S3-compatible encrypted storage in India region.
- Extraction 3 layer: (a) PDF text layer (PyMuPDF) + Forus-specific template parser (deterministic, sasta, fast); (b) OCR fallback for scans; (c) LLM/vision model with strict JSON schema — sirf jab template fail ho ya cross-check ke liye.
- Confidence = do independent reads match karein (template vs LLM) + clinical range checks (AXIS 1–180, SPH/CYL 0.25 steps, etc.) → mismatch = yellow flag, reviewer ko dikhe.
- Validation screen: left PDF (field pe click → source me highlight), right form; R/L columns colour-coded; approve button tabhi jab saare red flags resolve.
- PDF: HTML/CSS template → PDF (WeasyPrint ya headless Chromium).
- Audit log append-only; har version save.

## 6. Bottom-up effort (MVP Phase 1) [EST]
| # | Kaam | Hours (low–high) |
|---|------|-----|
| 1 | Discovery, sample collection, schema + template freeze | 16–24 |
| 2 | UI/UX design (8–10 screens) + branded report design | 40–56 |
| 3 | Backend base: auth, roles, sessions, password reset, company isolation | 36–44 |
| 4 | Upload module: storage, hash duplicate check, status, replace/delete | 20–28 |
| 5 | Extraction pipeline: text parse, Forus template, OCR fallback, LLM schema mapping, range checks, confidence | 80–104 |
| 6 | Two-panel validation screen (PDF viewer + highlights + editable form + flags) | 56–68 |
| 7 | Report HTML template + PDF engine + naming + versions | 32–40 |
| 8 | Employee/company records, history, search | 28–36 |
| 9 | Approval workflow + audit trail | 20–28 |
| 10 | Admin: user + company management | 12–16 |
| 11 | Security: encryption, secrets, rate limits, OWASP checks, backups + restore test | 24–32 |
| 12 | DevOps: India-region infra, staging + prod, CI/CD, monitoring | 24–32 |
| 13 | QA: test plan, automated tests for 10 critical acceptance tests, accuracy harness | 48–60 |
| 14 | UAT support with 20+ reports + fixes | 28–36 |
| 15 | Docs, handover, admin training | 12–16 |
| 16 | Project management / calls (~10%) | 48–60 |
|   | **Total** | **≈ 524–680 h** |

→ ≈ 3.3–4.3 person-months (160 h/PM). 6 hafte me deliver karne ke liye ~3 log parallel (1 full-stack, 1 backend/AI, 1 part-time design+QA) + PM.
PRD ka 6-week plan possible hai par tight; realistic 6–8 weeks, client se samples/branding time pe milne ki shart pe.
