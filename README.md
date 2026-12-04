# Nirvana Care — Digital Eye Screening Report System: Quotation & Delivery Plan

Quotation, research and delivery plan for the **Nirvana Care Digital Eye Screening Report Generation System (PRD v1.0, MVP Phase 1, 3 Dec 2026)**.

## Start here
| File | What it is |
|---|---|
| **[`quotation/QUOTATION.pdf`](quotation/QUOTATION.pdf)** | The client-ready quotation (8 pages) |
| [`quotation/QUOTATION.md`](quotation/QUOTATION.md) | Same quotation in Markdown (the source the PDF is built from) |
| [`docs/02_requirement_traceability.md`](docs/02_requirement_traceability.md) | Every PRD requirement → how we build it → how we test it |
| [`VERIFICATION.md`](VERIFICATION.md) | Which facts were independently checked and which still need a CA/lawyer |

## Price at a glance (excl. 18% GST)
| Option | Price | Timeline |
|---|---|---|
| A. Essential | ₹4,95,000 | 6 weeks |
| **B. Professional (recommended)** | **₹8,45,000** | 8 weeks |
| C. Enterprise-ready | ₹11,95,000 | 10 weeks |

Running costs at actual cost: about ₹8,000–16,000/month up to 2,000 reports/month. AMC after warranty: ₹12,000 or ₹20,000/month. Phase 2 indicative: ₹4.5–6.5 lakh.

## Research
| File | Topic |
|---|---|
| [`research/00_prd_analysis_and_effort.md`](research/00_prd_analysis_and_effort.md) | PRD analysis, open questions, bottom-up effort (≈524–680 h for the MVP) |
| [`research/01_technical_and_running_costs.md`](research/01_technical_and_running_costs.md) | Extraction design, OCR/AI/hosting prices in INR, data residency, risks |
| [`research/02_compliance_india.md`](research/02_compliance_india.md) | DPDP Act/Rules 2025, SPDI 2011, CERT-In, CDSCO software guidance, ABDM, contracts |
| [`research/03_india_pricing_market.md`](research/03_india_pricing_market.md) | Indian rates, comparable projects, GST/TDS, commercial norms, price tiers |
| [`research/04_llm_vs_ocr_cost.md`](research/04_llm_vs_ocr_cost.md) | Cost of using Claude/ChatGPT vision API instead of an OCR model |

## Rebuild the PDF
```
python3 quotation/build_pdf.py     # needs google-chrome
```

## Notes
- Fill the vendor's name, address, GSTIN and contact in `quotation/QUOTATION.md` (placeholders in brackets), then rebuild the PDF.
- The client's PRD itself is not in this repository (it belongs to the client).
- `DECISIONS.md` and `WORK_LOG.md` record decisions and work done.
