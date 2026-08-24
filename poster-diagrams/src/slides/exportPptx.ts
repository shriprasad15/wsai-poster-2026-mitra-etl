import PptxGenJS from 'pptxgenjs';

const C = {
  charcoal:  '1A202C',
  darkPanel: '2D3748',
  gold:      'D69E2E',
  blue:      '90CDF4',
  green:     '68D391',
  amber:     'F6AD55',
  violet:    'D6BCFA',
  teal:      '81E6D9',
  white:     'FFFFFF',
  dimWhite:  'A0AEC0',
  dimmer:    '718096',
  purple:    'A78BFA',
};

const SLIDE_W = 13.33;
const SLIDE_H = 7.5;

export async function exportMitraPptx() {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';

  const slide = pptx.addSlide();
  slide.background = { color: C.darkPanel };

  // Ambient glow
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 10.8, y: -1.4, w: 4.5, h: 4.5,
    fill: { color: C.gold, transparency: 88 },
    line: { color: C.gold, transparency: 100 },
  });

  // ── HEADER ──
  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: SLIDE_W, h: 0.88,
    fill: { color: C.charcoal }, line: { color: C.charcoal },
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0.86, w: SLIDE_W, h: 0.04,
    fill: { color: C.gold }, line: { color: C.gold },
  });

  slide.addText([
    { text: 'MITRA', options: { color: C.gold, bold: true } },
    { text: ': An Agentic RAG Pipeline with Hierarchical Retrieval for On-Premise Knowledge Access in Physics Collaborations', options: { color: C.white } },
  ], { x: 0.18, y: 0.08, w: 9.4, h: 0.72, fontSize: 12.5, fontFace: 'Calibri', valign: 'middle' });

  // 4 badges from main.tex
  const badges = ['Single 16 GB GPU', 'No Internet Required', 'Privacy-Preserving', 'Open-Source Models'];
  badges.forEach((b, i) => {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 9.65 + (i % 2) * 1.83, y: 0.1 + Math.floor(i / 2) * 0.36, w: 1.72, h: 0.3,
      rectRadius: 0.08, fill: { color: C.charcoal }, line: { color: C.gold, width: 1 },
    });
    slide.addText(b, {
      x: 9.65 + (i % 2) * 1.83, y: 0.1 + Math.floor(i / 2) * 0.36, w: 1.72, h: 0.3,
      fontSize: 5.5, color: C.gold, bold: true, align: 'center', valign: 'middle', fontFace: 'Calibri',
    });
  });

  const col = { left: 0.12, mid: 4.58, right: 9.04 };
  const colW = 4.3;
  const bodyY = 0.96;
  const bodyH = 6.06;

  const addCard = (x: number, y: number, w: number, h: number) =>
    slide.addShape(pptx.ShapeType.roundRect, {
      x, y, w, h, rectRadius: 0.1,
      fill: { color: C.charcoal }, line: { color: '2A3549', width: 0.5 },
    });

  const addSecTitle = (text: string, x: number, y: number, w: number) => {
    slide.addText(text, { x, y, w, h: 0.2, fontSize: 7, color: C.gold, bold: true, fontFace: 'Calibri' });
    slide.addShape(pptx.ShapeType.rect, {
      x, y: y + 0.19, w, h: 0.01,
      fill: { color: C.gold, transparency: 60 }, line: { color: C.gold, transparency: 60 },
    });
  };

  // ══ LEFT COLUMN ══
  addCard(col.left, bodyY, colW, bodyH);

  addSecTitle('1A. Objective / Goal', col.left + 0.13, bodyY + 0.08, colW - 0.26);

  // Exact text from main.tex block 1A
  slide.addText([
    { text: 'Large organisations hold information in different ' },
    { text: 'data silos', options: { color: C.teal, bold: true } },
    { text: ' — both ' },
    { text: 'structured', options: { color: C.blue, bold: true } },
    { text: ' (documents, images, presentations) and ' },
    { text: 'unstructured', options: { color: C.amber, bold: true } },
    { text: ' (emails, chats). Harnessing this is essential to ' },
    { text: 'understand & make key decisions', options: { color: C.violet, bold: true } },
    { text: '.' },
  ], { x: col.left + 0.13, y: bodyY + 0.32, w: colW - 0.26, h: 0.58, fontSize: 7, color: C.dimWhite, fontFace: 'Calibri', valign: 'top' });

  // Challenge pills
  [
    { t: 'Structured: docs, images, slides', c: C.blue,  bc: '2C5282' },
    { t: 'Unstructured: emails, chats, logs', c: C.amber, bc: '7B341E' },
  ].forEach((p, i) => {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: col.left + 0.13 + i * 2.06, y: bodyY + 0.94, w: 1.94, h: 0.24,
      rectRadius: 0.07, fill: { color: p.bc, transparency: 85 }, line: { color: p.c, width: 0.7 },
    });
    slide.addText(p.t, {
      x: col.left + 0.13 + i * 2.06, y: bodyY + 0.94, w: 1.94, h: 0.24,
      fontSize: 5.5, color: p.c, bold: true, align: 'center', valign: 'middle', fontFace: 'Calibri',
    });
  });

  // Challenges text — exact from main.tex
  slide.addText(
    '(a) Access & Retrieval: Information fragmented across incompatible silos — images, text, emails, chat logs.\n(b) On-Premise & Resource-Constrained: Must work without internet to preserve integrity.',
    { x: col.left + 0.13, y: bodyY + 1.24, w: colW - 0.26, h: 0.52,
      fontSize: 6.5, color: C.dimWhite, fontFace: 'Calibri', valign: 'top' }
  );

  addSecTitle('1B. Case Study: CMS Physics', col.left + 0.13, bodyY + 1.82, colW - 0.26);

  slide.addText(
    'CMS (~4,000 scientists, 200+ working groups) produces vast documentation that remains underutilised — keyword search fails on physics jargon. MITRA provides instant, cited answers via LangGraph orchestration and LanceDB vector storage, fully on-premise.',
    { x: col.left + 0.13, y: bodyY + 2.06, w: colW - 0.26, h: 0.62,
      fontSize: 7, color: C.dimWhite, fontFace: 'Calibri', valign: 'top' }
  );

  // Query type tags
  [
    { t: 'Summary',       c: C.green,  bc: '276749' },
    { t: 'Discovery',     c: C.blue,   bc: '2C5282' },
    { t: 'Cross-Analysis',c: C.gold,   bc: '7B4E10' },
  ].forEach((q, i) => {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: col.left + 0.13 + i * 1.38, y: bodyY + 2.74, w: 1.26, h: 0.22,
      rectRadius: 0.07, fill: { color: q.bc, transparency: 82 }, line: { color: q.c, width: 0.7 },
    });
    slide.addText(q.t, {
      x: col.left + 0.13 + i * 1.38, y: bodyY + 2.74, w: 1.26, h: 0.22,
      fontSize: 5.5, color: q.c, bold: true, align: 'center', valign: 'middle', fontFace: 'Calibri',
    });
  });

  addSecTitle('3. System Configuration', col.left + 0.13, bodyY + 3.06, colW - 0.26);

  // Exact from main.tex
  const config = [
    ['LLM',       'Gemma-3-4b-it (4-bit)'],
    ['Embedder',  'Nomic-Embed-v1.5 (768-dim)'],
    ['Reranker',  'BGE-Reranker-v2-m3'],
    ['GPU',       'Tesla T4 · 15 GB VRAM'],
    ['Storage',   'LanceDB + SQLite'],
    ['Stack',     'LangGraph · FastAPI · React'],
    ['Retrieval', 'Top-20 → top-5 reranked; 2 retries'],
  ];
  config.forEach(([k, v], i) => {
    slide.addText(k, { x: col.left + 0.13, y: bodyY + 3.3 + i * 0.38, w: 0.9, h: 0.32, fontSize: 6.5, color: C.gold, bold: true, fontFace: 'Calibri' });
    slide.addText(v, { x: col.left + 1.07, y: bodyY + 3.3 + i * 0.38, w: colW - 1.24, h: 0.32, fontSize: 6.5, color: C.dimWhite, fontFace: 'Calibri' });
  });

  // ══ MIDDLE COLUMN ══
  addCard(col.mid, bodyY, colW, bodyH);
  addSecTitle('4. Methodology & Agentic Pipeline', col.mid + 0.13, bodyY + 0.08, colW - 0.26);

  const steps = [
    { icon: '🔀', label: 'Router',      desc: 'Classifies query type & routes to analysis context' },
    { icon: '🔍', label: 'Retriever',   desc: 'Top-20 ANN search, filtered by analysis_id' },
    { icon: '📊', label: 'Grader',      desc: 'BGE reranker scores → top-5 relevant chunks' },
    { icon: '✨', label: 'Synthesizer', desc: 'Gemma-3 MapReduce → cited, grounded answer' },
  ];
  steps.forEach((s, i) => {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: col.mid + 0.13, y: bodyY + 0.36 + i * 0.66, w: colW - 0.26, h: 0.54,
      rectRadius: 0.07, fill: { color: C.white, transparency: 96 }, line: { color: C.dimmer, width: 0.5 },
    });
    slide.addText(s.icon, { x: col.mid + 0.2, y: bodyY + 0.36 + i * 0.66, w: 0.3, h: 0.54, fontSize: 13, align: 'center', valign: 'middle' });
    slide.addText(s.label, { x: col.mid + 0.56, y: bodyY + 0.39 + i * 0.66, w: 0.9, h: 0.24, fontSize: 7.5, color: C.white, bold: true, fontFace: 'Calibri' });
    slide.addText(s.desc, { x: col.mid + 0.56, y: bodyY + 0.6 + i * 0.66, w: colW - 0.82, h: 0.22, fontSize: 6.5, color: C.dimmer, fontFace: 'Calibri' });
    if (i < steps.length - 1)
      slide.addText('↓', { x: col.mid + colW / 2 - 0.12, y: bodyY + 0.9 + i * 0.66, w: 0.24, h: 0.12, fontSize: 9, color: C.gold, align: 'center' });
  });

  addSecTitle('Hierarchical Storage', col.mid + 0.13, bodyY + 3.08, colW - 0.26);
  slide.addText(
    'Documents → Markdown → Parent sections (SQLite, full paragraph text) + Child chunks (LanceDB, 512 tokens, 768-dim). Two-pass MapReduce keyword enrichment via Gemma-3 improves recall for physics jargon. LangGraph checkpointing recovers from GPU preemption. Single deployment serves both analysis and shifter queries.',
    { x: col.mid + 0.13, y: bodyY + 3.32, w: colW - 0.26, h: 0.9, fontSize: 7, color: C.dimWhite, fontFace: 'Calibri', valign: 'top' }
  );

  addSecTitle('6. Conclusion & Future Work', col.mid + 0.13, bodyY + 4.32, colW - 0.26);
  // Exact from main.tex block 6
  const fw = [
    ['AI for Law',   'Legal knowledge bases — case law, contracts, Q&A on-premise'],
    ['Open-Source',  'July 2026: codebase, ingestion pipeline & eval benchmarks'],
    ['Priv.& Sec.',  'Prompt injection, retrieval poisoning, membership inference in RAG'],
    ['Multimodal',   'Figures, plots, tables via vision-language models'],
  ];
  fw.forEach(([k, v], i) => {
    slide.addText(k,  { x: col.mid + 0.13, y: bodyY + 4.58 + i * 0.34, w: 0.82, h: 0.28, fontSize: 6.5, color: C.gold, bold: true, fontFace: 'Calibri' });
    slide.addText(v,  { x: col.mid + 0.99, y: bodyY + 4.58 + i * 0.34, w: colW - 1.14, h: 0.28, fontSize: 6.5, color: C.dimWhite, fontFace: 'Calibri' });
  });

  // ══ RIGHT COLUMN ══
  addCard(col.right, bodyY, colW, bodyH);
  addSecTitle('5. Results — Sample MITRA Responses (Real CMS Docs)', col.right + 0.13, bodyY + 0.08, colW - 0.26);

  // Analysis Queries subheading
  slide.addText('Analysis Queries', {
    x: col.right + 0.13, y: bodyY + 0.33, w: colW - 0.26, h: 0.18,
    fontSize: 6, color: C.dimmer, bold: true, fontFace: 'Calibri', italic: true,
  });

  // Exact Q&A from main.tex
  const analysisResults = [
    { type: 'SUMMARY',       c: C.green,  bc: '276749',
      q: "What is the mass of Z'?",
      a: "Z' boson mass ranges 0.3–3 GeV. Upper bound avoids charm threshold — above it, jet multiplicity negates the narrow-jet signature. [html_source.md, analysis_1/main.md]" },
    { type: 'DISCOVERY',     c: C.blue,   bc: '2C5282',
      q: 'Strategy to deal with the HEM issue?',
      a: 'Apply (1) electron veto in HEM η–ϕ region, and (2) reject events with −1.62 < ϕ(pTmiss) < −0.62 if pTmiss < 470 GeV. Reject monojet events with jet pT > 30 GeV in HEM. [analysis_2/main.md]' },
    { type: 'CROSS-ANALYSIS', c: C.gold,  bc: '7B4E10',
      q: "Monojet vs Z' analysis: which has higher MET?",
      a: 'Both require pTmiss > 250 GeV baseline. Monojet has harder effective cutoff (up to 470 GeV) in HEM-affected ϕ region of 2018 data. [analysis_1, analysis_2/main.md]' },
  ];

  analysisResults.forEach((r, i) => {
    const bY = bodyY + 0.55 + i * 1.04;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: col.right + 0.13, y: bY, w: colW - 0.26, h: 0.96,
      rectRadius: 0.07, fill: { color: r.bc, transparency: 88 }, line: { color: r.c, width: 0.8 },
    });
    slide.addText(r.type, { x: col.right + 0.2, y: bY + 0.05, w: colW - 0.4, h: 0.18, fontSize: 5.5, color: r.c, bold: true, fontFace: 'Calibri' });
    slide.addText(`Q: ${r.q}`, { x: col.right + 0.2, y: bY + 0.22, w: colW - 0.4, h: 0.26, fontSize: 6.5, color: C.white, italic: true, fontFace: 'Calibri' });
    slide.addText(`A: ${r.a}`, { x: col.right + 0.2, y: bY + 0.48, w: colW - 0.4, h: 0.42, fontSize: 6, color: C.dimWhite, fontFace: 'Calibri' });
  });

  // Shifter Queries subheading
  slide.addText('Shifter Queries', {
    x: col.right + 0.13, y: bodyY + 3.7, w: colW - 0.26, h: 0.18,
    fontSize: 6, color: C.dimmer, bold: true, fontFace: 'Calibri', italic: true,
  });

  const shifterResults = [
    { type: 'DISCOVERY',     c: C.blue,  bc: '2C5282',
      q: 'What is a CaloL1 link mask?',
      a: 'A link mask suppresses problematic CaloL1 input links. ECAL tower (19,68) and HCAL H[09-12],51 are masked. Generate via maskTool create --linkmask E10,10 H-20,20. [CaloL1OnlineSoftware.md]' },
    { type: 'CROSS-ANALYSIS', c: C.gold, bc: '7B4E10',
      q: 'Run settings vs configuration settings in CaloL1?',
      a: 'Run settings (LINK_MASKS, TOWER_MASKS, TMT_CYCLE) change run-to-run. Config keys (ALGO, HW, INFRA) set physics algorithms and hardware — stable over longer periods. [CaloL1OnlineSoftware.md]' },
  ];

  shifterResults.forEach((r, i) => {
    const bY = bodyY + 3.93 + i * 1.04;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: col.right + 0.13, y: bY, w: colW - 0.26, h: 0.96,
      rectRadius: 0.07, fill: { color: r.bc, transparency: 88 }, line: { color: r.c, width: 0.8 },
    });
    slide.addText(r.type, { x: col.right + 0.2, y: bY + 0.05, w: colW - 0.4, h: 0.18, fontSize: 5.5, color: r.c, bold: true, fontFace: 'Calibri' });
    slide.addText(`Q: ${r.q}`, { x: col.right + 0.2, y: bY + 0.22, w: colW - 0.4, h: 0.26, fontSize: 6.5, color: C.white, italic: true, fontFace: 'Calibri' });
    slide.addText(`A: ${r.a}`, { x: col.right + 0.2, y: bY + 0.48, w: colW - 0.4, h: 0.42, fontSize: 6, color: C.dimWhite, fontFace: 'Calibri' });
  });

  // ── FOOTER ──
  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: SLIDE_H - 0.46, w: SLIDE_W, h: 0.46,
    fill: { color: C.charcoal }, line: { color: C.charcoal },
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: SLIDE_H - 0.46, w: SLIDE_W, h: 0.022,
    fill: { color: C.gold, transparency: 55 }, line: { color: C.gold, transparency: 55 },
  });

  slide.addText('S Shriprasad, Ananyaa S, Abhishikth Mallampalli, Patanjali SLPSK', {
    x: 0.18, y: SLIDE_H - 0.38, w: 7.5, h: 0.2, fontSize: 6.5, color: C.dimWhite, bold: true, fontFace: 'Calibri',
  });
  slide.addText('¹ Wadhwani School of Data Science & AI, IIT Madras  ·  ² University of Wisconsin–Madison', {
    x: 0.18, y: SLIDE_H - 0.2, w: 8, h: 0.16, fontSize: 5.5, color: C.dimmer, italic: true, fontFace: 'Calibri',
  });
  slide.addText('WSAI Annual Research Showcase · May 2026', {
    x: SLIDE_W - 3.5, y: SLIDE_H - 0.36, w: 3.3, h: 0.28,
    fontSize: 7.5, color: C.gold, bold: true, align: 'right', fontFace: 'Calibri',
  });

  await pptx.writeFile({ fileName: 'MITRA_Poster_Slide.pptx' });
}
