# Verification status (3 Dec 2026)

Research was done by three Opus agents (files `research/01`–`03`). Every number in those files carries a label: [V] the agent opened the source, [S] secondary, [EST] estimate, [NF] not found. The lead (this repo's author) then checked the claims the quotation depends on most:

| Claim used in the quotation | Checked by lead | Result |
|---|---|---|
| Claude API prices: Sonnet 5.5 $2/$10, Haiku 5.5 $0.10/$0.50, Opus 5.5 $4/$20 per 1M tokens | Anthropic model price table (cached 2026-11-03) | ✅ matches |
| DPDP Rules notified Nov 2025, main duties after 18 months (≈ 13 May 2027), consent managers after 12 months | Web search incl. PIB release and Delhi govt annexure | ✅ matches (13 vs 14 Nov date differs between sources) |
| CDSCO guidance CDSCO/MD/GD/MDSW/01/2026 excludes software that only transfers/stores/converts/formats data | Downloaded the CDSCO PDF and found the exact line | ✅ verified in the primary document |
| GST 18% on software development (SAC 998314), unchanged by GST 2.0 | Web search | ⚠️ secondary sources only — **CA to confirm** |
| AWS Textract OCR ≈ $1.50 per 1,000 pages in Mumbai | Web search | ⚠️ 2021 AWS announcement supports it; current page example shows $3.50 — cost is tiny either way (₹0.14–0.33/page) |
| TDS under Income-tax Act 2025 s.393 (replaces 194J) at 2%/10% | Not re-checked | ⚠️ agent claim — **CA to confirm** |
| India market rates, AMC %, agency project ranges | Not re-checked | agent claim with sources in research/03 |
| AWS Mumbai hosting ≈ ₹6–9k/month at low volume | Not re-checked | agent estimate built from AWS unit prices |
| Bedrock India profile for Claude (Mumbai/Hyderabad) | Not re-checked | agent claim [V] in research/01 |

Prices in the quotation are the lead's decision, based on `research/00` (bottom-up effort) and `research/03` (market ranges).
