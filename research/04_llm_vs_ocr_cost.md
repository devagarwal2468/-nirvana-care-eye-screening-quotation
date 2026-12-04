# 04 — Using a vision LLM (Claude / ChatGPT) instead of an OCR model: cost (4 Dec 2026)

Question from owner: if we send the report page to the Claude or ChatGPT API instead of an OCR service, what does it cost?

Assumptions: ₹93 = US$1 (RBI ref. 92.93 on 2 Dec 2026, rounded); one-page report; standard (real-time) API tier, no batch discount (PRD wants < 60 s).
- **Lean call:** page image + prompt/schema ≈ 5,500 input tokens, JSON + low-effort thinking ≈ 1,000 output tokens.
- **Full call:** page image + high-res table crop + PDF text layer ≈ 9,000 input, ≈ 1,500 output (same as research/01 §2.4).
Thinking tokens are billed as output; use low effort (Claude 5.5 models cannot fully switch thinking off).

| Model (price per 1M tokens in / out) | ₹ per report (lean – full) | 2,000 reports/month | 20,000 reports/month | Price source |
|---|---|---|---|---|
| Claude Haiku 5.5 ($0.10 / $0.50) | ₹0.10 – 0.15 | ₹200 – 310 | ₹2,000 – 3,100 | Verified (Anthropic price table) |
| Claude Sonnet 5.5 ($2 / $10) | ₹1.95 – 3.07 | ₹3,900 – 6,100 | ₹39,000 – 61,400 | Verified |
| Claude Opus 5.5 ($4 / $20) | ₹3.91 – 6.14 | ₹7,800 – 12,300 | ₹78,000 – 1,22,800 | Verified |
| OpenAI gpt-6-luna ($0.10 / $0.50) | ₹0.10 – 0.15 | ₹200 – 310 | ₹2,000 – 3,100 | Agent claim, not re-checked |
| OpenAI gpt-6.1-sol ($2 / $10) | ₹1.95 – 3.07 | ₹3,900 – 6,100 | ₹39,000 – 61,400 | Agent claim, not re-checked |
| *For comparison: plain OCR (Textract / Document AI / Azure Read)* | *₹0.14 – 0.33 per page* | *₹280 – 660* | *₹2,800 – 6,600* | research/01 |

Add ~20% for retries and re-runs. India-resident processing (Claude via Bedrock India) ≈ +10%.

## What this means
1. **A vision LLM replaces OCR + field mapping in one call.** OCR only gives raw text; something still has to map it to SPH/CYL/AXIS. So the fair comparison is "OCR + mapping" vs "one LLM call".
2. **Cost is not the issue.** Even Sonnet on every report is ≈ ₹6,000/month at 2,000 reports. The real risk is accuracy on digits (minus sign, decimals, right vs left eye).
3. **Recommended setup, for safety at low cost:**
   - Digital PDFs: text layer + Forus template (free) + Haiku 5.5 as the second read → ≈ ₹0.15/report.
   - Scanned PDFs: Sonnet 5.5 vision + Haiku 5.5 vision as two independent reads → ≈ ₹3.2/report. Disagreements go to the reviewer.
   - Opus is not needed for this task.
4. **Data residency:** the direct Anthropic API has no India region; an OpenAI India region was not found. For India-only processing use Claude through Amazon Bedrock's India profile (Mumbai/Hyderabad). DPDP does not ban transfer abroad today, but corporate client contracts may.
5. Token counts are estimates; measure them on the real Forus samples in week 1 (count_tokens) and update this note.
