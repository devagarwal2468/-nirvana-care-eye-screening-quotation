# WORK LOG

## 2026-12-03
- PRD (10 pages) poori padhi, `source/` me copy + text extract.
- 3 Opus research agents launch (01/02/03).
- `research/00_prd_analysis_and_effort.md` likha: gaps (14 sawal), approach, effort ≈ 524–680 h.
- Machine pe PDF ke liye google-chrome headless available (weasyprint nahi).
- All 3 Opus agents finished: research/01 (technical + running cost), 02 (compliance), 03 (pricing).
- Lead checks: Claude prices ✅, DPDP dates ✅ (PIB), CDSCO exclusion ✅ (primary PDF), GST ⚠️ secondary only, Textract ⚠️ — see VERIFICATION.md.
- Wrote quotation/QUOTATION.md (15 sections) + build_pdf.py → QUOTATION.pdf (8 pages, visually checked p1 and p4).
- Repo pushed to github.com/devagarwal2468/-nirvana-care-eye-screening-quotation (public).

## 2026-12-04
- Owner asked the cost of Claude/ChatGPT API instead of OCR → research/04_llm_vs_ocr_cost.md (computed from verified Claude prices; OpenAI prices = agent claim).
- Owner: 3-page ₹45,000 quotation, plain English, Tattva Tech branding, DOCX too, Opus for content. Done: QUOTATION_45K.md/.pdf (3 pages, checked visually all 3) + .docx (schema-valid; not rendered — no LibreOffice on this machine). build_pdf.py: file arg, page breaks, compact mode, Tattva letterhead; tools/build_docx.js (docx npm). Full quote also rebranded + DOCX.
- Sample report reviewed; QUOTATION_45K rewritten (simple English, sample findings, ₹3,999 advance); formal design for PDF + DOCX; all 3 PDF pages checked visually; overflow check passes; DOCX schema-valid (not rendered — no LibreOffice). Patient-data scan of repo: clean.
- Time plan changed to 4 weeks with timing note; PDF 3 pages (page 2 checked visually), DOCX schema-valid.
- Questions reduced to 7 with answer boxes; PDF 3 pages (page 3 checked), DOCX valid.
- Deep PRD-coverage check: LEAD_CHECK_PRD.md + AUDIT_PRD_COVERAGE.md; quotation updated, 3 pages (all checked visually), DOCX valid, no patient data in repo.
- Extra-work line rewritten without amounts (D16); PDF 3 pages (page 2 checked visually), DOCX schema-valid.
- Price changed to ₹40,000 (D17); files renamed to QUOTATION_40K.*; PDF 3 pages (pages 1–2 checked visually), no ₹45,000 left in PDF/DOCX, DOCX schema-valid.
