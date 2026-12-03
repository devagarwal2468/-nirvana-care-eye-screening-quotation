# Nirvana Care – Eye Screening Report System: technical approach and running costs

Research date: **2026-12-03**. Input: `source/PRD_v1.txt` (PRD v1.0, MVP Phase 1).
Labels: **[V]** = verified on the source page I opened (URL in Sources), **[S]** = secondary source (vendor blog, search snippet, third-party listing), **[EST]** = my estimate with reasoning, **[NF]** = not found.
FX: **₹93 / USD** [EST]. Basis: RBI reference rate 92.9318 on 02-Dec-2026 [S, MSEI mirror of RBI data], rounded up as a small buffer. All prices exclude GST. Indian invoices for cloud/API services normally carry 18% GST (or reverse charge on imported services) [EST]. Add it in the quote.

Important caveat: the sample Forus Health PDF is **not** in `source/`. Only the PRD is there. Everything below about the Forus layout comes from the PRD's description, so it has not been tested on the real file.

---

## 0. Bottom line (for the quote)

1. **Pipeline:** use the text layer plus a per-provider template parser as the primary read. Run a second, independent read for every report: a cheap LLM pass on digital PDFs, and OCR plus a vision LLM on scans. Reconcile the reads field by field and run deterministic clinical-format validators. The human review screen shows the conflicts. Never let the LLM be the only reader of SPH/CYL/AXIS.
2. **AI/OCR cost per report** [EST, token assumptions in §2.4]:
   - Blended (70% digital, 30% scans): ~₹1.1. That is ~₹1,100 per 1,000 reports and ~₹11,000 per 10,000.
   - LLM on every report (Sonnet-class primary plus Haiku-class cross-check): ~₹3.3. That is ~₹3,300 per 1,000 and ~₹33,000 per 10,000.
   - India-resident processing (Bedrock India): ~₹3.5 per report.
3. **Hosting, AWS Mumbai** [EST, built from [V] unit rates]:
   - Low volume (≤2k reports/month): ~₹6,000/month single-AZ, ~₹9,000 with a Multi-AZ database.
   - Medium volume (20k/month): ~₹27,000/month.
   - Add AI cost and 18% GST to both.
4. **Data residency:**
   - The Anthropic first-party API has no India region. Inference is "global" or "us", and data at rest is stored only in the US [V].
   - **Amazon Bedrock has an India geo profile** for Claude Sonnet 5 (`in.anthropic.claude-sonnet-5`) that routes only between Mumbai and Hyderabad [V].
   - Textract runs in Mumbai [V].
   - Document AI Form Parser runs in asia-south1, but OCR there is "Preview" [V].
   - Azure Document Intelligence is priced in Central India [V].
5. **Challenge these before quoting:**
   - the "95% accuracy" metric
   - the number of providers and layouts
   - multi-patient camp PDFs
   - handwriting
   - reuse of signature images
   - "PD" appears in the acceptance tests but not in the schema
   - who the data fiduciary is
   - whether Forus can export structured data (CSV/API) instead of PDFs (see §7).

---

## 1. Extraction pipeline design

### 1.1 Options compared

| Approach | Strengths | Weaknesses | Best for |
|---|---|---|---|
| **A. Text layer plus a deterministic template per provider** (PyMuPDF/pdfplumber word boxes, anchors such as "R"/"L", "SPH", "CYL") | Characters are exact in digital PDFs, so a sign or decimal is never misread. Free and fast (<1 s) [EST]. Explainable: a bounding box exists for every value. | One template per provider and layout version. Breaks silently if the layout shifts, which validators must catch. Useless on scans. | Forus and any other high-volume digital provider |
| **B. OCR engine** (Textract, Document AI, Azure Read/Layout, Tesseract) | Word-level confidence and bounding boxes. Form/table models return key-value pairs and cells. | Sign and decimal errors on small fonts are the classic failure: "+" dropped, "–" vs "-", "0.25" read as "025", ".75" losing its leading zero [EST, general OCR behaviour, no benchmark for refraction tables found]. Table models can merge R/L rows. | Scans, and as an independent second read |
| **C. Vision LLM with a JSON schema** (page image, optionally with the text layer; structured outputs) | Generalises to new layouts with no template. Understands labels such as "Pin-hole", "Unaided", "BCVA". Copes with skew and stamps. | Can **hallucinate plausible values** or "normalise" them (for example, write "-0.50" where the page shows "-0.5", or fill a blank ADD). No real per-field confidence: self-reported confidence is not calibrated [EST]. Costs per call. Data leaves the server. | Unknown or new layouts, scans, and a second opinion on digital PDFs |

**Recommendation: A, then a second read (B or C), then reconciliation and validators.** For dense SPH/CYL/AXIS tables:
- **Digital PDF:** the text layer is the most accurate source by construction, because it holds the exact glyphs. The remaining risk is *mapping*, not *reading*: a value in the wrong column or under the wrong eye. A cheap LLM cross-check catches mapping errors, and so do anchor rules in the template.
- **Scanned PDF:** no single engine is safe. Use two independent reads: OCR word boxes, plus a vision LLM given a **high-resolution crop of the refraction table**. Treat any disagreement as "uncertain".
- I found **no public benchmark** comparing OCR and vision LLMs on refraction tables [NF]. Measure it on the client's own samples (§7).

### 1.2 Proposed flow

1. **Ingest:** compute a SHA-256 for duplicate detection (FR-02), count pages, and enforce the 10 MB limit. Store the original in S3 with SSE-KMS.
2. **Classify:**
   - Does the PDF have a usable text layer? Check the characters per page and the share of dictionary words.
   - Which provider and layout is it? Fingerprint on keywords (for example "Forus") plus anchor positions.
   - Does it hold one patient or many? A camp export may hold many (see §7).
3. **Read 1, primary:**
   - Known template: the deterministic parser.
   - Unknown layout or scan: OCR (Textract `DetectDocumentText`, or Document AI OCR, ~₹0.14/page) followed by an LLM that maps the text to the schema.
4. **Read 2, independent:**
   - Digital PDF: a Haiku-class LLM (or Gemini Flash-Lite) receives the text layer plus the page image and returns the JSON schema.
   - Scan: a Sonnet-class vision LLM receives the full page image **plus a high-resolution crop of the refraction and VA tables**.
   - Claude 4.7+ models accept images up to 2,576 px on the long edge (max 4,784 visual tokens) [V]. However, PDFs sent *as PDFs* have their page images capped at 1,568 visual tokens [V]. So render the crop yourself with PyMuPDF at about 300 dpi and send it as an image.
5. **Prompt and schema rules:**
   - Every clinical value is a **string copied verbatim** ("+1.25", "-0.75", "6/9P", "N6", "NPL"), with `null` for blank.
   - The model is told never to infer, round, convert or fill a value.
   - The backend parses numerics separately, so `raw` and `parsed` are both stored (PRD: "preserve original notation").
   - Use structured outputs (`output_config.format`, or strict tools). The old `output_format` parameter is deprecated [V, Anthropic docs, via the claude-api skill].
6. **Reconcile each field:**
   - Both reads agree, after whitespace and Unicode-minus normalisation only: **agreed**.
   - The reads differ: **conflict** (red, must be edited or confirmed).
   - Only one read has a value: **uncertain** (amber).
   - Both are blank: **null** ("Not recorded").
7. **Validators** (§1.3) can only *add* flags. They never change values.
8. **Review UI (FR-04):**
   - Each field shows its source crop: highlight the bounding box from read 1 or the OCR result.
   - R and L appear side by side, visually separated, with the eye labels repeated in the edit form.
   - Mandatory explicit confirmation of patient name, date, both eyes' SPH/CYL/AXIS/ADD, and every red field.
9. **Approve:** freeze the JSON and store the template version and model IDs. Render the PDF (WeasyPrint), store its hash, and write the audit log.
10. **Latency:**
    - Deterministic parse: <1 s.
    - OCR sync, one page: a few seconds [EST].
    - Sonnet-class call (~9k tokens in, ~1.5k out): about 10–30 s at low effort [EST].
    - So the PRD's 60 s target is realistic. Run the work in a background worker queue and update the UI by polling or SSE.

### 1.3 Field validators and clinical ranges (sources checked)

| Field | Rule (warn, do not reject) | Source status |
|---|---|---|
| AXIS | Integer **1–180**. A horizontal axis is recorded as 180, and 0 is equivalent to 180. Present only when CYL is non-zero. | [S] AAO page (via search snippet; direct fetch returned 403): "written in degrees between 1 and 180". [V] Wikipedia: "a horizontal axis is recorded as 180". [S] All About Vision: AXIS appears only with CYL. Forus 3nethra aberro axis spec "0° to 180° (1° increment)" [S, listing via search snippet; direct fetch 403]. |
| SPH | Signed decimal matching `^[+-]?\d{1,2}\.\d{2}$`. Flag a missing sign on a non-zero value. Device range about ±15 D or wider. | ISO 10342 (eye refractometers) range −15 D to +15 D sphere [S, third-party catalog summary]. Prescriptions outside it exist (high myopia), so warn, never reject. |
| CYL | Signed decimal. The sign convention depends on the device/provider (minus-cylinder is common among optometrists [V, Wikipedia]). Flag mixed signs between eyes. ISO 10342 cylinder range 0–6 D [S]. | Allow both conventions. Never transpose; store as printed. |
| Step size | 0.25 D steps are the common convention, but I **could not verify** this in a primary standard [NF]. Some autorefractors may output finer steps [EST]. | Make it configurable per provider. A value off the step is an amber flag, not an error. |
| ADD | Positive, roughly +0.75 to +3.50 | [NF] for a primary standard. A research paper classifies presbyopia as mild <+1.25, moderate +1.25 to +2.00, advanced >+2.00 add [S, Springer s40123-021-00410-w]. Treat +0.50 to +4.00 as the soft range [EST]. Blank means null (PRD). |
| Distance VA | Snellen metric `6/x` (6/5, 6/6, 6/9, 6/12, 6/18, 6/24, 6/36, 6/60) with an optional "P"/partial suffix. Also allow 20/x, "CF", "HM", "PL", "NPL". | 6/6 is normal on a 6 m Snellen chart [S, NCBI Bookshelf/PMC via search]. The vocabulary list is [EST]. |
| Near VA | N-notation `N5, N6, N8, N10, N12, N14, N18, N24, N36, N48` | N-notation is the UK/India-style near test. Below N6 at 40 cm counts as near impairment [S, Wikipedia-derived page and PMC review via search]. |
| Pin-hole | Same vocabulary as distance VA, plus "NIL"/"No improvement" | [EST] |
| Colour vision | Store the free-text result exactly. Scores look like "x/y" (for example Ishihara plates) [EST]. Never map them to "normal"/"deficient" unless the source says so. | PRD rule |
| Cross-field (soft) | R and L SPH differ by more than 3 D: warn about anisometropia *or* a possible R/L swap. Corrected VA worse than uncorrected: warn. Age vs ADD (ADD present at age <35: warn). | [EST]. These are prompts for the reviewer, **not** clinical interpretation. |

**Confidence score per field** [EST, design]:
- Start from the agreement state (agreed / conflict / single).
- Lower it for each validator flag.
- Lower it for OCR word confidence below about 90%.
- Lower it when the field lies in an OCR region with low average confidence.
- Do **not** use the LLM's self-reported confidence as a score.

Store the reason codes, so the review UI can say *why* a field is amber.

---

## 2. Unit prices for OCR and LLM (US-dollar list prices, 2026-12-03)

### 2.1 OCR / document APIs (per 1,000 pages)

| Service | SKU | USD / 1,000 pages | ₹ / page | Region note | Label |
|---|---|---|---|---|---|
| Google Document AI | Enterprise Document OCR | $1.50 (1k–5M; first 1,000 free); $0.60 above 5M | 0.14 | asia-south1: OCR v2.1.1 **Preview only** | [V] |
| Google Document AI | Form Parser | $30 (≤1M); $20 above | 2.79 | Form Parser is available in asia-south1 | [V] |
| Google Document AI | Layout Parser | $10 | 0.93 | Not listed for asia-south1 | [V] |
| Google Document AI | Custom Extractor (GenAI) | $30 (≤1M) | 2.79 | asia-south1: v1.5 only, no fine-tuning | [V] |
| AWS Textract | DetectDocumentText | $1.50 (≤1M); $0.60 above | 0.14 | Page shows US West (Oregon). Mumbai endpoint exists; Mumbai price not shown | [V] rate, [NF] Mumbai rate |
| AWS Textract | AnalyzeDocument Tables / Forms / Forms+Tables | $15 / $50 / $65 | 1.40 / 4.65 / 6.05 | Same | [V] |
| AWS Textract | Queries | $15 | 1.40 | Same | [V] |
| Azure Document Intelligence | Read | $1.50 (0–1M); $0.60 above | 0.14 | **Central India** retail price | [V] |
| Azure Document Intelligence | Layout / prebuilt | $10 | 0.93 | Central India | [V] |
| Azure Document Intelligence | Custom extraction / custom generative | $30 | 2.79 | Central India | [V] |
| Azure Document Intelligence | Add-ons (high-res etc.) / query fields | $6 / $10 | 0.56 / 0.93 | Central India | [V] |
| Tesseract | Self-hosted | $0 (CPU time only) | ~0 | Runs on the app server | [EST] |

Takeaways:
- Plain OCR costs the same on all three clouds (~₹0.14/page).
- "Forms" and "Form Parser" cost 7–45x more. They are not needed when a template or LLM does the mapping.

### 2.2 LLM APIs (per 1M tokens, standard tier)

| Provider / model | Input | Output | Batch | Label |
|---|---|---|---|---|
| Anthropic **Claude Sonnet 5.5** | $2.00 | $10.00 | $1 / $5 | [V] |
| Anthropic Claude Sonnet 5 | $2.00 | $10.00 | $1 / $5 | [V] |
| Anthropic **Claude Haiku 5.5** (prompt ≤100k tokens) | $0.10 | $0.50 | $0.05 / $0.25 | [V] |
| Anthropic Claude Haiku 4.5 | $1.00 | $5.00 | $0.50 / $2.50 | [V] |
| Anthropic Claude Opus 5.5 | $4.00 | $20.00 | $2 / $10 | [V] |
| Anthropic US-only inference (`inference_geo: "us"`) | 1.1x | 1.1x | | [V] |
| **Bedrock, India geo, Claude Sonnet 5** (`in.anthropic.claude-sonnet-5`) | $2.20 | $11.00 | | [S] (third-party listings). Consistent with Anthropic's statement that Bedrock regional endpoints carry a 10% premium [V]. Confirm on the AWS pricing page. |
| Google **Gemini 3.8 Flash** | $0.75 (**$1.50 from 1 Jan 2027**) | $3.75 ($7.50 from 2027) | 50% | [V] |
| Google Gemini 3.5 Flash-Lite | $0.30 | $2.50 | 50% | [V] |
| Google Gemini 3.1 Flash-Lite | $0.25 | $1.50 | 50% | [V] |
| Google Gemini 3.1 Pro Preview | $2.00 | $12.00 | 50% | [V] |
| OpenAI gpt-6.1-sol / gpt-6.2-sol | $2.00 | $10.00 | 50% | [V] |
| OpenAI gpt-6.1-terra | $1.00 | $5.00 | 50% | [V] |
| OpenAI gpt-6-luna | $0.10 | $0.50 | 50% | [V] |
| OpenAI gpt-5.4-mini | $0.75 | $4.50 | 50% | [V] |
| OpenAI regional processing (data residency) | +10% uplift | | | [V] |

Image tokens:
- **Claude:** at most 1,568 visual tokens on standard-tier models, and up to 4,784 (2,576 px) on Claude 4.7+ models. A 2000×1500 image costs 3,888 tokens on the high-resolution tier [V]. PDF pages sent as PDFs cost "1,500–3,000 text tokens per page" plus an image capped at 1,568 tokens [V].
- **Gemini 3/4:** an image costs 1,120 tokens by default (2,240 at `ultra_high`). A PDF page costs 560 tokens plus the native text [V].

### 2.3 Thinking-token note
Claude Sonnet 5.5 cannot fully disable thinking (`{type:"disabled"}` returns 400). Use `effort: "low"` or `thinking: {type:"between_tools"}` [V, claude-api skill reference]. Thinking tokens are billed as output. The output budget below (1,500 tokens) assumes low effort [EST].

### 2.4 Cost per report (one-page report) [EST]
Assumed tokens for a vision LLM call:
- system prompt plus schema: 1.5k
- text layer: 2k
- full page image: about 3.9k (high-res)
- table crop: about 1.6k
- total input ≈ **9,000 tokens**; output (JSON plus low-effort thinking) ≈ **1,500 tokens**.

Gemini uses fewer image tokens, about 6,000 input. Prompt caching of the 1.5k system prompt would trim another ~10% and is ignored here.

| Configuration | USD / report | ₹ / report | ₹ / 1,000 | ₹ / 10,000 |
|---|---|---|---|---|
| Claude Sonnet 5.5, one vision call | 0.0330 | 3.07 | 3,070 | 30,700 |
| Claude Sonnet 5.5 with US-only inference | 0.0363 | 3.38 | 3,380 | 33,800 |
| Bedrock India Sonnet 5 ([S] price) | 0.0363 | 3.38 | 3,380 | 33,800 |
| Claude Haiku 5.5, one call | 0.00165 | 0.15 | 150 | 1,500 |
| Gemini 3.8 Flash, one call (2026 price) | 0.0101 | 0.94 | 940 | 9,400 |
| Gemini 3.8 Flash, one call (**2027 price**) | 0.0203 | 1.88 | 1,880 | 18,800 |
| Claude Opus 5.5, one call (not needed) | 0.066 | 6.14 | 6,140 | 61,400 |
| **Pipeline A: LLM on every report** (Sonnet 5.5 primary + Haiku 5.5 cross-check + OCR on 30% scans) | 0.0351 | **3.26** | **3,260** | **32,600** |
| **Pipeline B: deterministic-first** (70% digital Forus-type: template + Haiku 5.5 check; 30% scans/unknown: OCR + Sonnet 5.5 + Haiku 5.5) | 0.0120 | **1.12** | **1,120** | **11,200** |
| **Pipeline C: India-resident** (Bedrock India Sonnet 5 + Textract Mumbai OCR as second read) | 0.0378 | **3.52** | **3,520** | **35,200** |

Add about 20% headroom for retries and re-extraction after a template change [EST]. In every scenario, AI cost is **small next to hosting and human review time**. At ₹1–4 per report, one minute of a reviewer's time costs more than the AI.

---

## 3. Hosting in India for health data

### 3.1 Unit prices checked

| Item | Price | Label |
|---|---|---|
| AWS EC2 Mumbai, on-demand Linux, per hour | t4g.small $0.0112 · t4g.medium (2 vCPU/4 GiB) $0.0224 · t4g.large (2/8) $0.0448 · t3.medium $0.0448 · m7g.large $0.0583 | [V] AWS price JSON |
| AWS RDS PostgreSQL Mumbai, per hour | db.t4g.micro $0.021 (Multi-AZ $0.042) · db.t4g.small $0.042 (MAZ $0.084) · db.t4g.medium $0.084 (MAZ $0.167) · db.m7g.large $0.240 (MAZ $0.479) | [V] AWS price JSON |
| AWS S3 Standard Mumbai | $0.025/GB-month (first 50 TB) · PUT $0.005/1k · GET $0.0004/1k | [V] AWS price JSON |
| AWS Lightsail (Mumbai has half the transfer allowance) | 4 GB instance $24/month · managed DB 2 GB $30 (HA $60; **the 1 GB plan has no encryption**) · object storage 100 GB $3 | [V] |
| AWS SES | $0.10 per 1,000 emails · attachments $0.12/GB · available in Mumbai and Hyderabad (no SMTP endpoint in Hyderabad) | [V] |
| RDS gp3 storage, EBS, public IPv4 ($0.005/hr), ALB, KMS ($1/key) | Mumbai rates not fetched | [EST] |
| Azure Central India | B2s VM $0.0448/hr · PostgreSQL Flexible B1ms $0.0245/hr | [V] retail prices API |
| GCP Mumbai/Delhi (Compute Engine, Cloud SQL) | Not fetched: the pricing pages are JS-rendered and the Billing Catalog API needs a key | [NF] |
| DigitalOcean (has a BLR1 Bangalore datacenter) | Droplet 4 GB/2 vCPU $24 · managed PostgreSQL 2 GiB $30.45, 4 GiB $60.90 · backups +20% (weekly) / +30% (daily). BLR1-specific price not stated | [V] |
| E2E Networks (Indian, Delhi NCR + Chennai, INR billing) | C3.8GB (4 vCPU/8 GB/100 GB NVMe) ₹3,422/month · E1LC-2.6GB ₹894/month · EOS object storage ₹625 flat up to 250 GB, then ₹2.5/GB · CDP backup ₹900/month + ₹2.5/GB · DBaaS price | [V] for listed items, [NF] for DBaaS |

### 3.2 MVP monthly estimate: AWS Mumbai (recommended default) [EST, built from the [V] rates above]
Assumptions:
- 730 hours per month.
- ~1 MB stored per report (original plus generated PDF).
- One app server runs Next.js, FastAPI, the worker and WeasyPrint, behind Caddy/Nginx with Let's Encrypt.

| Component | Low (≤2,000 reports/month) | Medium (20,000 reports/month) |
|---|---|---|
| App/worker compute | 1× t4g.medium $16.4 | 2× t4g.large $65.4, plus ALB ~$22 |
| Disk, IPv4 | ~$8 | incl. |
| PostgreSQL | db.t4g.small single-AZ $30.7 (or Multi-AZ $61.3) + storage ~$3–5 | db.t4g.medium Multi-AZ $121.9 + 100 GB ~$26 |
| S3 + KMS | ~$1.5 (year 1: about 24 GB) | ~$7 (about 240 GB after a year) |
| Queue/cache (SQS, or Redis optional) | ~$0 | ~$15 |
| Monitoring and logs (CloudWatch alarms, uptime check, Sentry free tier) | ~$5 | ~$20 |
| Backups (automated RDS backups + S3 versioning/cross-region copy) | incl. | ~$10 |
| SES email | $0.2 | $2 |
| **Infra total** | **~$64 ≈ ₹6,000** (Multi-AZ: ~$97 ≈ ₹9,000) | **~$290 ≈ ₹27,000** |
| AI/OCR (Pipeline B / A) | ₹2,200 / ₹6,500 | ₹22,400 / ₹65,200 |
| Domain (₹800–1,500/year) | ~₹100 | ~₹100 |
| **All-in, before GST** | **~₹8,300–15,600** | **~₹49,500–92,300** |

PRD target of 99.5% uptime:
- 99.5% allows about 3.6 h of downtime per month. A single app instance plus a Multi-AZ database meets it at low volume [EST].
- Single-AZ RDS is cheaper but means minutes to hours of downtime during an AZ event [EST].

Cheaper alternatives:
- **Lightsail Mumbai:** about $24 + $30 + $3 ≈ $57 ≈ ₹5,300 [EST]. It is simpler but has fewer IAM, KMS and audit controls.
- **E2E:** about ₹3,422 + ₹625 + ₹900 + a DB on a second node ≈ ₹6–8k [EST]. INR billing and Indian data centres, but you manage PostgreSQL yourself.
- **DigitalOcean BLR1:** about $24 + $30.45 + $5 + $4.8 ≈ $64 ≈ ₹6,000 [EST]. Not cheaper than AWS here.

Savings from the cheaper hosts are only ₹1–3k per month. **AWS Mumbai is the better default**: it offers KMS, CloudTrail audit, Bedrock India and Textract in the same region and account.

### 3.3 Data residency of LLM/OCR providers (relevant to DPDP)

| Provider | India processing? | Label |
|---|---|---|
| Anthropic API (first-party) | **No.** `inference_geo` accepts only "global" or "us". Workspace geo (data at rest) is only "us". | [V] |
| Amazon Bedrock, Claude | **Yes:** `in.anthropic.claude-sonnet-5`, called from ap-south-1 or ap-south-2, routes only to Mumbai and Hyderabad. No in-region single endpoint; geo and global profiles only. AWS says to verify destinations with `GetInferenceProfile`. An AWS blog also mentions Opus 5 and Haiku 4.5 India profiles. | [V] Sonnet 5 model card; [S] other models |
| AWS Textract | Mumbai endpoint (AnalyzeDocument 5 TPS default) | [V] |
| Google Document AI | asia-south1 for Form Parser and custom extractor (v1.5). OCR in asia-south1 is Preview. | [V] |
| Vertex AI Gemini | asia-south1 is listed, but per-model availability and in-region ML-processing guarantees were not confirmed. "Endpoints don't guarantee data residency or in-region ML processing" unless the model is listed on the data-residency page. | [V] quote; [NF] model list |
| Azure Document Intelligence | Central India pricing exists | [V] |
| OpenAI | Regional processing at +10%; India region availability not found | [V] uplift; [NF] India |

**DPDP context** [S]:
- The DPDP Rules 2025 were notified in Nov 2025 (PIB gives both 13 and 14 Nov), with a phased **18-month** roll-out to about **13 May 2027**.
- The Act allows cross-border transfer except to countries the government restricts by notification.
- So India-region LLM processing is **not strictly mandated** by DPDP today. Corporate clients' contracts or InfoSec policies may still demand it [EST].
- Give the quote two options: standard (Anthropic API or Gemini, cheapest) and India-resident (Bedrock India plus Textract Mumbai, about +10% AI cost).
- Get legal review. This is not legal advice.

---

## 4. Phase 2 sharing: WhatsApp and email

**WhatsApp Business Platform (Cloud API)** [V, Meta docs]:
- Billing is per message since 1 Jul 2025, charged only for delivered business-initiated messages.
- Categories: marketing, utility, authentication (templates), and service.
- From **1 Oct 2026**, Meta charges service messages and utility messages sent inside the 24-hour customer-service window. Service messages get **1,000 free per phone number per month**.
- INR billing for India launched 1 Jan 2026.
- On 1 Jan 2027, USD rates for India decrease while **INR rates stay unchanged**.

India INR rates, per message, excluding 18% GST [S]. These come from vendor pages quoting Meta's INR rate card. I could not open Meta's own rate card because the page is JS-rendered.

| Category | Rate |
|---|---|
| Marketing | ₹0.8631 |
| **Utility** | **₹0.1150** |
| Authentication | ₹0.1150 |
| Authentication-international | ₹2.4971 |
| Service | ₹0.1150 after the free 1,000 |

Volume discounts on utility above 25M messages per month do not matter at this scale.

One vendor page says utility inside the window is "free", which conflicts with Meta's own doc. Trust Meta.

Example: a "your report is ready" utility template sent to 2,000 employees costs about ₹230 + GST per month [EST]. BSP platform fees, if a BSP is used instead of the direct Cloud API, are extra: one vendor quotes about ₹1,580/month [S]. Design note: send a **secure expiring link** rather than the PDF as an attachment (PRD privacy section) [EST].

**Email:**
- Amazon SES costs $0.10 per 1,000 emails, in Mumbai [V]. 2,000 emails is about ₹19; 20,000 is about ₹186.
- The SES sandbox quota is 200 emails/24 h until production access is requested [V].

---

## 5. PDF generation: WeasyPrint vs headless Chromium

| | WeasyPrint (v70 docs) | Headless Chromium (Playwright) |
|---|---|---|
| CSS Paged Media | Full draft support including **@page margin boxes** and page counters (known limitations) [V] | @page margin boxes since **Chrome 131** [S, Chrome dev blog]. Also header/footer templates. |
| Layout engine | Own engine; flex/grid support is less complete than browsers [EST] | Same as the browser, so the preview matches exactly |
| JavaScript | Not executed; render charts server-side as SVG [EST, known limitation, not stated on the page fetched] | Full JS, so JS charts work |
| Archival / accessibility | **PDF/A-1b/2b/3b and PDF/UA** output supported (validate it yourself) [V]. Fonts embedded and subset [V]. Attachments supported [V]. | No native PDF/A [EST] |
| Ops | Pure Python plus Pango; small memory; deterministic; easy in FastAPI | Ships a ~150+ MB browser; more RAM per render; needs sandboxing and process pooling [EST] |
| Risk | Rendering quirks with complex CSS | Heavier, and a larger security surface if HTML ever contains user-supplied content |

**Recommendation:** use **WeasyPrint** for a one- or two-page static branded medical report. Two reasons: PDF/A suits long-term health records, and it has a smaller ops footprint.
- Show the *rendered PDF itself* in the preview step (FR-06) so preview and output are identical.
- Version the template, and store `template_version` plus the PDF SHA-256 with each approval.
- Embed Devanagari fonts now if Hindi is likely later [EST].

---

## 6. Forus Health: what can be verified about the report format

- Forus Health is in **Bengaluru** (8, 27th Cross, Banashankari 2nd Stage, 560070) [V, forushealth.com]. It was founded in 2010 by K. Chandrasekhar [S, NITI Aayog Frontier Tech page, which says it does not validate the content].
- Products [V]:
  - **3nethra aberro, 3nethra specto, 3nethra bio** (refraction and myopia management)
  - 3nethra classic+/HD, flora, pico, ultima (retinal imaging)
  - 3nethra neo (neonatal)
  - Software platforms **FH TeleCare, FH TeleEye, FH TeleOpticals, FH eyepal**
  - a **"Corporate Eye Screening"** service
- 3nethra aberro axis spec: 0°–180° in 1° steps [S, retailer listing via search; direct fetch blocked].
- One study gives 3nethra autorefractor limits of agreement of about ±1.75 D against subjective refraction [S, journal PDF via search]. That accuracy question belongs to the clinical data, not to the extraction software. It is a reason for the "do not imply Nirvana Care performed the test" rule.
- **No public sample, template or field layout of a Forus screening report was found** [NF].
- Inference [EST]: Forus runs a corporate-screening service on its own SaaS platforms. The sample PDF is therefore probably **software-generated, so it has a text layer**, which favours Pipeline B. It also raises the question of whether Forus can supply **CSV/JSON export or API access**, which would remove most extraction risk. Ask before quoting.

---

## 7. Risks, gaps, and PRD items to challenge before quoting

| # | Issue | Why it matters | Suggested handling / quote assumption |
|---|---|---|---|
| 1 | **"≥95% field accuracy" is undefined** | 95% of ~40 fields is ~2 wrong fields per report. One wrong SPH sign is a clinical error. There is no stated test set, unit (field vs report) or treatment of blanks. | Define it as **exact match per field** on a frozen, labelled test set of real reports (≥50 per layout, separate from the 20 UAT reports), reported per field group. Add **0 uncaught critical-field errors after human review** in UAT, plus "% reports needing no edits" and median review time. |
| 2 | **Number of providers and layouts** unknown ("configurable templates") | Each layout needs a template, test samples and maintenance | Quote **Forus (one layout) in the MVP**. Price each additional layout as a change request (template + 20 samples + tests). |
| 3 | **Multi-patient PDFs** (camp exports) | Splitting and patient segmentation is a different problem. Risk 35: "another patient's information". | Ask for real camp files. MVP = one patient per PDF; bulk = Phase 2 (the PRD already says so). |
| 4 | **Handwritten reports** | Vision LLMs and OCR are unreliable on handwritten numerals and signs [EST] | Declare handwritten reports **out of scope / manual entry** in the MVP. Offer manual-entry mode on the same review screen. |
| 5 | **Signature images** | Copying an optometrist's signature onto a Nirvana-branded report can look like the optometrist signed *that* document. This is a legal and consent issue (PRD: "do not fabricate"). | Default: print "Signed original on file", reference the source document ID, and link to the original. Reproduce the signature image only with written consent from Forus or the optometrist. |
| 6 | **PD** appears in acceptance test 29 but not in the schema | Scope gap | Add `pd` (nullable) or drop it from the tests |
| 7 | Employee matching | Employee ID may be missing or mistyped. Name and mobile matches are risky. | Exact employee ID within a company. Otherwise the admin selects or creates the employee. No fuzzy auto-merge. |
| 8 | **Data fiduciary and consent** | Who collects consent: the corporate client, Nirvana or Forus? Is an LLM vendor a data processor? | Needs a DPA chain and a consent record per screening. Quote India-resident AI as an option. |
| 9 | Retention and deletion policy "defined" but not specified | Affects storage and legal holds | Ask the client. Assume 7 years [EST]; it is configurable. |
| 10 | Employee and HR access | Personas include employees and HR, but the MVP is admin-only | Confirm: MVP = admin/reviewer only. Employee portal = Phase 2. |
| 11 | Reviewer qualification | 100% human verification by whom? An admin or an optometrist? | Ask. This affects liability wording on the report. |
| 12 | Source attribution or white-labelling | Forus contract terms may require their name or logo | Get the Forus agreement terms |
| 13 | OCR/LLM silent template drift | The provider changes its layout and the parser maps wrongly but plausibly | Layout fingerprint plus validators plus the second read. Alert when the conflict rate spikes. |
| 14 | LLM vendor changes (model retirement, price change, e.g. Gemini 3.8 Flash doubles on 1 Jan 2027) [V] | Running costs and behaviour drift | Abstract the provider. Pin model IDs. Keep a regression test set and re-run it on every model change. |
| 15 | 6-week timeline with "at least 20 sample reports" | 20 samples cannot show 95% with confidence, and template work depends on getting samples | Make sample delivery a **client dependency in week 1**. |

---

## Sources (opened 2026-12-03 unless noted)

**Pricing**
- Anthropic pricing: https://platform.claude.com/docs/en/about-claude/pricing [V]
- Anthropic data residency: https://platform.claude.com/docs/en/manage-claude/data-residency [V]
- Anthropic vision (image tokens): https://platform.claude.com/docs/en/build-with-claude/vision [V]
- Anthropic PDF support (tokens per page): https://platform.claude.com/docs/en/build-with-claude/pdf-support [V]
- Gemini API pricing: https://aistudio.google.com/docs/pricing (redirect from ai.google.dev/gemini-api/docs/pricing) [V]
- Gemini media resolution tokens: https://ai.google.dev/gemini-api/docs/media-resolution.md.txt [V]
- OpenAI API pricing: https://developers.openai.com/api/docs/pricing [V]
- Google Document AI pricing: https://cloud.google.com/document-ai/pricing [V]
- Document AI regions: https://docs.cloud.google.com/document-ai/docs/regions [V]
- Vertex AI locations: https://docs.cloud.google.com/vertex-ai/generative-ai/docs/learn/locations [V]
- Vertex AI data residency: https://cloud.google.com/vertex-ai/generative-ai/docs/learn/data-residency [S, search results only]
- AWS Textract pricing: https://aws.amazon.com/textract/pricing/ [V]
- AWS Textract endpoints and quotas: https://docs.aws.amazon.com/general/latest/gr/textract.html [V]
- Azure retail prices API (Central India, Document Intelligence, PostgreSQL, VMs): https://prices.azure.com/api/retail/prices [V]
- AWS EC2 Mumbai price JSON: https://b0.p.awsstatic.com/pricing/2.0/meteredUnitMaps/ec2/USD/current/ec2-ondemand-without-sec-sel/Asia%20Pacific%20(Mumbai)/Linux/index.json [V]
- AWS RDS PostgreSQL price JSON: https://b0.p.awsstatic.com/pricing/2.0/meteredUnitMaps/rds/USD/current/rds-postgresql-ondemand.json [V]
- AWS S3 price JSON: https://b0.p.awsstatic.com/pricing/2.0/meteredUnitMaps/s3/USD/current/s3.json [V]
- AWS Lightsail pricing: https://aws.amazon.com/lightsail/pricing/ [V]
- AWS SES pricing: https://aws.amazon.com/ses/pricing/ [V]
- AWS SES endpoints and quotas: https://docs.aws.amazon.com/general/latest/gr/ses.html [V]
- Bedrock Claude Sonnet 5 model card (India geo profile): https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-anthropic-claude-sonnet-5.md [V]
- Bedrock inference profiles: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles-support.md [V]
- AWS blog, Claude India in-country inference: https://aws.amazon.com/blogs/machine-learning/amazon-bedrock-expands-claude-model-availability-to-india-cross-region-inference/ [S, body not retrievable]
- Bedrock India Sonnet 5 price, third party: https://www.requesty.ai/models-new/bedrock/claude-sonnet-5-ap-south-1 and https://www.getmaxim.ai/bifrost/llm-cost-calculator/provider/bedrock/model/in.anthropic.claude-sonnet-5.md [S, search snippets]
- DigitalOcean Droplets: https://www.digitalocean.com/pricing/droplets [V]
- DigitalOcean managed databases: https://www.digitalocean.com/pricing/managed-databases [V]
- E2E Networks pricing: https://www.e2enetworks.com/pricing.md [V]

**WhatsApp**
- Meta pricing docs: https://developers.facebook.com/docs/whatsapp/pricing and https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing.md [V]
- India INR rates: https://chatmaxima.com/whatsapp-api-pricing/india/ [S]
- Agreeing figures: https://whautomate.com/whatsapp-business-api-pricing-india, https://www.wati.io/blog/whatsapp-api-pricing-guide, https://www.freepressjournal.in/tech/how-much-does-india-have-to-pay-for-whatsapp-messages-from-october-1 [S, search snippets]

**FX**
- RBI reference rate (MSEI mirror): https://www.msei.in/markets/Currency/Historical-Data/RBIReferenceRateArchives.aspx [S]

**DPDP**
- PIB release: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190014 [S, search snippet]
- PIB explainer PDF: https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf [S]
- AZB & Partners, phased roll-out: https://www.azbpartners.com/bank/indias-digital-personal-data-protection-act-phased-rollout-and-key-compliance-milestones/ [S]

**PDF generation**
- WeasyPrint API reference v70: https://doc.courtbouillon.org/weasyprint/stable/api_reference.html [V]
- Chrome print margins: https://developer.chrome.com/blog/print-margins [S, search]

**Clinical conventions**
- AAO, how to read an eyeglass prescription: https://www.aao.org/eye-health/tips-prevention/how-to-read-eyeglasses-prescription [S, 403 on fetch; snippet]
- Eyeglass prescription: https://en.wikipedia.org/wiki/Eyeglass_prescription [V]
- All About Vision, glasses prescription: https://www.allaboutvision.com/en-au/eyeglasses/glasses-prescription/ [S]
- ISO 10342:2010 catalog summary: https://standards.iteh.ai/catalog/standards/iso/e7a17798-bc77-4f9e-97b4-7b2ccde56c8a/iso-10342-2010 [S]
- Presbyopia severity by add power: https://link.springer.com/article/10.1007/s40123-021-00410-w [S]
- EyeWiki, Presbyopia: https://eyewiki.aao.org/Presbyopia [V, no add ranges]
- Near VA, N-notation: https://www.wikiwand.com/en/Near_visual_acuity and https://pmc.ncbi.nlm.nih.gov/articles/PMC8115704 [S]

**Forus Health**
- Company website: https://www.forushealth.com/ [V]
- NITI Aayog Frontier Tech page: https://frontiertech.niti.gov.in/story/low-cost-ai-based-ophthalmic-diagnostics-the-case-of-3nethra/ [V, self-submitted content]
- 3nethra aberro listing: https://www.medikabazaar.com/products/forus-health-auto-refractometer [S, 403 on fetch]
- 3nethra autorefractor study: https://distantreader.org/stacks/journals/jovr/jovr-12314.pdf [S, search snippet]

**Not verified and still open:**
- A primary standard for 0.25 D steps and the ADD range
- Meta's own INR rate card
- Bedrock India price on the AWS page
- GCP Mumbai/Delhi prices
- E2E DBaaS price
- Gemini per-model asia-south1 residency
- The actual Forus sample PDF
