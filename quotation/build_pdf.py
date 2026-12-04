#!/usr/bin/env python3
"""Build quotation/QUOTATION.pdf from quotation/QUOTATION.md.

QUOTATION.md is the single source. This script converts the small markdown
subset it uses (headings, paragraphs, bullet/numbered lists, tables, bold,
inline code, horizontal rules) to styled HTML, then prints it to PDF with
headless Google Chrome.

Usage:  python3 quotation/build_pdf.py [file.md]   (default: QUOTATION.md)
A line "<!-- pagebreak -->" forces a new page.
"""
import html
import re
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SRC = HERE / (sys.argv[1] if len(sys.argv) > 1 else "QUOTATION.md")
OUT_HTML = SRC.with_suffix(".html")
OUT_PDF = SRC.with_suffix(".pdf")
LOGO = HERE / "logo-mark.svg"

CSS = """
@page { size: A4; margin: 16mm 15mm 18mm 15mm; }
* { box-sizing: border-box; }
body { font-family: 'Noto Sans', 'Segoe UI', Arial, sans-serif; font-size: 9.6pt;
       color: #1d2b33; line-height: 1.45; margin: 0; }
.brandbar { border-bottom: 3px solid #1f45ec; padding-bottom: 6px; margin-bottom: 10px;
            display: flex; justify-content: space-between; align-items: flex-end; }
.brandbar .co { display: flex; align-items: center; gap: 8px; }
.brandbar img { height: 30px; }
.brandbar .name { font-size: 13pt; font-weight: 700; color: #141c4d; letter-spacing: .01em; }
.brandbar .addr { font-size: 7.6pt; color: #5b6b73; }
.brandbar .q { text-align: right; }
.brandbar .q .t { font-size: 11pt; letter-spacing: .14em; color: #1f45ec; font-weight: 700; }
.brandbar .q .n { font-size: 8pt; color: #5b6b73; }
h1 { font-size: 17pt; color: #141c4d; margin: 4px 0 10px; line-height: 1.2; }
h2 { font-size: 12.5pt; color: #141c4d; margin: 16px 0 6px; padding-bottom: 3px;
     border-bottom: 1px solid #dbe6ff; page-break-after: avoid; }
h3 { font-size: 10.5pt; color: #1935cf; margin: 10px 0 4px; page-break-after: avoid; }
p { margin: 4px 0 6px; }
ul, ol { margin: 4px 0 6px; padding-left: 18px; }
li { margin: 2px 0; }
table { width: 100%; border-collapse: collapse; margin: 6px 0 10px; font-size: 8.8pt;
        page-break-inside: auto; }
tr { page-break-inside: avoid; }
th { background: #141c4d; color: #fff; text-align: left; padding: 4px 6px; font-weight: 600; }
td { border: 1px solid #d9e1f2; padding: 4px 6px; vertical-align: top; }
tr:nth-child(even) td { background: #f5f8ff; }
table.kv th { display: none; }
table.kv td:first-child { width: 28%; font-weight: 600; background: #eef4ff; }
code { font-family: 'DejaVu Sans Mono', monospace; font-size: 8.4pt; background: #eef3f4;
       padding: 0 3px; border-radius: 2px; }
hr { border: 0; border-top: 1px solid #e3ecee; margin: 10px 0; }
strong { color: #141c4d; }
.note { font-size: 8pt; color: #5b6b73; }
"""


COMPACT_CSS = """
@page { size: A4; margin: 10mm 12mm 10mm 12mm; }
body { font-size: 8.4pt; line-height: 1.32; }
h1 { font-size: 14pt; margin: 2px 0 6px; }
h2 { font-size: 10.6pt; margin: 8px 0 4px; padding-bottom: 2px; }
p { margin: 2px 0 4px; }
ol, ul { margin: 2px 0 4px; } li { margin: 1px 0; }
table { margin: 3px 0 6px; font-size: 8pt; }
th, td { padding: 2.5px 5px; }
.brandbar { margin-bottom: 6px; padding-bottom: 4px; }
"""


def inline(text: str) -> str:
    """Escape HTML, then apply **bold** and `code`."""
    t = html.escape(text, quote=False)
    t = re.sub(r"`([^`]+)`", r"<code>\1</code>", t)
    t = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", t)
    return t


def split_row(line: str) -> list[str]:
    cells = line.strip().strip("|").split("|")
    return [c.strip() for c in cells]


def convert(md: str) -> str:
    lines = md.splitlines()
    out: list[str] = []
    i = 0
    para: list[str] = []

    def flush_para():
        if para:
            out.append("<p>" + inline(" ".join(para)) + "</p>")
            para.clear()

    while i < len(lines):
        line = lines[i]
        s = line.strip()
        if not s:
            flush_para()
            i += 1
            continue
        if s.startswith("<!--"):
            flush_para()
            if "pagebreak" in s:
                out.append('<div style="page-break-after:always"></div>')
            i += 1
            continue
        if s == "---":
            flush_para()
            out.append("<hr>")
            i += 1
            continue
        m = re.match(r"^(#{1,3})\s+(.*)$", s)
        if m:
            flush_para()
            level = len(m.group(1))
            out.append(f"<h{level}>{inline(m.group(2))}</h{level}>")
            i += 1
            continue
        if s.startswith("|"):
            flush_para()
            rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                rows.append(lines[i])
                i += 1
            header = split_row(rows[0])
            body = [split_row(r) for r in rows[2:]]  # rows[1] is the --- separator
            kv = all(h == "" for h in header)  # key/value table with empty header
            cls = ' class="kv"' if kv else ""
            h = [f"<table{cls}><thead><tr>"]
            h += [f"<th>{inline(c)}</th>" for c in header]
            h.append("</tr></thead><tbody>")
            for r in body:
                h.append("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>")
            h.append("</tbody></table>")
            out.append("".join(h))
            continue
        if re.match(r"^(- |\d+\. )", s):
            flush_para()
            ordered = bool(re.match(r"^\d+\. ", s))
            tag = "ol" if ordered else "ul"
            items = []
            while i < len(lines) and re.match(r"^\s*(- |\d+\. )", lines[i]):
                items.append(re.sub(r"^\s*(- |\d+\. )", "", lines[i]))
                i += 1
            out.append(f"<{tag}>" + "".join(f"<li>{inline(x)}</li>" for x in items) + f"</{tag}>")
            continue
        para.append(s)
        i += 1
    flush_para()
    return "\n".join(out)


def main() -> int:
    md = SRC.read_text(encoding="utf-8")
    first = next((l for l in md.splitlines() if l.startswith("| **Quotation no.**")), "")
    qno = first.split("|")[2].strip() if first else "Quotation"
    body = convert(md)
    doc = f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<title>Quotation {qno} — Nirvana Care Digital Eye Screening Report System</title>
<style>{CSS}{COMPACT_CSS if "<!-- compact -->" in md else ""}</style></head><body>
<div class="brandbar"><div class="co"><img src="{LOGO.as_uri()}" alt="">
<div><div class="name">Tattva Tech Solutions</div>
<div class="addr">Tansen Nagar, Gwalior, Madhya Pradesh · +91 91311 95754 · tattvatechsolutions.in</div></div></div>
<div class="q"><div class="t">QUOTATION</div><div class="n">{qno} · Confidential</div></div></div>
{body}
</body></html>"""
    OUT_HTML.write_text(doc, encoding="utf-8")
    cmd = [
        "google-chrome", "--headless=new", "--disable-gpu", "--no-sandbox",
        "--no-pdf-header-footer", f"--print-to-pdf={OUT_PDF}", OUT_HTML.as_uri(),
    ]
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
    if r.returncode != 0 or not OUT_PDF.exists():
        print(r.stderr[-2000:], file=sys.stderr)
        return 1
    print(f"wrote {OUT_PDF} ({OUT_PDF.stat().st_size} bytes)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
