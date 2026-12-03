# 03 – Indian market pricing research for the Nirvana Care quotation

Prepared 2026-12-03. Scope: realistic Indian pricing so a small Indian software company can quote the "Nirvana Care – Digital Eye Screening Report Generation System" MVP (PRD v1.0) competitively without underpricing it.

## Labels used

| Label | Meaning |
|---|---|
| **[V]** | Verified: I opened the source page or document and read the number there. URL given. |
| **[S]** | Secondary: the number comes from a search-engine summary or an aggregator, or the page blocked automated fetching (AmbitionBox, Glassdoor, Upwork and GoodFirms all returned HTTP 403). Treat as indicative. |
| **[EST]** | My own estimate. The reasoning is given next to it. |
| **[NF]** | Not found in this research. |

**FX:** USD→INR is taken as **₹92.5** [S]. Reports put the rupee at 92.47 on 26 Nov 2026 and 92.98 on 27 Nov 2026 (hdfcsky.com, PTI). Every INR conversion of a USD figure below uses ₹92.5, and those converted numbers are my arithmetic.

**Caveat on vendor blogs:** almost every Indian "cost guide" is written by an agency that sells the service. No independent survey of Indian domestic project prices was found **[NF]**. Use these figures as market signals, not as standards.

---

## 1. Rates and salaries, 2025–2026

### 1a. Salary benchmarks, used to work out cost per person-month (PM)

Source: Indeed India salary pages, all opened. Figures are base pay only and come from job postings and reports over 36 months. The samples are small, so treat them as indicative.

| Role | National avg (₹/yr) | ₹/month (÷12) | n | Updated | City signals (₹/yr) | Label |
|---|---|---|---|---|---|---|
| Software Engineer (proxy for full-stack) | 8,92,227 | ~74,400 | 9.6k | 23 Nov 2026 | Bengaluru 10.51L, Gurgaon 9.96L, Hyderabad 8.90L | [V] https://in.indeed.com/career/software-developer/salaries |
| Software Engineer, **Dehradun** (tier-2 signal) | 5,04,752 (range 2.64–9.67L) | ~42,100 | 14 | 18 Sep 2025 | "43% below national average" | [V] https://in.indeed.com/career/software-developer/salaries/Dehradun--Uttarakhand |
| Full Stack Developer | 3,27,914 (looks skewed toward freshers) | ~27,300 | 216 | 21 Aug 2026 | Chennai 14.2L, Pune 12.8L, Noida 12.4L, Bengaluru 10.7L, Hyderabad 8.7L | [V] https://in.indeed.com/career/full-stack-developer/salaries |
| Machine Learning Engineer | 11,48,498 (range 6.48–20.36L) | ~95,700 | 47 | 23 Nov 2026 | Hyderabad 14.0L, Mumbai 13.9L, Pune 12.3L | [V] https://in.indeed.com/career/machine-learning-engineer/salaries |
| UI/UX Designer | 2,56,490 (looks skewed low) | ~21,400 | 85 | 26 Feb 2026 | Bengaluru 15.9L, Chennai 6.5L, Pune 6.4L, Delhi 5.2L | [V] https://in.indeed.com/career/ui-ux-designer/salaries |
| QA Engineer | 6,62,713 (range 3.36–13.06L) | ~55,200 | 59 | 30 Oct 2026 | Bengaluru 9.1L, Noida 8.6L, Dehradun 8.5L | [V] https://in.indeed.com/career/quality-assurance-engineer/salaries |
| DevOps Engineer | 7,55,056 (range 3.88–14.68L) | ~62,900 | 206 | 16 Nov 2026 | Gurgaon 14.2L, Bengaluru 8.8L, Pune 8.2L | [V] https://in.indeed.com/career/devops-engineer/salaries |
| Project Manager (all industries, not IT-only) | 11,92,029 | ~99,300 | 229 | 19 Nov 2026 | Pune 14.4L, Noida 14.7L | [V] https://in.indeed.com/career/project-manager/salaries |

Other salary signals:
- **AmbitionBox, Full Stack Developer:** ₹1.8L–₹15.6L/yr, from about 40.2k salaries (Mar 2025 version) [S]. The page returned 403, so this is the search snippet only.
- **AI/LLM engineer averages:** commonly cited at about ₹9–12 LPA overall [S]. Flexiple's LLM salary dataset gives a median of ₹10.4L with an interquartile range of ₹5.5–21.6L [S] (https://flexiple.com/salary/llm).

**Loaded cost per PM [EST].** Base salary × 1.3–1.5 to cover PF/gratuity, laptop and tools, office, leave and bench time. The multiplier is a common rule of thumb and I did not verify it. Wisemonk's fully loaded cost per paid hour for an engineer employed directly in India supports the order of magnitude: mid-level $10.60/h ≈ ₹980/h, senior $19.50/h ≈ ₹1,800/h [V] (https://www.wisemonk.io/blogs/software-development-outsourcing-costs-in-india).

| Role (small tier-2 company, mid-level) | Base ₹/month [EST from table above] | Loaded ₹/PM [EST ×1.3–1.5] |
|---|---|---|
| Full-stack developer | 45k–75k | 0.6L–1.1L |
| AI/ML engineer (LLM + OCR) | 70k–95k | 0.9L–1.4L |
| UI/UX designer | 35k–55k | 0.45L–0.8L |
| QA engineer | 35k–55k | 0.45L–0.8L |
| DevOps (usually part-time on a project this size) | 50k–65k | 0.65L–1.0L |
| PM/BA | 70k–1L | 0.9L–1.5L |

### 1b. Billing rates by tier

| Tier / source | Role | USD/h | ≈ ₹/h (at 92.5) | Label |
|---|---|---|---|---|
| Clutch, India developer directory page | Listed firms show "< $25/hr" (6 of the visible firms) and "$25–49/hr" (4 of them) | <25 / 25–49 | <2,310 / 2,310–4,530 | [V] https://clutch.co/in/developers (partial page; counts were of visible listings only) |
| GoodFirms, India software dev directory | Median $25/hr across about 7,997 firms | 25 | ~2,310 | [S] (page returned 403) |
| Opsio rate card (updated 17 May 2026), **Bangalore** | Full-stack, mid-level | 28–38 | 2,590–3,515 | [V] https://opsiocloud.com/in/blogs/it-outsourcing-pricing-india-rate-cards/ |
| Opsio, **Pune/Hyderabad** | Full-stack, mid-level | 25–32 | 2,310–2,960 | [V] same |
| Opsio, **tier-2 cities** | Mid / senior developer | 18–28 / 28–38 | 1,665–2,590 / 2,590–3,515 | [V] same |
| Opsio, all cities | AI/ML engineer | 35–50 | 3,240–4,625 | [V] same |
| Opsio | DevOps | 30–45 | 2,775–4,160 | [V] same |
| Opsio | QA/test automation | 18–30 | 1,665–2,775 | [V] same |
| Wisemonk (updated 16 Nov 2026), agency | Junior / mid / senior / lead | 15–30 / 25–50 / 40–70 / 50–100 | 1,390–2,775 / 2,310–4,625 / 3,700–6,475 / 4,625–9,250 | [V] wisemonk link above |
| Wisemonk | QA; web dev; DevOps; AI/ML | 12–30; 15–40; 25–55; 35–70 | 1,110–2,775; 1,390–3,700; 2,310–5,090; 3,240–6,475 | [V] same |
| Upwork, Indian web developers | Median range | 16–35 | 1,480–3,240 | [S] (403). Clients pay an extra 5% marketplace fee [S] |
| Upwork, Indian app developers | Median range | 18–39 | 1,665–3,610 | [S] |
| Freelance UI/UX, domestic clients | — | — | 400–2,500 | [S] (freelanceratesindia calculator site) |
| No UI/UX or PM agency rates found | — | — | — | [NF] |

**Important:** the USD rates above are mostly **export** rates, quoted to foreign clients. Indian **domestic** clients usually pay noticeably less. No source quantified that gap **[NF]**.

My domestic estimates **[EST]**:
- **Domestic freelancer:** ₹600–1,500/h. Upwork medians are for foreign buyers, and domestic freelancing is cheaper.
- **Small tier-2 agency, domestic client:** blended ₹800–1,500/h, which is ₹1.3–2.4L per PM at 160 h. This roughly covers loaded cost × 1.5–2.
- **Mid agency in Bangalore/Pune/NCR, domestic client:** blended ₹1,500–3,000/h, which is ₹2.4–4.8L per PM.

---

## 2. What comparable work costs

### 2a. Agency project prices in India (INR)

| Item | Range | Label / source |
|---|---|---|
| AI/ML-powered MVP, mid-tier agency | ₹8,00,000 – ₹18,00,000 | [V] Codingclave, 16 Apr 2026 (vendor marketing): https://codingclave.com/blog/mvp-development-cost-india-2026 |
| B2B SaaS MVP | ₹6,00,000 – ₹12,00,000 | [V] same |
| MVP by vendor location: tier-1 (BLR/MUM/NCR/Pune) / tier-2 / tier-3 / freelancers | ₹8–20L / ₹5–12L / ₹3.5–8.5L / ₹2–6L | [V] same |
| Same source's FAQ: freelancer / mid-tier agency / large agency / in-house (~10 wks) | ₹2.5–5L / ₹5–12L / ₹15L+ / ₹25L+ | [V] same |
| Simple web MVP; SaaS MVP | ₹2–8L; ₹8–25L | [S] (dev.to vendor post, search summary) |
| "Many startup MVPs" | ₹3L – ₹15L | [S] |
| Document-AI extraction, single document type (10–15 fields), "starting from" | ₹1,20,000 | [S]. A search snippet attributed this to innovativeais.com. **The page I opened showed no prices**, so this is unconfirmed. |
| Healthcare/HMS software in India | ₹3L – ₹50L (a very wide headline range) | [S] (Codingclave guide title) |
| Azure IDP implementation project (partner listing) | $50,000–100,000 (≈ ₹46L–92L), enterprise scale | [V] cited inside https://parseur.com/blog/idp-pricing |

**Reading [EST]:** for a small agency, a scoped AI-document MVP with an admin dashboard, human review, branded PDFs and audit trail sits in the **₹5L–₹12L** band. Tier-3 or tier-2 vendors fall at the low end, and metro mid-agencies at ₹10–18L.

### 2b. Build vs buy: off-the-shelf IDP pricing

| Tool | Published pricing | ≈ INR | Label |
|---|---|---|---|
| **Nanonets** | Starter: $50 credits to start, then "$100/month for 100 credits". Billed per block run: simple $0.02, standard AI $0.10, complex AI $0.30. A typical document uses 4–6 blocks. Growth and Enterprise are quote-only. | Complex run ≈ ₹28. Parseur estimates **$360–560 per 1,000 pages** (≈ ₹33–52 per page) | [V] https://nanonets.com/pricing ; [V] https://parseur.com/blog/idp-pricing (Parseur is a competitor) |
| **Docsumo** | Free trial: up to 1,000 pages over 14 days. Business and Enterprise are "custom quote". Setup fees are extra. | — | [V] https://www.docsumo.com/pricing |
| **Rossum** | Starter "starting at $18,000 per year", 1-year minimum contract | ≈ ₹16.7L/yr minimum | [V] https://rossum.ai/pricing/ |
| **Parseur** | $99 per 1,000 pages at 1k pages/month (annual billing; $129 monthly); $39.90 per 1,000 at 10k/month | ≈ ₹9.2 per page at low volume | [V] parseur link (self-reported by the vendor) |
| **AWS Textract** (first 1M pages/month, us-west-2) | Detect Text $0.0015/page; Tables $0.015; Queries $0.015; Forms $0.05. Free tier for 3 months: 1,000 pages/month for Detect Text, 100 pages/month for Forms. | Detect ≈ ₹0.14 per page; Forms ≈ ₹4.6 per page | [V] https://aws.amazon.com/textract/pricing/ (Mumbai rates not shown on the page) |
| **Google Document AI** | Enterprise OCR $1.50 per 1,000 pages; Form Parser $30 per 1,000; Custom Extractor $30 per 1,000 (drops to $20 above 1M) | OCR ≈ ₹0.14 per page; Custom Extractor ≈ ₹2.8 per page | [S] (Google's own page did not render for me; numbers from search snippets of cloud.google.com) |
| **Azure Document Intelligence** | Free tier 500 pages/month; paid prices did not render | — | [V] free tier only; prices [NF] |

**Build-vs-buy argument for the client [EST]:**
1. IDP tools only replace the extraction step, roughly 20–25% of the MVP effort (see §5).
2. The client still needs a custom build for:
   - the two-panel validation screen with clinical rules (no right/left eye swap, nulls never turned into zeros),
   - the branded Nirvana Care PDF with source attribution,
   - employee records and history,
   - RBAC, approval and the audit trail.
3. Enterprise IDP minimums are out of proportion to this volume. Rossum alone is ≥ ₹16.7L a year.
4. The PRD's own approach costs far less per report: deterministic parsing first, then cloud OCR and an LLM (§4c).

---

## 3. Commercial norms in India

| Item | Finding | Label |
|---|---|---|
| **GST on IT development services** | 18%, unchanged by "GST 2.0" (effective 22 Sep 2025). SAC **998314** (IT design and development, custom software) 18% → 18%. **998313** (IT consulting and support) 18%. **998315** (hosting/infrastructure) 18%. | [S] Busy rate table (https://busy.in/gst-rates/it-services/) states "No major GST rate change … for these IT services". Indirect check: the services rate changes in the 56th GST Council meeting (Khaitan & Co alert, opened) covered transport, job work, hotels and similar sectors, **not IT services**. The 57th Council meeting (PIB, 8 Oct 2026, opened) changed only transport/delivery-type services. **The CBIC rate notification itself was not opened. Confirm with your CA.** |
| Which SAC to use | Build → 998314. AMC/support → 998313. Hosting resale → 998315. Mixed contracts should be invoiced as separate lines. | [S] (same sources) |
| **TDS (client deducts)** | From **1 Apr 2026**, the Income-tax Act 2025 **section 393(1), Table Sl. No. 6** replaces section 194J. Rates: **2% for fees for technical services**, **10% for professional services**. Threshold **₹50,000** per year (raised from ₹30,000 by Finance Act 2025 under the old 194J). "Software development assignments" are given as an example of technical services (2%), but advisory-heavy contracts may be treated as 10%. | [V] Busy guide (secondary, opened): https://busy.in/tds/section-393-tds-on-professional-and-technical-fees-rates-threshold-due-dates-and-compliance-guide-for-tax-year-2026-27/ ; [S] the incometaxindia.gov.in section 393 snippet shows "2% … fees for technical services (not being a professional services)". Cleartax notes further Finance Act 2026 amendments that I did not check. |
| TDS on the GST component | Not deducted when GST is shown separately on the invoice (CBDT Circular 23/2017) | [S]. I did not verify whether this carries over unchanged under the 2025 Act. |
| **Payment milestones** | Codingclave's own terms are 40% at start, 40% at a milestone, 20% at launch. No market-wide survey found. | [V] Codingclave link; survey [NF] |
| **AMC % of build per year** | Heuristics of 15–25% (one vendor blog), 10–20% for India (DevTechnoSys), and 15–20% (healthcare vendor). No official norm. | [S] |
| **Warranty / free bug-fix period** | Codingclave's lean MVP includes "6 months of free bug fixes". No market norm found. | [V] Codingclave; norm [NF]. My view [EST]: 30–90 days is common in domestic quotes. |
| **IP transfer** | Indian law has no automatic work-for-hire rule. The client owns the code only with a written assignment (Copyright Act 1957, s.19). The usual approach is "assignment on full payment". | [S] (search summaries of law.asia and captain.legal) |
| Change-request rate | No published domestic rate found | [NF]. [EST] ₹1,200–1,800/h at a tier-2 domestic agency (below the tier-2 export rate of ₹1,665–2,590/h). |
| Hosting | Codingclave lists hosting at ₹500–5,000 per month for MVPs | [V] Codingclave. Hosting markup norm [NF]. |
| Quote validity | No source found | [NF]. [EST] 30 days is typical; state it in the quote. |
| WhatsApp Business API (needed for Phase 2) | Utility messages ₹0.115 per delivered message + GST from 1 Oct 2026; marketing ₹0.8631. One BSP lists ₹0.145 for utility. | [S] (news and BSP blogs; Meta rate card not opened) |

---

## 4. Pricing models for this client

### 4a. Fixed-price MVP + monthly AMC (recommended default)
- Best fit for a PRD that is already written, a 6-week timeline, and a client that wants to own the asset.
- Clear acceptance criterion: UAT on 20 sample reports.

### 4b. Per-report usage pricing (SaaS-style)
- The vendor hosts the system and keeps the IP.
- The client pays per report processed, with a monthly minimum.
- Revenue for the vendor depends on volume, which the PRD does not state. **Ask Nirvana Care: reports per month now and in 12 months, and how many corporate clients.**

### 4c. Hybrid: lower build fee + per-report fee + monthly minimum

**Variable cost per report** (the floor for any per-report price):

| Cost item | Per report | Label |
|---|---|---|
| Digital PDF parsing (PyMuPDF/pdfplumber) | ~₹0 | — |
| OCR fallback for scanned pages: Textract Detect $0.0015/page or Document AI OCR $1.50/1k pages | ≈ ₹0.14 per page | [V] / [S] |
| LLM mapping, about 3k input + 0.8k output tokens, small model: Claude Haiku 5.5 ($0.10 / $0.50 per M tokens) | ≈ $0.0007 ≈ **₹0.07** | Price [S] from Anthropic's model price table (cached 2026-11-03); token count [EST] |
| Same with a mid model: Claude Sonnet 5.5 ($2 / $10 per M tokens) | ≈ $0.014 ≈ **₹1.3**. Sending the page as an image could double input tokens, giving ≈ ₹2–2.5. | [S] / [EST] |

**Conclusion [EST]:**
- API cost per report stays **under ₹3** even with a mid-tier model.
- The real costs are fixed: hosting, support, and handling new report formats.
- Per-report prices should therefore be set on value and the monthly minimum, not on API cost.
- Health data note: if an LLM API processes the data outside India, check DPDP Act 2023 obligations and Nirvana's client contracts. This may push toward an India-region deployment, which would change cost.

### 4d. What comparable B2B health offerings charge in India
- These are employee health **service** plans, not report-digitization software, so they are not direct comparables:
  - **Medifly Employee Care+:** Silver ₹299, Gold ₹499 (includes annual health check-up), Platinum ₹999 per employee per month [V] (https://mediflyhealthcare.com/employee-care).
  - **Onsurity:** wellness membership "starts at just ₹145 per month per employee" [V] (https://www.onsurity.com/employee-healthcare/corporate-wellness-program).
- Per-report or per-employee pricing for corporate screening-report digitization SaaS: **[NF]**.
- Per-employee price of corporate eye-screening camps in India: **[NF]**.

---

## 5. Recommendation

### 5a. Effort basis [EST]

Recommended scope, measured in person-weeks (pw). 1 PM = 4.33 pw.

| Workstream | Role | pw |
|---|---|---|
| Discovery, PRD freeze, analysis of the 20 sample reports, field-mapping spec | PM/BA + AI/ML | 1.0 |
| UI/UX: admin dashboard, two-panel review screen, Nirvana Care report template | Designer | 2.5 |
| Backend (FastAPI/Postgres/S3): auth, RBAC, session expiry, upload, duplicate detection (hash + identifiers), employee/company/screening models, approval, versioning, audit log, encryption | Full-stack | 4.0 |
| Frontend (Next.js): upload/status, PDF viewer + editable fields, missing/uncertain highlights, preview, approve, history | Full-stack | 4.0 |
| Extraction pipeline: text parse → OCR fallback → LLM with schema-constrained JSON; validation rules (R/L eye, nulls, notation preserved); confidence flags; accuracy eval harness on 20 samples | AI/ML | 4.0 |
| Branded PDF generation (WeasyPrint), file naming, disclaimer and attribution | Full-stack | 1.5 |
| DevOps: staging + production, CI/CD, TLS, secrets, backups, logging | DevOps | 1.5 |
| QA, UAT support, bug fixing | QA | 2.5 |
| Project management (across about 7 weeks) | PM | 1.5 |
| **Total** | | **≈ 22.5 pw ≈ 5.2 PM** |

**Internal cost [EST]** at the loaded tier-2 rates in §1a: about **₹3.5L–₹4.8L**.

### 5b. Three MVP price tiers (all **+18% GST**)

| | **Lean** | **Recommended** | **Premium** |
|---|---|---|---|
| **Price [EST]** | **₹4.75L – ₹5.5L** | **₹7.5L – ₹8.75L** (anchor about ₹8.25L) | **₹10.5L – ₹12.5L** |
| Effort | ~3.6 PM | ~5.2 PM | ~6.8 PM |
| Effective rate | ~₹1.3–1.5L/PM | ~₹1.45–1.7L/PM | ~₹1.55–1.85L/PM |
| Report formats supported | 1 (Forus Health) | 2 (Forus + one more partner format) | 3–4 formats |
| Design | Standard UI kit; 1 report template, 1 revision round | Custom dashboard and review UX; branded template, 2 revision rounds | Full design system; template variants per corporate client |
| Extraction quality work | Basic rules + LLM | Eval harness, per-field accuracy report on 20 UAT samples, confidence flags | Same + regression test set + prompt/version management |
| Security | RBAC, TLS, encrypted storage | + audit trail, version history, session policies, backups, access logs | + DPDP-aligned retention/consent logs, third-party VAPT (cost passed through at actuals), India-region deployment |
| Environments | Production only | Staging + production | Staging + production + IaC, monitoring and alerting |
| Phase-2 readiness | — | Multi-company data model | Multi-company model + HR read-only portal skeleton + email sharing |
| Warranty | 30 days | 60 days + 2 weeks of hypercare | 90 days + SLA |
| Handover | Source code + README | + admin guide, deployment runbook | + architecture docs, knowledge-transfer session |

**Logic:**
- **Lean** sits near the tier-3 band (₹3.5–8.5L) and keeps about a 1.4–1.5× margin over internal cost. Do not go lower: any cut below this means cutting scope, not rate.
- **Recommended** sits at the low end of the mid-tier "AI/ML-powered MVP" band (₹8–18L) and inside the tier-2 band (₹5–12L). It is competitive against metro agencies and still about 1.7–2.2× internal cost. That margin covers the extraction risk: the PRD target of ≥95% accuracy on formats that are not yet known.
- **Premium** prices the compliance and Phase-2 groundwork, which a healthcare/HR buyer may value.

**Terms to put in the quote [EST, informed by §3]:**
- **Payments:** 30% advance; 30% at design sign-off plus a working extraction demo; 30% at UAT sign-off; 10% at go-live, or 30 days after it.
- **Taxes:** "TDS as applicable", expected at 2% under s.393 (formerly s.194J), deducted on the pre-GST value.
- **Validity:** 30 days.
- **IP:** assigned on full payment. Pre-existing vendor components stay licensed.
- **Third-party costs:** cloud, OCR/LLM API and WhatsApp/BSP charges are outside the fee.
- **Change requests:** ₹1,200–1,800/h.
- **New report formats:** each new format after go-live is a fixed CR of about ₹25k–50k [EST] (mapping, rules, test set).
- **Accuracy target:** the ≥95% figure applies only to formats in the agreed test set.

### 5c. Phase 2 (bulk upload, email + WhatsApp sharing, HR/EHS dashboard) [EST]

**Effort:**

| Item | pw |
|---|---|
| Bulk upload queue with progress and error handling | 3 |
| Email with secure links | 1.5 |
| WhatsApp Business API via a BSP (templates, opt-in, delivery status) | 2.5 |
| HR/EHS dashboard (company-scoped logins, summaries, exports, authorization) | 5 |
| QA, DevOps and PM | 3 |
| **Total** | **≈ 15 pw ≈ 3.5 PM** |

**Price: ₹4.5L – ₹6.5L + GST.** WhatsApp messages are passed through at actuals (about ₹0.115 per utility message + GST [S], plus any BSP fee).

Phase 3 (analytics + full-body check-up reports) involves many new schemas and lab formats. Quote it only after Phase 2. It is likely **₹8L–15L+** [EST].

### 5d. Monthly AMC [EST]

- **Benchmark:** the 15–20% per year heuristic [S] applied to an ₹8.25L build gives about ₹1.25–1.65L a year, or **₹10k–14k a month**.
- **Proposed bands:**
  - **₹12k/month:** monitoring, security patches, bug fixes, up to 6 support hours.
  - **₹18k–20k/month:** up to 12 hours, plus prompt and rule tuning when partner formats drift, plus monthly backup and restore tests.
- Extra hours are billed at the CR rate.
- **Hosting**, either:
  1. **pass-through at actuals**, with the client owning the cloud account (simplest for IP and compliance), or
  2. **managed**: actuals plus a 10–15% management fee, or a fixed ₹8k–15k a month. The markup norm is [NF]. Small-MVP cloud spend is probably about ₹4k–10k a month [EST, not priced in the AWS calculator; verify].

### 5e. Alternatives if the client pushes back on the upfront fee [EST]

**Hybrid:**
- Build fee **₹4L–4.5L** + **₹15–20 per approved report** + a **monthly minimum of ₹30k–35k** that includes hosting, AMC and API costs.
- 24-month term. The vendor keeps the IP, with a buyout option of about ₹4–5L.
- Logic: the ~₹4L build discount has to come back over 24 months (≈ ₹17k/month), on top of AMC (≈ ₹12–15k) and hosting (≈ ₹5–8k). That is why the minimum is about ₹35k a month.
- This only works if volume is about 1,500–2,000 reports a month or more. **Get the volume number first.**

**Pure per-report SaaS:**
- **₹25–40 per report** with a minimum of ₹40k–60k a month, with no build fee.
- Only worth offering if the vendor intends to resell the platform to other screening providers.
- For reference, Nanonets' complex AI step alone is about ₹28 per run [V], and Parseur is about ₹9 per page [V]. Neither includes the review UI, branding or records.

---

## Open questions that change the price
1. **Volume:** reports per month, number of corporate clients, and how many distinct partner report formats exist today.
2. **Cloud:** whether the system runs in Nirvana Care's own cloud account or vendor-managed hosting, and whether data must stay in India (DPDP/contract).
3. Whether the client needs a third-party security audit (VAPT) before go-live.
4. **Template design:** who designs the branded report. A ready Nirvana brand kit lowers the design effort.

---

## Sources

**Opened (used for [V] items)**
- Indeed India salary pages:
  - https://in.indeed.com/career/software-developer/salaries
  - https://in.indeed.com/career/software-developer/salaries/Dehradun--Uttarakhand
  - https://in.indeed.com/career/full-stack-developer/salaries
  - https://in.indeed.com/career/machine-learning-engineer/salaries
  - https://in.indeed.com/career/ui-ux-designer/salaries
  - https://in.indeed.com/career/quality-assurance-engineer/salaries
  - https://in.indeed.com/career/devops-engineer/salaries
  - https://in.indeed.com/career/project-manager/salaries
- Agency rates and MVP prices:
  - Clutch India developers (partial): https://clutch.co/in/developers
  - Opsio rate cards: https://opsiocloud.com/in/blogs/it-outsourcing-pricing-india-rate-cards/
  - Wisemonk outsourcing costs: https://www.wisemonk.io/blogs/software-development-outsourcing-costs-in-india
  - Codingclave MVP cost India 2026: https://codingclave.com/blog/mvp-development-cost-india-2026
- IDP and OCR pricing:
  - Nanonets: https://nanonets.com/pricing
  - Docsumo: https://www.docsumo.com/pricing
  - Rossum: https://rossum.ai/pricing/
  - AWS Textract: https://aws.amazon.com/textract/pricing/
  - Parseur IDP pricing comparison (29 Sep 2026): https://parseur.com/blog/idp-pricing
  - Azure Document Intelligence (free tier only): https://azure.microsoft.com/en-us/pricing/details/ai-document-intelligence/
- GST and TDS:
  - Busy GST IT services table: https://busy.in/gst-rates/it-services/
  - Busy section 393 TDS guide: https://busy.in/tds/section-393-tds-on-professional-and-technical-fees-rates-threshold-due-dates-and-compliance-guide-for-tax-year-2026-27/
  - PIB, 57th GST Council recommendations (8 Oct 2026), via https://gstcouncil.gov.in/sites/default/files/2026-10/press_release_0.pdf
  - Khaitan & Co, 56th GST Council alert: https://www.khaitanco.com/sites/default/files/2025-09/Ergo%20-%2056th%20GST%20Council%20Meeting%20-%2004Sept2025.pdf
- Health plan comparables:
  - Medifly: https://mediflyhealthcare.com/employee-care
  - Onsurity: https://www.onsurity.com/employee-healthcare/corporate-wellness-program

**Secondary only (search snippets, or the page blocked fetching)**
- AmbitionBox full-stack salary (403)
- Glassdoor (403)
- Upwork India cost pages (403): https://www.upwork.com/hire/indian-web-developers/cost/
- GoodFirms India directory (403): https://www.goodfirms.co/research/country/top-software-developers/in
- Google Document AI pricing (did not render): https://cloud.google.com/document-ai/pricing
- Flexiple LLM salary: https://flexiple.com/salary/llm
- freelanceratesindia UI/UX calculator: https://freelanceratesindia.pages.dev/calculator/freelance-rate/ui-ux-designer
- AMC-percentage vendor blogs (devtechnosys.com and others)
- WhatsApp India rates (Free Press Journal, AiSensy)
- CBDT Circular 23/2017 summaries (cleartax, itatonline)
- incometaxindia.gov.in section 393 snippet
- INR rate news (hdfcsky.com)
- Claude API prices: Anthropic model price table bundled with the claude-api skill (cached 2026-11-03)
- Copyright-assignment commentary (law.asia, captain.legal)
