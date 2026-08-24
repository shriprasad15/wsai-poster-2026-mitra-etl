import React from 'react';
import { motion } from 'framer-motion';
import '../styles/mitra-slide.css';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: [0.4, 0, 0.2, 1] as const },
});

const fadeIn = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.45, delay },
});

const staggerStep = (i: number) => ({
  initial: { opacity: 0, x: -14 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.38, delay: 0.65 + i * 0.11, ease: 'easeOut' as const },
});

// Exact from main.tex § 3
const CONFIG = [
  { key: 'LLM',       val: 'Gemma-3-4b-it (4-bit)' },
  { key: 'Embedder',  val: 'Nomic-Embed-v1.5 (768-dim)' },
  { key: 'Reranker',  val: 'BGE-Reranker-v2-m3' },
  { key: 'GPU',       val: 'Tesla T4 · 15 GB VRAM' },
  { key: 'Storage',   val: 'LanceDB + SQLite' },
  { key: 'Stack',     val: 'LangGraph · FastAPI · React' },
  { key: 'Retrieval', val: 'Top-20 → top-5 reranked; 2 retries' },
];

const PIPELINE = [
  { icon: '🔀', label: 'Router',      desc: 'Classifies query type & routes to analysis context' },
  { icon: '🔍', label: 'Retriever',   desc: 'Top-20 ANN search, filtered by analysis_id' },
  { icon: '📊', label: 'Grader',      desc: 'BGE reranker scores → top-5 relevant chunks' },
  { icon: '✨', label: 'Synthesizer', desc: 'Gemma-3 MapReduce → cited, grounded answer' },
];

// Exact verbatim from main.tex § 5
const ANALYSIS_RESULTS = [
  {
    type: 'Summary', cls: 'summary',
    q: "What is the mass of Z'?",
    a: "Z' boson mass ranges 0.3–3 GeV. Upper bound avoids the charm threshold, above which jet multiplicity negates the narrow-jet signature. [html_source.md, analysis_1/main.md]",
  },
  {
    type: 'Discovery', cls: 'discovery',
    q: 'Strategy to deal with the HEM issue?',
    a: 'Apply (1) electron veto in HEM η–ϕ region, and (2) reject events with −1.62 < ϕ(p_T^miss) < −0.62 if p_T^miss < 470 GeV. Also reject monojet events with any jet (p_T > 30 GeV) in the HEM region. [analysis_2/main.md]',
  },
  {
    type: 'Cross-Analysis', cls: 'cross',
    q: "Monojet vs Z' analysis: which has higher MET?",
    a: 'Both require p_T^miss > 250 GeV baseline. The monojet analysis has a harder effective cutoff (up to 470 GeV) in the HEM-affected ϕ region of 2018 data. [analysis_1, analysis_2/main.md]',
  },
];

// Exact verbatim from main.tex § 5 Shifter Queries
const SHIFTER_RESULTS = [
  {
    type: 'Discovery', cls: 'discovery',
    q: 'What is a CaloL1 link mask?',
    a: 'A link mask suppresses problematic CaloL1 input links. Currently ECAL tower (19,68) and HCAL links H[09-12],51 are masked. Generate via maskTool create --linkmask E10,10 H-20,20. [CaloL1OnlineSoftware.md]',
  },
  {
    type: 'Cross-Analysis', cls: 'cross',
    q: 'Run settings vs configuration settings in CaloL1?',
    a: 'Run settings (LINK_MASKS, TOWER_MASKS, TMT_CYCLE) change run-to-run. Config keys (ALGO, HW, INFRA) set physics algorithms and hardware — stable over longer periods. [CaloL1OnlineSoftware.md]',
  },
];

// Exact from main.tex § 6
const FUTURE_WORK = [
  { key: 'AI for Law',    val: 'Legal knowledge bases — case law, contracts, Q&A on-premise' },
  { key: 'Open-Source',   val: 'July 2026: codebase, ingestion pipeline & eval benchmarks' },
  { key: 'Priv. & Sec.',  val: 'Prompt injection, retrieval poisoning, membership inference' },
  { key: 'Multimodal',    val: 'Figures, plots, tables via vision-language models' },
];

const MitraSlide = () => (
  <div className="mitra-slide-root">
    <div className="mitra-glow-gold" />
    <div className="mitra-glow-blue" />

    <div className="mitra-slide" id="mitra-slide-canvas">

      {/* ── HEADER ── */}
      <motion.div className="mitra-header" {...fadeIn(0)}>
        <div className="mitra-header-title">
          <span>MITRA</span>: An Agentic RAG Pipeline with Hierarchical Retrieval
          {' '}for On-Premise Knowledge Access in Physics Collaborations
        </div>
        <div className="mitra-header-badges">
          <span className="mitra-badge">Single 16 GB GPU</span>
          <span className="mitra-badge">No Internet Required</span>
          <span className="mitra-badge">Privacy-Preserving</span>
          <span className="mitra-badge">Open-Source Models</span>
        </div>
      </motion.div>

      {/* ── BODY ── */}
      <div className="mitra-body">

        {/* ── LEFT: Objective + Case Study + System Config ── */}
        <motion.div className="mitra-card" {...fadeUp(0.12)}>

          <div className="mitra-card-title">1A. Objective / Goal</div>
          <p className="mitra-problem-text">
            Large organisations hold information in different{' '}
            <strong style={{ color: '#81E6D9' }}>data silos</strong> — both{' '}
            <strong style={{ color: '#90CDF4' }}>structured</strong> (documents, images,
            presentations) and{' '}
            <strong style={{ color: '#F6AD55' }}>unstructured</strong> (emails, chats).
            Harnessing this is essential to{' '}
            <strong style={{ color: '#D6BCFA' }}>understand &amp; make key decisions</strong>.
          </p>
          <div className="mitra-silo-row">
            <span className="mitra-silo-pill structured">Structured: docs, images, slides</span>
            <span className="mitra-silo-pill unstructured">Unstructured: emails, chats</span>
          </div>
          <p className="mitra-problem-text" style={{ marginTop: 4 }}>
            <strong>Challenges: </strong>
            (a) Information fragmented across incompatible silos.{' '}
            (b) System must work <strong>without internet</strong> to preserve integrity.
          </p>

          <div className="mitra-card-title" style={{ marginTop: 7 }}>1B. Case Study: CMS Physics</div>
          <p className="mitra-problem-text">
            CMS (~4,000 scientists, 200+ working groups) produces vast documentation that
            remains underutilised because keyword search fails on physics jargon.{' '}
            <strong>MITRA</strong> provides instant, cited answers via{' '}
            <strong style={{ color: '#90CDF4' }}>LangGraph</strong> orchestration and{' '}
            <strong style={{ color: '#90CDF4' }}>LanceDB</strong> vector storage,
            fully on-premise.
          </p>
          <div className="mitra-query-types" style={{ marginTop: 4 }}>
            <span className="mitra-qt-tag summary">Summary</span>
            <span className="mitra-qt-tag discovery">Discovery</span>
            <span className="mitra-qt-tag cross">Cross-Analysis</span>
          </div>

          <div className="mitra-card-title" style={{ marginTop: 7 }}>3. System Configuration</div>
          <div className="mitra-config-table">
            {CONFIG.map((row, i) => (
              <motion.div key={row.key} className="mitra-config-row" {...fadeIn(0.25 + i * 0.06)}>
                <span className="mitra-config-key">{row.key}</span>
                <span className="mitra-config-val">{row.val}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── MIDDLE: Pipeline + Storage + Future Work ── */}
        <motion.div className="mitra-card" {...fadeUp(0.28)}>
          <div className="mitra-card-title">4. Agentic Pipeline</div>
          <div className="mitra-pipeline">
            {PIPELINE.map((step, i) => (
              <React.Fragment key={step.label}>
                <motion.div className="mitra-pipeline-step" {...staggerStep(i)}>
                  <span className="mitra-step-icon">{step.icon}</span>
                  <span className="mitra-step-label">{step.label}</span>
                  <span className="mitra-step-desc">{step.desc}</span>
                </motion.div>
                {i < PIPELINE.length - 1 && (
                  <motion.div className="mitra-arrow-down" {...fadeIn(0.8 + i * 0.1)}>↓</motion.div>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="mitra-card-title" style={{ marginTop: 8 }}>Hierarchical Storage</div>
          <motion.p className="mitra-problem-text" {...fadeIn(1.1)}>
            Documents → Markdown →{' '}
            <strong style={{ color: '#F6AD55' }}>Parent sections</strong> (SQLite, full paragraph text) +{' '}
            <strong style={{ color: '#90CDF4' }}>Child chunks</strong> (LanceDB, 512 tokens, 768-dim vectors).
            Two-pass MapReduce keyword enrichment via Gemma-3 improves recall for physics jargon.
            LangGraph checkpointing recovers from GPU preemption.
          </motion.p>

          <div className="mitra-card-title" style={{ marginTop: 8 }}>6. Conclusion &amp; Future Work</div>
          <div className="mitra-config-table">
            {FUTURE_WORK.map((fw, i) => (
              <motion.div key={fw.key} className="mitra-config-row" {...fadeIn(1.2 + i * 0.07)}>
                <span className="mitra-config-key">{fw.key}</span>
                <span className="mitra-config-val">{fw.val}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── RIGHT: Results ── */}
        <motion.div className="mitra-card" {...fadeUp(0.44)}>
          <div className="mitra-card-title">5. Results — Sample MITRA Responses</div>

          <div className="mitra-result-subheading">Analysis Queries</div>
          {ANALYSIS_RESULTS.map((r, i) => (
            <motion.div
              key={r.type + i}
              className={`mitra-result-box ${r.cls}`}
              {...fadeIn(0.55 + i * 0.15)}
            >
              <div className="mitra-result-type">{r.type}</div>
              <div className="mitra-result-q">Q: {r.q}</div>
              <div className="mitra-result-a">A: {r.a}</div>
            </motion.div>
          ))}

          <div className="mitra-result-subheading" style={{ marginTop: 6 }}>Shifter Queries</div>
          {SHIFTER_RESULTS.map((r, i) => (
            <motion.div
              key={r.type + 'shifter' + i}
              className={`mitra-result-box ${r.cls}`}
              {...fadeIn(1.0 + i * 0.15)}
            >
              <div className="mitra-result-type">{r.type}</div>
              <div className="mitra-result-q">Q: {r.q}</div>
              <div className="mitra-result-a">A: {r.a}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ── FOOTER ── */}
      <motion.div className="mitra-footer" {...fadeIn(0.05)}>
        <div>
          <div className="mitra-footer-authors">
            <strong>S Shriprasad</strong>, Ananyaa S, Abhishikth Mallampalli, Patanjali SLPSK
          </div>
          <div className="mitra-footer-affil">
            <sup>1</sup> Wadhwani School of Data Science &amp; AI, IIT Madras &nbsp;·&nbsp;
            <sup>2</sup> University of Wisconsin–Madison
          </div>
        </div>
        <div className="mitra-footer-right">WSAI Annual Research Showcase · May 2026</div>
      </motion.div>
    </div>
  </div>
);

export default MitraSlide;
