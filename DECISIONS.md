# DECISIONS — Nirvana Care quotation

- D1 (2026-12-03): Saara kaam ek folder `~/nirvana_care_quotation` me. Research Opus agents se (owner ne "sabse ache models" bola): 01 technical + running cost, 02 India compliance (DPDP), 03 India pricing market. Lead khud: 00 PRD analysis + bottom-up effort.
- D2 (2026-12-03): Owner ne bola quotation naye public GitHub repo me daalo. `gh` CLI install permission system ne block ki → owner github.com par khaali public repo banayega, push SSH (account devagarwal2468) se.
- D3 (2026-12-03, PENDING owner): Client ki PRD PDF public repo me NAHI daali by default — wo client ka document hai (confidential ho sakta hai). Owner bole to add karenge.
- D4 (2026-12-03): Prices — A Essential ₹4,95,000 (6 wk), B Professional ₹8,45,000 (8 wk, recommended), C Enterprise ₹11,95,000 (10 wk), all + GST. Basis: own effort 524–680 h (≈ Lean) + agent-03 market tiers (Lean 4.75–5.5L, Rec 7.5–8.75L, Premium 10.5–12.5L). B raised from 7.95L to 8.45L after compliance research: DPDP core features (+20–30 person-days) needed because go-live (~Feb 2027) is before DPDP main duties (~13 May 2027).
- D5 (2026-12-03): Hosting AWS Mumbai in client's own account; AI via Bedrock India profile (India-resident) recommended; OCR Textract Mumbai. Running cost pass-through, ≈ ₹8–16k/month at ≤2,000 reports.
- D6 (2026-12-03): AMC ₹12k / ₹20k per month; CR ₹1,500/h; new format after go-live ₹35,000; payment 30/30/30/10; validity 30 days; IP on full payment.
- D7 (2026-12-03): QUOTATION.md = single source; quotation/build_pdf.py renders the PDF via headless Chrome.
- D8 (2026-12-04): Vision LLM instead of OCR costs ₹0.10–0.15/report (Haiku 5.5 / gpt-6-luna) to ₹2–3/report (Sonnet 5.5 / gpt-6.1-sol); Opus ₹4–6 not needed. Recommended: digital = template + Haiku check; scans = Sonnet + Haiku vision double read. Quotation running-cost range (₹8–16k/month at 2k reports) still holds. See research/04.
