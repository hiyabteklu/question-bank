// Usage: node export_docx.js <md_dir> <img_dir> <out.docx>
// md_dir: solved part-*.md files. img_dir: cropped figures named q9.png, q9-2.png (2nd figure), q9A.png (option A figure).
// Output is the clean exam: printed header/directions, numbered questions, options, answer, explanation, figures. Nothing else.
// FIXED and FLAG lines are review notes for the repo and are left out of the Word file.
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, ImageRun, AlignmentType, Table, TableRow, TableCell,
  WidthType, ShadingType, BorderStyle, LevelFormat, Footer, PageNumber } = require('docx');

const [mdDir, imgDir, outFile] = process.argv.slice(2);
const FONT = 'Times New Roman', W = 9026;

const SYM = { '\\times': '×', '\\div': '÷', '\\alpha': 'α', '\\beta': 'β', '\\gamma': 'γ', '\\delta': 'δ', '\\Delta': 'Δ',
  '\\lambda': 'λ', '\\mu': 'µ', '\\pi': 'π', '\\theta': 'θ', '\\omega': 'ω', '\\Omega': 'Ω', '\\rho': 'ρ', '\\sigma': 'σ',
  '\\varepsilon': 'ε', '\\epsilon': 'ε', '\\circ': '°', '\\pm': '±', '\\leq': '≤', '\\geq': '≥', '\\le': '≤', '\\ge': '≥',
  '\\neq': '≠', '\\approx': '≈', '\\rightarrow': '→', '\\to': '→', '\\Rightarrow': '⇒', '\\rightleftharpoons': '⇌',
  '\\infty': '∞', '\\sqrt': '√', '\\cdot': '·', '\\quad': '  ', '\\ ': ' ', '\\,': ' ', '\\;': ' ', '\\%': '%' };
function latexRuns(src, base) {
  let s = src.replace(/\\(text|mathrm|textbf|mathbf)\{([^{}]*)\}/g, '$2').replace(/\\left|\\right/g, '');
  for (let k = 0; k < 3; k++) s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)').replace(/\((\w+|[\d.]+)\)/g, '$1');
  s = s.replace(/\^\\circ/g, '°');
  for (const [k, v] of Object.entries(SYM).sort((a, b) => b[0].length - a[0].length)) s = s.split(k).join(v);
  const runs = []; let i = 0, buf = '';
  const flush = () => { if (buf) runs.push(new TextRun({ ...base, text: buf })); buf = ''; };
  while (i < s.length) {
    const c = s[i];
    if (c === '_' || c === '^') {
      flush(); let t;
      if (s[i + 1] === '{') { let d = 1, j = i + 2; while (j < s.length && d) { if (s[j] === '{') d++; if (s[j] === '}') d--; j++; } t = s.slice(i + 2, j - 1).replace(/[{}]/g, ''); i = j; }
      else { t = s[i + 1]; i += 2; }
      runs.push(new TextRun({ ...base, text: t, [c === '_' ? 'subScript' : 'superScript']: true }));
    } else if (c === '{' || c === '}') i++;
    else { buf += c; i++; }
  }
  flush(); return runs;
}
function inline(text, base = {}) {
  const runs = [], re = /(\$[^$]+\$|\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g; let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) runs.push(new TextRun({ ...base, text: text.slice(last, m.index) }));
    const t = m[0];
    if (t[0] === '$') runs.push(...latexRuns(t.slice(1, -1), base));
    else if (t.startsWith('**')) runs.push(new TextRun({ ...base, text: t.slice(2, -2), bold: true }));
    else runs.push(new TextRun({ ...base, text: t.slice(1, -1), italics: true }));
    last = m.index + t.length;
  }
  if (last < text.length) runs.push(new TextRun({ ...base, text: text.slice(last) }));
  return runs;
}
const P = (children, o = {}) => new Paragraph({ children, spacing: { after: 100, line: 276 }, ...o });
const clean = (t) => t.replace(/\s*\[UNCLEAR:[^\]]*\]/g, '');

function imgRun(file, maxW) {
  const buf = fs.readFileSync(file); const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
  const width = Math.min(maxW, Math.round(w * 0.55)); const height = Math.round(width * h / w);
  return new ImageRun({ type: 'png', data: buf, transformation: { width, height },
    altText: { title: path.basename(file), description: 'Figure from the exam paper', name: path.basename(file) } });
}
const figCount = {};
function figure(q, opt) {
  let name;
  if (opt) name = `q${q}${opt}.png`;
  else { figCount[q] = (figCount[q] || 0) + 1; name = figCount[q] === 1 ? `q${q}.png` : `q${q}-${figCount[q]}.png`; }
  const f = path.join(imgDir, name);
  if (!fs.existsSync(f)) { console.error('MISSING IMAGE', name); return null; }
  return f;
}
function table(lines) {
  const rows = lines.filter(l => !/^\|\s*:?-/.test(l)).map(l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
  const n = rows[0].length, cw = Math.floor(W / n), ws = Array(n).fill(cw); ws[n - 1] = W - cw * (n - 1);
  const b = { style: BorderStyle.SINGLE, size: 4, color: '000000' };
  return new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: ws, rows: rows.map((r, ri) => new TableRow({
    children: r.map((c, ci) => new TableCell({ width: { size: ws[ci], type: WidthType.DXA }, borders: { top: b, bottom: b, left: b, right: b },
      margins: { top: 40, bottom: 40, left: 80, right: 80 }, children: [new Paragraph({ children: inline(c, ri === 0 ? { bold: true } : {}) })] })) })) });
}

const out = [];
let q = null, stemFirst = false, inHeader = true;
const parts = fs.readdirSync(mdDir).filter(f => /^part-\d+\.md$/.test(f)).sort();
for (const file of parts) {
  const blocks = fs.readFileSync(path.join(mdDir, file), 'utf8').replace(/\r/g, '').split(/\n\s*\n/);
  for (let blk of blocks) {
    blk = clean(blk.trim()); if (!blk) continue;
    if (/^status:/.test(blk)) { blk = blk.split('\n').slice(1).join('\n').trim(); if (!blk) continue; }
    if (/^# /.test(blk)) continue;                       // part titles are not exam text
    let m;
    if ((m = blk.match(/^## Q(\d+)\s*$/))) { q = +m[1]; stemFirst = true; inHeader = false; continue; }
    if (/^## SECTION/.test(blk)) { q = null; inHeader = false; blk = blk.replace(/^## SECTION[^\n]*\n?/, ''); if (!blk) continue; }
    if (/^\[IMAGE:/.test(blk)) { const f = q && figure(q); if (f) out.push(new Paragraph({ children: [imgRun(f, 430)], alignment: AlignmentType.CENTER, spacing: { before: 80, after: 80 } })); continue; }
    if (blk.startsWith('|')) { out.push(table(blk.split('\n')), P([])); continue; }
    if ((m = blk.match(/^\$\$([\s\S]+)\$\$$/))) { out.push(P(latexRuns(m[1].trim().replace(/\n/g, ' '), {}), { alignment: AlignmentType.CENTER })); continue; }
    if (q && (m = blk.match(/^([A-F])\. ([\s\S]*)$/))) {
      const o = { indent: { left: 720, hanging: 360 }, spacing: { after: 40 } };
      if (/^\[IMAGE:/.test(m[2])) { const f = figure(q, m[1]); out.push(new Paragraph({ children: [new TextRun(`${m[1]}. `), ...(f ? [imgRun(f, 220)] : [])], indent: o.indent, spacing: { after: 40 } })); }
      else out.push(P([new TextRun(`${m[1]}. `), ...inline(m[2])], o));
      continue;
    }
    if ((m = blk.match(/^Answer: ([A-F])\s*$/))) { out.push(P([new TextRun({ text: `Answer: ${m[1]}`, bold: true })], { spacing: { before: 120, after: 80 } })); continue; }
    if (/^(FLAG|FIXED):/.test(blk)) continue;
    if ((m = blk.match(/^Note: ([\s\S]*)$/))) { out.push(P([new TextRun({ text: 'Note: ', bold: true }), ...inline(m[1].replace(/\n/g, ' '))], { spacing: { before: 120, after: 100 } })); continue; }
    blk.split('\n').forEach((line, li) => {
      if (inHeader) { out.push(P(inline(line, { bold: true }), { alignment: AlignmentType.CENTER, spacing: { after: 40 } })); return; }
      if ((m = line.match(/^[*-] (.*)$/))) { out.push(new Paragraph({ numbering: { reference: 'b', level: 0 }, children: inline(m[1]) })); return; }
      if (q && stemFirst && li === 0) { stemFirst = false; out.push(P([new TextRun({ text: `${q}. ` }), ...inline(line)], { indent: { left: 360, hanging: 360 }, spacing: { before: 200, after: 80 }, keepNext: true })); return; }
      out.push(P(inline(line)));
    });
  }
}

const doc = new Document({
  styles: { default: { document: { run: { font: FONT, size: 24 } } } },
  numbering: { config: [{ reference: 'b', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] }] },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ children: [PageNumber.CURRENT], size: 18 })] })] }) },
    children: out }],
});
Packer.toBuffer(doc).then(b => { fs.writeFileSync(outFile, b); console.log('written', outFile, 'parts', parts.length); });
