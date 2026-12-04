#!/usr/bin/env node
// Build an editable, formal (black and white) Word file from a quotation Markdown file.
// Usage: node tools/build_docx.js quotation/QUOTATION_45K.md   -> quotation/QUOTATION_45K.docx
// Same Markdown subset as quotation/build_pdf.py: #/##/### headings, paragraphs, "- " bullets,
// "1. " lists, pipe tables (empty header = key/value table; empty first cell = group row),
// **bold**, `code`, "<!-- letterhead -->" (first-page letterhead), "<!-- pagebreak -->".
const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell,
  WidthType, ShadingType, BorderStyle, AlignmentType, LevelFormat, PageBreak,
  Header, Footer, PageNumber, HeadingLevel, TableLayoutType, VerticalAlign, UnderlineType,
} = require("docx");

const src = path.resolve(process.argv[2] || "quotation/QUOTATION_45K.md");
const out = src.replace(/\.md$/, ".docx");
const logoPath = path.join(path.dirname(src), "logo-gray.png");
const md = fs.readFileSync(src, "utf8");

const FONT = "Times New Roman";
const BLACK = "000000", HEAD = "E6E6E6", SOFT = "F0F0F0";
const PAGE_W = 11906, PAGE_H = 16838, MARGIN = 850; // A4, 15 mm side margins
const CONTENT_W = PAGE_W - 2 * MARGIN;
const BODY = 20, SMALL = 18, TINY = 16; // half-points: 10 pt, 9 pt, 8 pt

const qLine = md.split("\n").find((l) => /^\| \*\*Quotation no\.\*\*/i.test(l));
const QNO = qLine ? qLine.split("|")[2].trim() : "";

function runs(text, o = {}) {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/).filter(Boolean).map((p) => {
    if (p.startsWith("**")) return new TextRun({ text: p.slice(2, -2), bold: true, font: FONT, size: o.size || BODY });
    if (p.startsWith("`")) return new TextRun({ text: p.slice(1, -1), font: "Courier New", size: (o.size || BODY) - 2 });
    return new TextRun({ text: p, font: FONT, size: o.size || BODY, bold: o.bold });
  });
}

const splitRow = (l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
const line = { style: BorderStyle.SINGLE, size: 4, color: BLACK };
const borders = { top: line, bottom: line, left: line, right: line };

function makeTable(rows) {
  const header = splitRow(rows[0]);
  const body = rows.slice(2).map(splitRow);
  const kv = header.every((h) => h === "");
  const sign = header[0] && header[0].startsWith("For ");
  const n = header.length;
  const numcol = ["No.", "Week", "#"].includes(header[0]);
  const amt = header.map((h) => h === "Amount");
  const ref = header.map((h) => h.startsWith("PRD ref"));
  // widths: fixed small columns, rest by content length
  const qa = header.includes("Your answer");
  const fixed = header.map((h, i) => (i === 0 && numcol ? 620 : ref[i] ? 1150 : amt[i] ? 2300 : kv && i === 0 ? 1900
    : h === "Your answer" ? 2950 : h === "Why we need it" ? 2400 : sign && header.length === 2 && i === 1 ? 2600 : 0));
  const free = CONTENT_W - fixed.reduce((a, b) => a + b, 0);
  const lens = header.map((_, i) => (fixed[i] ? 0 : Math.min(70, Math.max(8, ...[header, ...body].map((r) => (r[i] || "").replace(/\*\*|`/g, "").length)))));
  const lsum = lens.reduce((a, b) => a + b, 0) || 1;
  const widths = header.map((_, i) => fixed[i] || Math.floor((lens[i] / lsum) * free));
  widths[n - 1] += CONTENT_W - widths.reduce((a, b) => a + b, 0);

  const cell = (text, i, o = {}) => new TableCell({
    width: { size: o.span ? CONTENT_W : widths[i], type: WidthType.DXA },
    columnSpan: o.span || undefined,
    borders,
    verticalAlign: sign && !o.head ? VerticalAlign.BOTTOM : VerticalAlign.TOP,
    shading: o.fill ? { fill: o.fill, type: ShadingType.CLEAR, color: "auto" } : undefined,
    margins: { top: 40, bottom: 40, left: 90, right: 90 },
    children: [new Paragraph({
      spacing: { before: sign && !o.head ? 360 : 0, after: 0 },
      alignment: i === 0 && numcol && !o.span ? AlignmentType.CENTER : amt[i] ? AlignmentType.RIGHT : AlignmentType.LEFT,
      children: runs(text, { size: SMALL, bold: o.head || o.bold }),
    })],
  });
  const trs = [];
  if (!kv) trs.push(new TableRow({ tableHeader: true, children: header.map((h, i) => cell(h, i, { head: true, fill: HEAD })) }));
  for (const r of body) {
    if (!kv && r[0] === "" && r.slice(1).some(Boolean)) {
      trs.push(new TableRow({ cantSplit: true, children: [cell(r.slice(1).filter(Boolean).join(" "), 0, { span: n, fill: SOFT, bold: true })] }));
      continue;
    }
    trs.push(new TableRow({ cantSplit: true, height: qa ? { value: 1150, rule: "atLeast" } : undefined, children: header.map((_, i) => cell(r[i] || "", i, { fill: kv && i === 0 ? SOFT : undefined, bold: kv && i === 0 })) }));
  }
  return new Table({ width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: widths, layout: TableLayoutType.FIXED, rows: trs });
}

const children = [];
let listInstance = 0, para = [];
const flush = () => {
  if (para.length) children.push(new Paragraph({ alignment: AlignmentType.JUSTIFIED, spacing: { after: 80 }, children: runs(para.join(" ")) }));
  para = [];
};
const lines = md.split("\n");
for (let i = 0; i < lines.length; ) {
  const s = lines[i].trim();
  if (!s) { flush(); i++; continue; }
  if (s.startsWith("<!--")) { flush(); if (s.includes("pagebreak")) children.push(new Paragraph({ children: [new PageBreak()] })); i++; continue; }
  if (s === "---") { flush(); i++; continue; }
  const h = s.match(/^(#{1,3})\s+(.*)$/);
  if (h) {
    flush();
    const t = h[2].replace(/\*\*/g, "");
    if (h[1].length === 1) {
      children.push(new Paragraph({ heading: HeadingLevel.TITLE, alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: t, underline: { type: UnderlineType.SINGLE } })] }));
    } else {
      children.push(new Paragraph({ heading: h[1].length === 2 ? HeadingLevel.HEADING_1 : HeadingLevel.HEADING_2,
        children: [new TextRun({ text: h[1].length === 2 ? t.toUpperCase() : t })] }));
    }
    i++; continue;
  }
  if (s.startsWith("|")) {
    flush();
    const rows = [];
    while (i < lines.length && lines[i].trim().startsWith("|")) rows.push(lines[i++]);
    children.push(makeTable(rows));
    children.push(new Paragraph({ spacing: { after: 40 }, children: [] }));
    continue;
  }
  if (/^(- |\d+\. )/.test(s)) {
    flush();
    const ordered = /^\d+\. /.test(s), inst = ++listInstance;
    while (i < lines.length && /^\s*(- |\d+\. )/.test(lines[i])) {
      children.push(new Paragraph({ numbering: { reference: ordered ? "num" : "bul", level: 0, instance: inst },
        alignment: AlignmentType.JUSTIFIED, spacing: { after: 30 }, children: runs(lines[i].replace(/^\s*(- |\d+\. )/, "")) }));
      i++;
    }
    continue;
  }
  para.push(s); i++;
}
flush();

// first-page letterhead
const none = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const nb = { top: none, bottom: none, left: none, right: none };
const LOGO_W = 1100;
const letterhead = [
  new Table({
    width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: [LOGO_W, CONTENT_W - 2 * LOGO_W, LOGO_W], layout: TableLayoutType.FIXED,
    rows: [new TableRow({ children: [
      new TableCell({ width: { size: LOGO_W, type: WidthType.DXA }, borders: nb, verticalAlign: VerticalAlign.CENTER,
        children: [new Paragraph({ children: [new ImageRun({ type: "png", data: fs.readFileSync(logoPath), transformation: { width: 50, height: 50 } })] })] }),
      new TableCell({ width: { size: CONTENT_W - 2 * LOGO_W, type: WidthType.DXA }, borders: nb, verticalAlign: VerticalAlign.CENTER, children: [
        new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 20 }, children: [new TextRun({ text: "TATTVA TECH SOLUTIONS", bold: true, size: 38, font: FONT, characterSpacing: 30 })] }),
        new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 0 }, children: [new TextRun({ text: "Tansen Nagar, Gwalior, Madhya Pradesh", size: SMALL + 1, font: FONT })] }),
        new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 0 }, children: [new TextRun({ text: "Phone: +91 91311 95754  |  Website: tattvatechsolutions.in", size: SMALL + 1, font: FONT })] }),
      ] }),
      new TableCell({ width: { size: LOGO_W, type: WidthType.DXA }, borders: nb, children: [new Paragraph({ children: [] })] }),
    ] })],
  }),
  new Paragraph({ spacing: { after: 0 }, border: { bottom: { style: BorderStyle.DOUBLE, size: 6, color: BLACK, space: 1 } }, children: [] }),
];
const runningHead = [new Paragraph({
  tabStops: [{ type: "right", position: CONTENT_W }],
  border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: BLACK, space: 2 } },
  children: [new TextRun({ text: "Tattva Tech Solutions", size: TINY, font: FONT }), new TextRun({ text: `\tQuotation No. ${QNO}`, size: TINY, font: FONT })],
})];
const footer = new Footer({ children: [new Paragraph({
  tabStops: [{ type: "right", position: CONTENT_W }],
  border: { top: { style: BorderStyle.SINGLE, size: 4, color: BLACK, space: 2 } },
  children: [
    new TextRun({ text: `Tattva Tech Solutions  |  Quotation No. ${QNO}`, size: TINY, font: FONT }),
    new TextRun({ text: "\tPage ", size: TINY, font: FONT }),
    new TextRun({ children: [PageNumber.CURRENT], size: TINY, font: FONT }),
    new TextRun({ text: " of ", size: TINY, font: FONT }),
    new TextRun({ children: [PageNumber.TOTAL_PAGES], size: TINY, font: FONT }),
  ],
})] });

const doc = new Document({
  creator: "Tattva Tech Solutions",
  title: `Quotation ${QNO} — Tattva Tech Solutions`,
  styles: {
    default: { document: { run: { font: FONT, size: BODY, color: BLACK } } },
    paragraphStyles: [
      { id: "Title", name: "Title", basedOn: "Normal", run: { font: FONT, size: 28, bold: true, characterSpacing: 60 },
        paragraph: { spacing: { before: 120, after: 120 }, keepNext: true } },
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 22, bold: true }, paragraph: { spacing: { before: 140, after: 50 }, keepNext: true, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 21, bold: true }, paragraph: { spacing: { before: 100, after: 40 }, keepNext: true, outlineLevel: 1 } },
    ],
  },
  numbering: { config: [
    { reference: "bul", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 340, hanging: 220 } } } }] },
    { reference: "num", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 380, hanging: 280 } } } }] },
  ] },
  sections: [{
    properties: { titlePage: true, page: { size: { width: PAGE_W, height: PAGE_H }, margin: { top: 900, bottom: 900, left: MARGIN, right: MARGIN, header: 450, footer: 400 } } },
    headers: { first: new Header({ children: letterhead }), default: new Header({ children: runningHead }) },
    footers: { first: footer, default: footer },
    children,
  }],
});
Packer.toBuffer(doc).then((buf) => { fs.writeFileSync(out, buf); console.log(`wrote ${out} (${buf.length} bytes)`); });
