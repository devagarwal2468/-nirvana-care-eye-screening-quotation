#!/usr/bin/env node
// Build an editable Word file from a quotation Markdown file.
// Usage: node tools/build_docx.js quotation/QUOTATION_45K.md   -> quotation/QUOTATION_45K.docx
// Supports the same small Markdown subset as quotation/build_pdf.py:
// #/##/### headings, paragraphs, "- " bullets, "1. " numbered lists, pipe tables,
// **bold**, `code`, "---" rules (ignored), "<!-- pagebreak -->".
const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell,
  WidthType, ShadingType, BorderStyle, AlignmentType, LevelFormat, PageBreak,
  Header, Footer, PageNumber, HeadingLevel, TableLayoutType, VerticalAlign,
} = require("docx");

const src = path.resolve(process.argv[2] || "quotation/QUOTATION_45K.md");
const out = src.replace(/\.md$/, ".docx");
const logoPath = path.join(path.dirname(src), "logo-512.png");
const md = fs.readFileSync(src, "utf8");

const NAVY = "141C4D", BLUE = "1F45EC", GREY = "5B6B73", LINE = "D9E1F2", TINT = "EEF4FF", ZEBRA = "F5F8FF";
const FONT = "Arial";
const PAGE_W = 11906, MARGIN = 1080, CONTENT_W = PAGE_W - 2 * MARGIN; // A4, 0.75 in margins

const qnoLine = md.split("\n").find((l) => l.startsWith("| **Quotation no.**"));
const QNO = qnoLine ? qnoLine.split("|")[2].trim() : "Quotation";

function runs(text, opts = {}) {
  // split on **bold** and `code`
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/).filter(Boolean);
  return parts.map((p) => {
    if (p.startsWith("**")) return new TextRun({ text: p.slice(2, -2), bold: true, color: opts.color || NAVY, font: FONT, size: opts.size });
    if (p.startsWith("`")) return new TextRun({ text: p.slice(1, -1), font: "Consolas", size: opts.size ? opts.size - 2 : 18, color: opts.color });
    return new TextRun({ text: p, font: FONT, size: opts.size, color: opts.color, bold: opts.bold });
  });
}

const splitRow = (l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

function makeTable(rows) {
  const header = splitRow(rows[0]);
  const body = rows.slice(2).map(splitRow);
  const kv = header.every((h) => h === "");
  const ncol = header.length;
  // column widths proportional to content length (capped), summing to CONTENT_W
  const lens = Array.from({ length: ncol }, (_, i) =>
    Math.min(60, Math.max(6, ...[header, ...body].map((r) => (r[i] || "").replace(/\*\*|`/g, "").length))));
  const total = lens.reduce((a, b) => a + b, 0);
  const widths = lens.map((l) => Math.floor((l / total) * CONTENT_W));
  widths[ncol - 1] += CONTENT_W - widths.reduce((a, b) => a + b, 0);
  const border = { style: BorderStyle.SINGLE, size: 4, color: LINE };
  const borders = { top: border, bottom: border, left: border, right: border };
  const cell = (text, i, { head = false, shade } = {}) =>
    new TableCell({
      width: { size: widths[i], type: WidthType.DXA },
      borders,
      verticalAlign: VerticalAlign.TOP,
      shading: head ? { fill: NAVY, type: ShadingType.CLEAR, color: "auto" }
        : shade ? { fill: shade, type: ShadingType.CLEAR, color: "auto" } : undefined,
      margins: { top: 50, bottom: 50, left: 90, right: 90 },
      children: [new Paragraph({ spacing: { before: 0, after: 0 },
        children: runs(text, head ? { color: "FFFFFF", bold: true, size: 17 } : { size: 17 }) })],
    });
  const trs = [];
  if (!kv) trs.push(new TableRow({ tableHeader: true, children: header.map((h, i) => cell(h, i, { head: true })) }));
  body.forEach((r, ri) => trs.push(new TableRow({ cantSplit: true, children: Array.from({ length: ncol }, (_, i) =>
    cell(r[i] || "", i, { shade: kv && i === 0 ? TINT : (ri % 2 === 1 ? ZEBRA : undefined) })) })));
  return new Table({ width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: widths, layout: TableLayoutType.FIXED, rows: trs });
}

const children = [];
let listInstance = 0;
const lines = md.split("\n");
let para = [];
const flush = () => {
  if (para.length) children.push(new Paragraph({ spacing: { after: 100 }, children: runs(para.join(" "), { size: 19 }) }));
  para = [];
};
for (let i = 0; i < lines.length; ) {
  const s = lines[i].trim();
  if (!s) { flush(); i++; continue; }
  if (s.startsWith("<!--")) { flush(); if (s.includes("pagebreak")) children.push(new Paragraph({ children: [new PageBreak()] })); i++; continue; }
  if (s === "---") { flush(); i++; continue; }
  const h = s.match(/^(#{1,3})\s+(.*)$/);
  if (h) {
    flush();
    const lvl = h[1].length;
    children.push(new Paragraph({ heading: [HeadingLevel.TITLE, HeadingLevel.HEADING_1, HeadingLevel.HEADING_2][lvl - 1],
      children: [new TextRun({ text: h[2].replace(/\*\*/g, "") })] }));
    i++; continue;
  }
  if (s.startsWith("|")) {
    flush();
    const rows = [];
    while (i < lines.length && lines[i].trim().startsWith("|")) rows.push(lines[i++]);
    children.push(makeTable(rows));
    children.push(new Paragraph({ spacing: { after: 60 }, children: [] }));
    continue;
  }
  if (/^(- |\d+\. )/.test(s)) {
    flush();
    const ordered = /^\d+\. /.test(s);
    const inst = ++listInstance;
    while (i < lines.length && /^\s*(- |\d+\. )/.test(lines[i])) {
      const t = lines[i].replace(/^\s*(- |\d+\. )/, "");
      children.push(new Paragraph({ numbering: { reference: ordered ? "num" : "bul", level: 0, instance: inst },
        spacing: { after: 40 }, children: runs(t, { size: 19 }) }));
      i++;
    }
    continue;
  }
  para.push(s); i++;
}
flush();

const noBorder = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const nb = { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder };
const headerTable = new Table({
  width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: [700, CONTENT_W - 700 - 2600, 2600], layout: TableLayoutType.FIXED,
  rows: [new TableRow({ children: [
    new TableCell({ width: { size: 700, type: WidthType.DXA }, borders: nb, verticalAlign: VerticalAlign.CENTER,
      children: [new Paragraph({ children: [new ImageRun({ type: "png", data: fs.readFileSync(logoPath), transformation: { width: 34, height: 34 } })] })] }),
    new TableCell({ width: { size: CONTENT_W - 3300, type: WidthType.DXA }, borders: nb, verticalAlign: VerticalAlign.CENTER, children: [
      new Paragraph({ spacing: { after: 0 }, children: [new TextRun({ text: "Tattva Tech Solutions", bold: true, size: 26, color: NAVY, font: FONT })] }),
      new Paragraph({ spacing: { after: 0 }, children: [new TextRun({ text: "Tansen Nagar, Gwalior, Madhya Pradesh · +91 91311 95754 · tattvatechsolutions.in", size: 15, color: GREY, font: FONT })] }),
    ] }),
    new TableCell({ width: { size: 2600, type: WidthType.DXA }, borders: nb, verticalAlign: VerticalAlign.CENTER, children: [
      new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { after: 0 }, children: [new TextRun({ text: "QUOTATION", bold: true, size: 22, color: BLUE, font: FONT, characterSpacing: 40 })] }),
      new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { after: 0 }, children: [new TextRun({ text: `${QNO} · Confidential`, size: 15, color: GREY, font: FONT })] }),
    ] }),
  ] })],
});

const doc = new Document({
  creator: "Tattva Tech Solutions",
  title: `Quotation ${QNO} — Nirvana Care Digital Eye Screening Report System`,
  styles: {
    default: { document: { run: { font: FONT, size: 19, color: "1D2B33" } } },
    paragraphStyles: [
      { id: "Title", name: "Title", basedOn: "Normal", run: { font: FONT, size: 30, bold: true, color: NAVY },
        paragraph: { spacing: { before: 60, after: 140 }, keepNext: true } },
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 23, bold: true, color: NAVY },
        paragraph: { spacing: { before: 200, after: 80 }, keepNext: true, outlineLevel: 0,
          border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "DBE6FF", space: 2 } } } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 20, bold: true, color: "1935CF" },
        paragraph: { spacing: { before: 140, after: 60 }, keepNext: true, outlineLevel: 1 } },
    ],
  },
  numbering: { config: [
    { reference: "bul", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
      style: { paragraph: { indent: { left: 360, hanging: 240 } } } }] },
    { reference: "num", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
      style: { paragraph: { indent: { left: 400, hanging: 300 } } } }] },
  ] },
  sections: [{
    properties: { page: { size: { width: PAGE_W, height: 16838 }, margin: { top: 1300, bottom: 900, left: MARGIN, right: MARGIN, header: 400, footer: 400 } } },
    headers: { default: new Header({ children: [headerTable,
      new Paragraph({ spacing: { after: 0 }, border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: BLUE, space: 1 } }, children: [] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
      new TextRun({ text: `Tattva Tech Solutions · Quotation ${QNO} · Page `, size: 15, color: GREY, font: FONT }),
      new TextRun({ children: [PageNumber.CURRENT], size: 15, color: GREY, font: FONT }),
      new TextRun({ text: " of ", size: 15, color: GREY, font: FONT }),
      new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 15, color: GREY, font: FONT }),
    ] })] }) },
    children,
  }],
});

Packer.toBuffer(doc).then((buf) => { fs.writeFileSync(out, buf); console.log(`wrote ${out} (${buf.length} bytes)`); });
