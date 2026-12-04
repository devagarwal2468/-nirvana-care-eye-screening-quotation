#!/usr/bin/env python3
"""Build a formal (black and white) quotation PDF from a Markdown file.

Usage:  python3 quotation/build_pdf.py [file.md]   (default: QUOTATION_40K.md)

Markdown subset: #/##/### headings, paragraphs, "- " bullets, "1. " numbered
lists, pipe tables (a table whose header cells are all empty is a key/value
table; a row whose first cell is empty is a group heading row), **bold**,
`code`, and these comment lines:
  <!-- letterhead -->  print the company letterhead here
  <!-- pagebreak -->   start a new page

If the file has page breaks, every page is a fixed A4 box with its own footer
("Page n of N"). If any page's content does not fit, the build fails instead
of silently cutting text.
"""
import html
import re
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SRC = HERE / (sys.argv[1] if len(sys.argv) > 1 else "QUOTATION_40K.md")
OUT_HTML = SRC.with_suffix(".html")
OUT_PDF = SRC.with_suffix(".pdf")
LOGO = HERE / "logo-gray.png"

COMPANY = "TATTVA TECH SOLUTIONS"
ADDRESS = "Tansen Nagar, Gwalior, Madhya Pradesh"
CONTACT = "Phone: +91 91311 95754 &nbsp;|&nbsp; Website: tattvatechsolutions.in"

CSS = """
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body { font-family: 'Times New Roman', 'Liberation Serif', Times, serif; color: #000;
       font-size: 9.8pt; line-height: 1.26; }
.page { width: 210mm; height: 297mm; padding: 11mm 15mm 16mm 15mm; position: relative;
        page-break-after: always; overflow: hidden; }
.page:last-child { page-break-after: auto; }
.flow { padding: 14mm 16mm; }
.pfoot { position: absolute; left: 15mm; right: 15mm; bottom: 8mm; border-top: 0.6pt solid #000;
         padding-top: 2mm; font-size: 8.5pt; display: flex; justify-content: space-between; }
.runhead { display: flex; justify-content: space-between; font-size: 8.5pt;
           border-bottom: 0.6pt solid #000; padding-bottom: 1.5mm; margin-bottom: 4mm; }
.lh { display: grid; grid-template-columns: 18mm 1fr 18mm; align-items: center; }
.lh img { width: 15mm; height: 15mm; }
.lh .c { text-align: center; }
.lh .n { font-size: 19pt; font-weight: 700; letter-spacing: 1.5pt; }
.lh .a { font-size: 9.5pt; margin-top: 1mm; }
.lhrule { border-top: 1.6pt solid #000; border-bottom: 0.6pt solid #000; height: 2.2pt; margin: 2.5mm 0 4mm; }
h1 { text-align: center; font-size: 14pt; letter-spacing: 3pt; margin: 0 0 3mm;
     text-decoration: underline; text-underline-offset: 3pt; }
h2 { font-size: 11pt; text-transform: uppercase; letter-spacing: .4pt; margin: 2.2mm 0 0.9mm;
     page-break-after: avoid; }
h3 { font-size: 10.5pt; margin: 3mm 0 1mm; }
p { margin: 1mm 0 1.6mm; text-align: justify; }
ul, ol { margin: 1mm 0 1.6mm; padding-left: 6mm; }
li { margin: 0.6mm 0; text-align: justify; }
table { width: 100%; border-collapse: collapse; margin: 1.2mm 0 2mm; font-size: 9.2pt; }
th, td { border: 0.6pt solid #000; padding: 0.8mm 1.6mm; vertical-align: top; text-align: left; }
th { background: #e6e6e6; font-weight: 700; }
td.num, th.num { width: 9mm; text-align: center; }
td.amt, th.amt { text-align: right; white-space: nowrap; }
td.ref, th.ref { width: 19mm; white-space: nowrap; }
tr.grp td { background: #f0f0f0; font-weight: 700; }
table.kv th { display: none; }
table.kv td:first-child { width: 30mm; font-weight: 700; background: #f0f0f0; }
table.qa td { height: 22mm; }
table.qa th:nth-child(4), table.qa td:nth-child(4) { width: 52mm; }
table.qa th:nth-child(3), table.qa td:nth-child(3) { width: 42mm; }
table.sign td { height: 10mm; vertical-align: bottom; width: 50%; }
table.sign th { width: 50%; }
code { font-family: 'Liberation Mono', 'Courier New', monospace; font-size: 8.8pt; }
.overflow-flag { position: absolute; top: 0; left: 0; font: 30pt sans-serif; color: red; }
"""

OVERFLOW_JS = """
<script>
document.querySelectorAll('.page').forEach((p, i) => {
  const body = p.querySelector('.pbody');
  const limit = p.clientHeight - parseFloat(getComputedStyle(p).paddingBottom);
  const bottom = body.offsetTop + body.scrollHeight;
  if (bottom > limit) {
    const d = document.createElement('div');
    d.className = 'overflow-flag';
    d.textContent = 'OVERFLOW_PAGE_' + (i + 1) + '_by_' + Math.round(bottom - limit) + 'px_of_' + Math.round(limit);
    p.appendChild(d);
  }
});
</script>
"""


def inline(text: str) -> str:
    t = html.escape(text, quote=False)
    t = re.sub(r"`([^`]+)`", r"<code>\1</code>", t)
    t = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", t)
    return t


def split_row(line: str) -> list[str]:
    return [c.strip() for c in line.strip().strip("|").split("|")]


AMOUNT = re.compile(r"^\**₹[\d,]+")


def table_html(rows: list[str]) -> str:
    header = split_row(rows[0])
    body = [split_row(r) for r in rows[2:]]
    kv = all(h == "" for h in header)
    sign = bool(header) and header[0].startswith("For ")
    cls = "kv" if kv else ("sign" if sign else ("qa" if "Your answer" in header else ""))
    numcol = header[0] in ("No.", "Week", "#")
    amtcol = [i for i, h in enumerate(header) if h in ("Amount",)]
    refcol = [i for i, h in enumerate(header) if h.startswith("PRD ref")]
    out = [f'<table class="{cls}"><thead><tr>']
    for i, h in enumerate(header):
        c = "num" if (i == 0 and numcol) else ("amt" if i in amtcol else ("ref" if i in refcol else ""))
        out.append(f'<th class="{c}">{inline(h)}</th>')
    out.append("</tr></thead><tbody>")
    for r in body:
        if not kv and r and r[0] == "" and any(r[1:]):
            text = " ".join(x for x in r[1:] if x)
            out.append(f'<tr class="grp"><td colspan="{len(header)}">{inline(text)}</td></tr>')
            continue
        out.append("<tr>")
        for i, c in enumerate(r):
            k = "num" if (i == 0 and numcol) else ("amt" if i in amtcol else ("ref" if i in refcol else ""))
            out.append(f'<td class="{k}">{inline(c)}</td>')
        out.append("</tr>")
    out.append("</tbody></table>")
    return "".join(out)


def letterhead() -> str:
    return (f'<div class="lh"><img src="{LOGO.as_uri()}" alt=""><div class="c">'
            f'<div class="n">{COMPANY}</div><div class="a">{ADDRESS}</div>'
            f'<div class="a">{CONTACT}</div></div><div></div></div><div class="lhrule"></div>')


def convert(md: str) -> list[str]:
    """Return a list of page bodies (HTML)."""
    pages: list[list[str]] = [[]]
    out = pages[0]
    lines = md.splitlines()
    para: list[str] = []
    i = 0

    def flush():
        if para:
            out.append("<p>" + "<br>".join(inline(x) for x in para) + "</p>")
            para.clear()

    while i < len(lines):
        s = lines[i].strip()
        if not s:
            flush(); i += 1; continue
        if s.startswith("<!--"):
            flush()
            if "pagebreak" in s:
                pages.append([]); out = pages[-1]
            elif "letterhead" in s:
                out.append(letterhead())
            i += 1; continue
        if s == "---":
            flush(); i += 1; continue
        m = re.match(r"^(#{1,3})\s+(.*)$", s)
        if m:
            flush(); n = len(m.group(1))
            out.append(f"<h{n}>{inline(m.group(2))}</h{n}>"); i += 1; continue
        if s.startswith("|"):
            flush(); rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                rows.append(lines[i]); i += 1
            out.append(table_html(rows)); continue
        if re.match(r"^(- |\d+\. )", s):
            flush(); tag = "ol" if re.match(r"^\d+\. ", s) else "ul"; items = []
            while i < len(lines) and re.match(r"^\s*(- |\d+\. )", lines[i]):
                items.append(re.sub(r"^\s*(- |\d+\. )", "", lines[i])); i += 1
            out.append(f"<{tag}>" + "".join(f"<li>{inline(x)}</li>" for x in items) + f"</{tag}>"); continue
        para.append(s); i += 1
    flush()
    return ["\n".join(p) for p in pages]


def main() -> int:
    md = SRC.read_text(encoding="utf-8")
    qline = next((l for l in md.splitlines() if l.lower().startswith("| **quotation no.**")), "")
    qno = qline.split("|")[2].strip() if qline else ""
    pages = convert(md)
    foot_left = f"Tattva Tech Solutions &nbsp;|&nbsp; Quotation No. {qno}"
    if len(pages) > 1:
        n = len(pages)
        parts = []
        for k, body in enumerate(pages, 1):
            head = "" if k == 1 else f'<div class="runhead"><span>Tattva Tech Solutions</span><span>Quotation No. {qno}</span></div>'
            parts.append(f'<section class="page">{head}<div class="pbody">{body}</div>'
                         f'<div class="pfoot"><span>{foot_left}</span><span>Page {k} of {n}</span></div></section>')
        content = "\n".join(parts) + OVERFLOW_JS
    else:
        content = f'<div class="flow">{pages[0]}</div>'
    doc = (f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">'
           f'<title>Quotation {qno} — Tattva Tech Solutions</title><style>{CSS}</style></head>'
           f'<body>{content}</body></html>')
    OUT_HTML.write_text(doc, encoding="utf-8")
    cmd = ["google-chrome", "--headless=new", "--disable-gpu", "--no-sandbox", "--no-pdf-header-footer",
           "--virtual-time-budget=3000", f"--print-to-pdf={OUT_PDF}", OUT_HTML.as_uri()]
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
    if r.returncode != 0 or not OUT_PDF.exists():
        print(r.stderr[-2000:], file=sys.stderr); return 1
    text = subprocess.run(["pdftotext", str(OUT_PDF), "-"], capture_output=True, text=True).stdout
    bad = re.findall(r"OVERFLOW_PAGE_\S+", text)
    if bad:
        print("ERROR: content does not fit on:", ", ".join(bad), file=sys.stderr); return 2
    print(f"wrote {OUT_PDF} ({OUT_PDF.stat().st_size} bytes, {len(pages)} page section(s))")
    return 0


if __name__ == "__main__":
    sys.exit(main())
